import { useState, useEffect } from "react"

const useShowOnScroll = (elemRef, visibilityCoefficient) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const elem = elemRef.current;
    if (!elem) return;

    const observer = new IntersectionObserver(([entry]) => {
      const fullyVisible = entry.intersectionRatio >= visibilityCoefficient;

      if (fullyVisible) {
        setShow(true);
        observer.unobserve(elem);
      }
    }, {
      root: null,
      threshold: visibilityCoefficient,
    });

    observer.observe(elem);

    return () => {
      observer.disconnect();
    };
  }, []);

  return {
    show,
  }
}

export default useShowOnScroll;