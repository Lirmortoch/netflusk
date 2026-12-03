import HomePageBlock from "../HomePageBlock";

import { getUpcomingMovies } from "../../../services/movieService";

export default function UpcomingMovies({}) {
  return (
    <HomePageBlock
      title={'Upcoming Movies'}
      name={'upcoming main-page__block'}
      moviesOrShows={'movies'}
      moviesFnc={getUpcomingMovies}
    />
  );
}