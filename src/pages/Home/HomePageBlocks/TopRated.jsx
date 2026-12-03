import HomePageBlock from "../HomePageBlock";
import { getTopRatedMovies } from "../../../services/movieService";
import { getTopRatedShows } from "../../../services/showsService";

export default function TopRated({ moviesOrShows }) {
  const title = `Top Rated ${moviesOrShows === 'movies' ? 'Movies' : 'TV Shows'}`;
  
  return (
    <HomePageBlock
      title={title}
      name={'top-rated main-page__block'}
      moviesOrShows={moviesOrShows}
      moviesFnc={getTopRatedMovies}
      showsFnc={getTopRatedShows}
    />
  );
}