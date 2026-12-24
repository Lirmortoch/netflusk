import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import { useFetch } from "../../hooks/useFetch";
import { error } from "../../utils/logger";
import { handleSetNotification } from '../../store/notificationReducer';

import { getMoviesGenres, getDiscoverMovies, getNowPlayingMovies, getPopularMovies, getTopRatedMovies, getTrendingMovies, getUpcomingMovies } from '../../services/movieService';
import { getShowsGenres, getDiscoverShows, getOnTheAirTodayShows, getPopularShows, getTopRatedShows, getTrendingShows, getAiringTodayShows } from '../../services/showsService';

const getFunc = (type, moviesOrShows) => {
  if (type === 'discover') return moviesOrShows === 'movies' ? getDiscoverMovies : getDiscoverShows;
  if (type === 'popular') return moviesOrShows === 'movies' ? getPopularMovies : getPopularShows;
  if (type === 'top-rated') return moviesOrShows === 'movies' ? getTopRatedMovies : getTopRatedShows;

  if (type === 'now-playing') return getNowPlayingMovies;
  if (type === 'on-the-air') return getOnTheAirTodayShows;
  if (type === 'upcoming') return getUpcomingMovies;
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
  }, [moviesOrShows]);

  const [type, setType] = useState({ val: 'discover', text: 'Discover' });
  const [genre, setGenre] = useState({ val: null, text: 'Select one of genre' });

  
  const {
    status: blockStatus,
    error: blockError,
    fetchedData: blockData,
  } = useFetch(
    null,
    getFunc(type.val, moviesOrShows),
    [page]
  );
  
  console.log(blockData?.results)

  const blockItems = genre.val === null ? blockData?.results : blockData?.results.filter(item => item.genre_ids.includes(Number(genre.val)));

  console.log(blockItems);

  return {
    moviesOrShows,

    page,
    genres,
    type,
    genre,
   
    setType,
    setGenre,
    setPage,

    blockStatus,
    blockError,
    blockItems,
  }
}

export default useDiscover;