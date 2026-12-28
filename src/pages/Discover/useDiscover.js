import { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";

import { useFetch } from "../../hooks/useFetch";
import { error } from "../../utils/logger";
import { handleSetNotification } from '../../store/notificationReducer';

import { getDiscoverMovies, getFilteredNowPlayingMoviesByGenre, getFilteredPopularMoviesByGenre, getFilteredTopRatedMoviesByGenre, getFilteredUpcomingMoviesByGenre, getMoviesGenres } from '../../services/movieService';
import { getDiscoverShows, getFilteredAiringTodayShowsByGenre, getFilteredOnTheAirShowsByGenre, getFilteredPopularShowsByGenre, getFilteredTopRatedShowsByGenre, getShowsGenres } from '../../services/showsService';

const getFunc = (type, moviesOrShows) => {
  if (type === 'discover') return moviesOrShows === 'movies' ? getDiscoverMovies : getDiscoverShows;
  if (type === 'popular') return moviesOrShows === 'movies' ? getFilteredPopularMoviesByGenre : getFilteredPopularShowsByGenre;
  if (type === 'top-rated') return moviesOrShows === 'movies' ? getFilteredTopRatedMoviesByGenre : getFilteredTopRatedShowsByGenre;

  if (type === 'now-playing') return getFilteredNowPlayingMoviesByGenre;
  if (type === 'on-the-air') return getFilteredOnTheAirShowsByGenre;
  if (type === 'upcoming') return getFilteredUpcomingMoviesByGenre;
  if (type === 'airing-today') return getFilteredAiringTodayShowsByGenre;
}

const useDiscover = () => {
  const [page, setPage] = useState(1);
  const [searchParams, setSearchParams] = useSearchParams();

  const t = searchParams.get('type');
  const a = searchParams.get('include_adult');

  const newType = t === null ? 'discover' : t;
  const newAdult = a === null ? 'false' : a;
  const newGenres = searchParams.get('with_genres');
  console.log(newType, newAdult, newGenres);

  const moviesOrShows = useSelector(({ appSettings }) => appSettings.moviesOrShows);
  const mode = useRef(moviesOrShows);
  // const dispatch = useDispatch();

  const genresFnc = moviesOrShows === 'movies' ? getMoviesGenres : getShowsGenres;
  const {
    status: genresStatus,
    error: genresError,
    fetchedData: genres,
  } = useFetch(null, genresFnc, [], false, 'genres');

  useEffect(() => {
    handleResetFilters();
  }, [moviesOrShows]);


  const [type, setType] = useState({ val: 'discover', text: 'Discover' });
  const [genre, setGenre] = useState({ val: null, text: 'Select genres' });
  const [adult, setAdult] = useState({ val: 'false', text: 'No' });

  const {
    status: blockStatus,
    error: blockError,
    fetchedData: blockData,
    setFetchedData: setBlockData,
  } = useFetch(
    [],
    getFunc(newType, moviesOrShows),
    [page, newGenres, newAdult],
    'array',
    'results',
    true
  );
  
  function handleChangeType(e) {
    if (e.currentTarget.value === type.val) return;
    
    setBlockData([]);
    setType({ val: e.currentTarget.value, text: e.currentTarget.textContent });

    setSearchParams((prevSearchParams) => {
      if (e.currentTarget.value === 'discover') {
        prevSearchParams.delete('type');
      }
      else {
        prevSearchParams.set('type', e.currentTarget.value);
      }

      return prevSearchParams;
    });
  }
  
  function handleChangeGenre(e) {
    const value = e.currentTarget.value;
    // if (value === genre.val) return;

    if (type.val !== 'discover') {
      setType({ val: 'discover', text: 'Discover' });
      searchParams.delete('type');
    }

    setBlockData([]);
    setGenre({ val: e.currentTarget.value, text: e.currentTarget.textContent });

    setSearchParams((prevSearchParams) => {
      const temp = prevSearchParams.getAll('with_genres')[0];
      const prevParamGenres = temp === undefined ? [] : temp;

      const newParamGenres = prevParamGenres.includes(value) ? prevParamGenres.split(',').filter(item => item !== value) : prevParamGenres.concat(`${prevParamGenres.length !== 0 ? ',' : ''}${value}`);
      
      prevSearchParams.set('with_genres', newParamGenres);
      return prevSearchParams;
    });
  }

  function handleChangeAdult(e) {
    if (e.currentTarget.value === adult.val) return;

    setBlockData([]);
    setAdult({ val: e.currentTarget.value, text: e.currentTarget.textContent });

    setSearchParams((prevSearchParams) => {
      if (e.currentTarget.value === 'false') {
        prevSearchParams.delete('include_adult');
      }
      else {
        prevSearchParams.set('include_adult', e.currentTarget.value);
      }

      return prevSearchParams;
    });
  }

  function handleResetFilters() {
    if (type.val === 'discover' && genre.val === null && adult.val === 'false' && mode.current === moviesOrShows) return;

    setBlockData([]);
    setType({ val: 'discover', text: 'Discover' });
    setGenre({ val: null, text: 'Select one of genre' });
    setAdult({val: 'false', text: 'No' });

    searchParams.delete('type');
    searchParams.delete('with_genres');
    searchParams.delete('include_adult');
    setSearchParams(undefined, { replace: true });

    mode.current = moviesOrShows;
  }
  function handleSetPage() {
    setPage((prevPage) => prevPage + 1);
  }

  // useEffect(() => {
    //   const id = setInterval(() => setPage((p) => p + 1), 5000);
  //   return () => clearInterval(id);
  // }, []);

  return {
    moviesOrShows,

    page,

    genres,
    genresError,
    genresStatus,

    type,
    genre,
    adult,
   
    setType,
    setGenre,
    setPage,
    setAdult,

    handleChangeAdult,
    handleChangeGenre,
    handleChangeType,
    handleResetFilters,
    handleSetPage,

    blockStatus,
    blockError,
    blockData,
  }
}

export default useDiscover;