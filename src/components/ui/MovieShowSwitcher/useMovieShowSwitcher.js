import { useState, useRef, useLayoutEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import { handleSetMovieOrShow } from "../../../store/appReducer";

const useMovieShowSwitcher = () => {
  const moviesOrShows = useSelector(({ appSettings }) => appSettings.moviesOrShows);
  const dispatch = useDispatch();

  const [indicator, setIndicator] = useState({
    left: 0,
    width: 0,
  });
  
  const movieBtnRef = useRef();
  const showBtnRef = useRef();
  
  useLayoutEffect(() => {
    const updateIndicator = () => {
      const activeButton = moviesOrShows === 'movies' ? movieBtnRef.current : showBtnRef.current;
      
      if (!Boolean(activeButton)) return;
      
      setIndicator({
        left: activeButton.offsetLeft,
        width: activeButton.getBoundingClientRect().width,
      });
    }
    
    updateIndicator();
    
    const observer = new ResizeObserver(updateIndicator);
    [
      movieBtnRef.current,
      showBtnRef.current,
    ].forEach((elem) => {
      if (elem) observer.observe(elem);
    });
    
    return () => observer.disconnect();
  }, [moviesOrShows]);
  

  function handleSetClick(e) {
    const value = e.currentTarget.value;
    dispatch(handleSetMovieOrShow(value));
  }

  return {
    moviesOrShows,
    indicator,
    
    movieBtnRef,
    showBtnRef,

    handleSetClick,
  }
}

export default useMovieShowSwitcher;