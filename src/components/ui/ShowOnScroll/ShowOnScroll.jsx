
import useShowOnScroll from "./useShowOnScroll";

export default function ShowOnScroll({ children, Loader, elemRef }) {
  const {
    show
  } = useShowOnScroll(elemRef);

  if (!show) {
    return (<Loader />);
  }

  return (
    <>
      {children}
    </>
  );
}