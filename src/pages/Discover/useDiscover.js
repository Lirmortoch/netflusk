import { useState, useEffect, useRef, useMemo } from "react";
import { useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";

import { useFetch } from "../../hooks/useFetch";
import { dateRanges } from "../../utils/utils";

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
  const g = searchParams.get('with_genres');

  const newType = t === null ? 'discover' : t;
  const newAdult = a === null ? 'false' : a;
  const newGenres = g === null ? '' : g;

  const moviesOrShows = useSelector(({ appSettings }) => appSettings.moviesOrShows);
  const mode = useRef(moviesOrShows);

  const genresFnc = moviesOrShows === 'movies' ? getMoviesGenres : getShowsGenres;
  const {
    status: genresStatus,
    error: genresError,
    fetchedData: genres,
  } = useFetch(null, genresFnc, [], false, 'genres');

  useEffect(() => {
    handleResetFilters();
  }, [moviesOrShows]);

  const [typeText, setTypeText] = useState('Discover');
  const [genreText, setGenreText] = useState('Select genres');
  const [adultText, setAdultText] = useState('No');

  const query = useMemo(() => {
    const params = new URLSearchParams({
      include_adult: newAdult,
      include_video: false,
      language: 'en-US',
      page,
    });
    if (g !== null) params.set('with_genres', g);
    if (['now-playing', 'on-the-air', 'airing-today', 'upcoming'].includes(t)) {
      const { min, max } = dateRanges[t]();
      params.set('release_date.gte', min);
      params.set('release_date.lte', max);
    }

    return params.toString();
  }, [page, newAdult, g, t]);

  const {
    status: blockStatus,
    error: blockError,
    fetchedData: blockData,
    setFetchedData: setBlockData,
  } = useFetch(
    [],
    getFunc(newType, moviesOrShows),
    [query],
    'array',
    'results',
    true
  );
  
  function handleChangeType(e) {
    const value = e.currentTarget.value;
    const text = e.currentTarget.textContent;

    if (value === newType) return;
    
    setBlockData([]);
    setTypeText(text);

    setSearchParams((prevSearchParams) => {
      if (value === 'discover') {
        prevSearchParams.delete('type');
      }
      else {
        prevSearchParams.set('type', value);
      }

      return prevSearchParams;
    });
  }
  
  function handleChangeGenre(e) {
    const value = e.currentTarget.value;
    const text = e.currentTarget.textContent;

    setBlockData([]);

    setGenreText(prevGenreText => {
      if (prevGenreText === 'Select genres') return text;

      if (prevGenreText.includes(text) && prevGenreText !== text) return prevGenreText.split(', ').filter(item => item !== text).join(', ');

      if (prevGenreText === text && prevGenreText.length === text.length) return 'Select genres';

      return prevGenreText.concat(`, ${text}`);
    });

    if (g === value) {
      const tempParams = searchParams.toString().replace(/(\&||)with_genres=([0-9]+||)(\&||)/, '&');
      setSearchParams(tempParams);
      return;
    }

    setSearchParams((prevSearchParams) => {
      const temp = prevSearchParams.get('with_genres');
      const prevParamGenres = temp === null ? [] : temp;

      const newParamGenres = prevParamGenres.includes(value) ? prevParamGenres.split(',').filter(item => item !== value) : prevParamGenres.concat(`${prevParamGenres.length !== 0 ? ',' : ''}${value}`);
      
      prevSearchParams.set('with_genres', newParamGenres);
      return prevSearchParams;
    });
  }

  function handleChangeAdult(e) {
    const value = e.currentTarget.value;
    const text = e.currentTarget.textContent;

    if (value === newAdult) return;

    setBlockData([]);
    setAdultText(text);

    setSearchParams((prevSearchParams) => {
      if (value === 'false') {
        prevSearchParams.delete('include_adult');
      }
      else {
        prevSearchParams.set('include_adult', value);
      }

      return prevSearchParams;
    });
  }

  function handleResetFilters() {
    if (newType === 'discover' && newGenres === '' && newAdult === 'false' && mode.current === moviesOrShows) return;

    setBlockData([]);
    setTypeText('Discover');
    setGenreText('Select genres');
    setAdultText('No');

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

    typeText,
    genreText,
    adultText,

    newType,
    newGenres,
    newAdult,
   
    setTypeText,
    setGenreText,
    setPage,
    setAdultText,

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