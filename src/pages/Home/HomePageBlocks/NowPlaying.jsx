import HomePageBlock from "../HomePageBlock";

import { getNowPlayingMovies } from "../../../services/movieService";
import { getOnTheAirTodayShows } from "../../../services/showsService";

export default function NowPlaying({ moviesOrShows }) {
  const title = moviesOrShows === 'movies' ? 'Now Playing Movies' : 'On The Air TV Shows';
  const name = `main-page__block ${moviesOrShows === 'movies' ? 'now-playing' : 'on-the-air'}`;

  return (
    <HomePageBlock
      title={title}
      name={name}
      moviesFnc={getNowPlayingMovies}
      showsFnc={getOnTheAirTodayShows}
      typeOfMedia={`${moviesOrShows === 'movies' ? 'now playing' : 'on the air'}`}
    />
  );
}