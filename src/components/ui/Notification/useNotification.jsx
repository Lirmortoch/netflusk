import useAnimation from "../../../hooks/useAnimation";

const useNotification = (open) => {
  const { mounted, visible } = useAnimation(open, 350);
    
  return {
    mounted, 
    visible,
  }
}

export default useNotification;