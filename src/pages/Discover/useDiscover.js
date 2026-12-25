import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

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

  const moviesOrShows = useSelector(({ appSettings }) => appSettings.moviesOrShows);
  const dispatch = useDispatch();
  const [genres, setGenres] = useState(null);

  useEffect(() => {
    async function loadGenres() {
      try {
        const fnc = moviesOrShows === 'movies' ? getMoviesGenres : getShowsGenres;

        const { genres } = await fnc();
        setGenres(genres);
      }
      catch(err) {
        error(err);
        dispatch(handleSetNotification({
          type: 'error',
          title: 'Can\'t get genres',
          message: `${err.error}`,
          isSet: true,
        }));
      }
    }

    loadGenres();
    handleResetFilters();
  }, [moviesOrShows]);

  const [type, setType] = useState({ val: 'discover', text: 'Discover' });
  const [genre, setGenre] = useState({ val: null, text: 'Select one of genre' });
  const [adult, setAdult] = useState({ val: 'false', text: 'No' });

  const {
    status: blockStatus,
    error: blockError,
    fetchedData: blockData,
    setFetchedData: setBlockData,
  } = useFetch(
    [],
    getFunc(type.val, moviesOrShows),
    [page, genre.val, adult.val],
    'array',
    'results',
    true
  );
  
  function handleChangeType(e) {
    if (e.currentTarget.value === type.val) return;
    
    setBlockData([]);
    setType({ val: e.currentTarget.value, text: e.currentTarget.textContent });
  }
  
  function handleChangeGenre(e) {
    setBlockData([]);
    setGenre({ val: e.currentTarget.value, text: e.currentTarget.textContent });
  }

  function handleChangeAdult(e) {
    if (e.currentTarget.value === adult.val) return;

    setBlockData([]);
    setAdult({ val: e.currentTarget.value, text: e.currentTarget.textContent });
  }
  function handleResetFilters() {
    if (type.val === 'discover' && genre.val === null && adult.val === 'false') return;

    setBlockData([]);
    setType({ val: 'discover', text: 'Discover' });
    setGenre({ val: null, text: 'Select one of genre' });
    setAdult({val: 'false', text: 'No' });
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