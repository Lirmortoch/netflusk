import { useState } from "react";

import HomePageBlock from "../HomePageBlock";

import { getTrendingMovies } from "../../../services/movieService";
import { getTrendingShows } from "../../../services/showsService";

export default function Trending({ moviesOrShows }) {
  const [trendingTimeWindow, setTrendingTimeWindow] = useState('day');

  function handleSetTrendingWindow(value) {
    setTrendingTimeWindow(value)
  }

  const title = (
    <div className='trending-header__switcher trending-switcher'>
      <button className={`trending-switcher__button${trendingTimeWindow === 'day' ? ' selected' : ''}`} value={'day'} onClick={(e) => handleSetTrendingWindow(e.target.value)}>Today's</button>

      <span className='trending-switcher__text or-text'>or</span>

      <button className={`trending-switcher__button${trendingTimeWindow === 'week' ? ' selected' : ''}`} value={'week'} onClick={(e) => handleSetTrendingWindow(e.target.value)}>This Week's</button>

      <span className='trending-switcher__text'>{`Trending ${moviesOrShows === 'movies' ? 'Movies' : 'TV Shows'}`}</span>
    </div>
  );
  
  return (
    <HomePageBlock 
      title={title}
      name={'trending main-page__block'}
      moviesFnc={getTrendingMovies}
      showsFnc={getTrendingShows}
      fncArgs={[trendingTimeWindow]}
      typeOfMedia={'trending'}
    />
  );
}