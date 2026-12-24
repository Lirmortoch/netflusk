import MovieShowSwitcherBtn from './MovieShowSwitcherBtn';
import useMovieShowSwitcher from "./useMovieShowSwitcher";

import { Movie, Show } from '../Icons';

export default function MovieShowSwitcher({}) {
  const {
    moviesOrShows,
    indicator,

    movieBtnRef,
    showBtnRef,
    
    handleSetClick,
  } = useMovieShowSwitcher();

  return (
    <div className="movie-show-switcher">
      <MovieShowSwitcherBtn 
        text={'Movies'}
        icon={<Movie />}
        additionalClasses={`movie${moviesOrShows === 'movies' ? ' active' : ''}`}
         
        value={'movies'} 
        onClick={handleSetClick} 
        ref={movieBtnRef}>
      </MovieShowSwitcherBtn>
      
      <MovieShowSwitcherBtn 
        text={'TV Series'}
        icon={<Show />}
        additionalClasses={`show${moviesOrShows === 'shows' ? ' active' : ''}`}
         
        value={'shows'} 
        onClick={handleSetClick} 
        ref={showBtnRef}>
      </MovieShowSwitcherBtn>

      <div className="mss-btn__active-highlighter" style={{
        width: `${indicator.width}px`,
        transform: `translateX(${indicator.left}px)`,
      }}></div>
    </div>
  );
}