import { useEffect } from "react";

const LoadMoreOnScroll = (elemRef, visibilityCoefficient, handleFunc) => {
  useEffect(() => {
    const elem = elemRef.current;
    let timer;
    
    if (!elem) return;

    const observer = new IntersectionObserver(([entry]) => {
      const fullyVisible = entry.intersectionRatio >= visibilityCoefficient;

      if (fullyVisible) {
        timer = setTimeout(() => handleFunc(), 500);
      }
    }, {
      root: null,
      threshold: visibilityCoefficient,
    });

    observer.observe(elem);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);
}

export default LoadMoreOnScroll;