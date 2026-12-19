import { useSelector } from "react-redux";
import { normalizeMovie, normalizeShow } from "../../../utils/normalizeData";

import MediaSlider from "../MediaSlider/MediaSlider";
import MovieShowCard from "../MovieShowCard/MovieShowCard";
import MovieShowSliderLoader from './MoviesShowSliderLoader';

export default function MovieShowSlider({ name, moviesFnc = undefined, showsFnc = undefined, fncArgs = [], sliderClasses = undefined }) {
  const moviesOrShows = useSelector(({ appSettings }) => appSettings.moviesOrShows);

  const fetchFnc = moviesOrShows === 'movies' ? moviesFnc : showsFnc
  const normalizeFnc = moviesOrShows === 'movies' ? normalizeMovie : normalizeShow;

  return (
    <MediaSlider
      name={name} 
      fetchFnc={fetchFnc}   
      fncArgs={fncArgs}
      normalizeFnc={normalizeFnc}
      sliderClasses={sliderClasses}
      Card={MovieShowCard}
      Loader={MovieShowSliderLoader}
    />
  );
}