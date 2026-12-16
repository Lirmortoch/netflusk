import { useEffect } from "react";
import { useDispatch } from "react-redux";

import useAnimation from "../../../hooks/useAnimation";
import { handleClearNotification } from "../../../store/notificationReducer";

const useNotification = (open, notification) => {
  const animationDelay = 315;
  const dispatch = useDispatch();

  const { mounted, visible } = useAnimation(open, animationDelay);

  useEffect(() => {
    if (!mounted && (notification.title || notification.message)) {
      const timer = setTimeout(() => dispatch(handleClearNotification()), animationDelay);

      return () => clearTimeout(timer);
    }
    
  }, [mounted, notification.title, notification.message, dispatch]);
    
  return {
    mounted, 
    visible,
  }
}

export default useNotification;