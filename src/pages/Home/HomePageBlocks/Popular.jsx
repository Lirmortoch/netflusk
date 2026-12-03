import HomePageBlock from "../HomePageBlock";

import { getPopularMovies } from "../../../services/movieService";
import { getPopularShows } from "../../../services/showsService";

export default function Popular({ moviesOrShows }) {
  const title = `Popular ${moviesOrShows === 'movies' ? 'Movies' : 'TV Shows'}`;

  return (
    <HomePageBlock
      title={title}
      name={'popular'}
      moviesOrShows={moviesOrShows}
      moviesFnc={getPopularMovies}
      showsFnc={getPopularShows}
    />
  );
}