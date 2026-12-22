import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import { useFetch } from "../../hooks/useFetch";
import { error } from "../../utils/logger";
import { handleSetNotification } from '../../store/notificationReducer';

import { getMoviesGenres } from '../../services/movieService';
import { getShowsGenres } from '../../services/showsService';

const useFilters = () => {
  const [page, setPage] = useState(1);

  const moviesOrShows = useSelector(({ appSettings }) => appSettings.moviesOrShows);
  const dispatch = useDispatch();
  const [genres, setGenres] = useState(null);

  useEffect(() => {
    async function loadGenres() {
      try {
        const fnc = moviesOrShows === 'movies' ? getMoviesGenres : getShowsGenres;

        const genres = await fnc();
        setGenres(genres);
      }
      catch(err) {
        error(err);
        dispatch(handleSetNotification({
          type: 'error',
          title: 'Can\'t restore session',
          message: `Can't restore session: ${err.error}`,
          isSet: true,
        }));
      }
    }

    loadGenres();
  }, [moviesOrShows]);

  const [type, setType] = useState({ val: 'discover', text: 'Discover' });
  const [genre, setGenre] = useState({ val: null, text: 'Select one of genre' });

  // const {
  //   status: mediaStatus,
  //   error: mediaError,
  //   fetchedData: mediaData,
  // } = useFetch(
  //   null,
  //   ,
  //   []
  // );

  return {
    moviesOrShows,

    page,
    genres,
    type,
    genre,
   
    setType,
    setGenre,
  }
}

export default useFilters;