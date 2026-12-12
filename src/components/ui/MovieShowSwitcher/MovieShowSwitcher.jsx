import { useDispatch } from "react-redux";

import { handleSetMovieOrShow } from "../../../store/appReducer";

export default function MovieShowSwitcher({}) {
  const dispatch = useDispatch();

  function handleSetClick(e) {
    const value = e.currentTarget.value;
    dispatch(handleSetMovieOrShow(value));
  }

  return (
    <div className="movie-show-switcher">
      <button className="movie-show-switcher__button mss-btn movie active" value={'movies'} onClick={handleSetClick}>
        <span className="mss-btn__text">Movies</span>
        <span className="mss-btn__active-highlighter"></span>
      </button>
      
      <button className="movie-show-switcher__button mss-btn show" value={'shows'} onClick={handleSetClick}>
        <span className="mss-btn__text">Shows</span>
      </button>
    </div>
  );
}