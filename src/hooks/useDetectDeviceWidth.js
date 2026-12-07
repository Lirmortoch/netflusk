import { useState, useEffect } from "react";

const useDetectDeviceWidth = () => {
  const [width, setWidth] = useState(0);

  function handleSetWidth() {
    setWidth(document.documentElement.clientWidth);
  }

  useEffect(() => {
    handleSetWidth();

    window.addEventListener('resize', handleSetWidth);

    return () => {
      window.removeEventListener('resize', handleSetWidth);
    }
  });

  return width;
}

export default useDetectDeviceWidth;