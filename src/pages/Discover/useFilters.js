import { useState, useEffect } from "react";
import { useSelector } from "react-redux";

import { useFetch } from "../../hooks/useFetch";
import { error } from "../../utils/logger";

const useFilters = () => {
  const [type, setType] = useState('discover');
  const [genre, setGenre] = useState(null);

  const [page, setPage] = useState(1);

  const moviesOrShows = useSelector(({ appSettings }) => appSettings.moviesOrShows);
  const [genres, setGenres] = useState(null);

  useEffect(() => {
    async function loadGenres() {
      try {
        
      }
      catch(err) {

      }
    }

    loadGenres();
  }, [moviesOrShows]);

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
    
    type,
    genre,
    page,
    genres,
  }
}

export default useFilters;