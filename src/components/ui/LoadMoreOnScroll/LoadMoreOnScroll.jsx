import { useRef } from "react";
import useLoadMoreOnScroll from './useLoadMoreOnScroll';

export default function LoadMoreOnScroll({ children, Loader, handleFunc, visibilityCoefficient = 0.5 }) {
  const elemRef = useRef();

  const {
    show,
  } = useLoadMoreOnScroll(elemRef, visibilityCoefficient, handleFunc);

  return (
    <div ref={elemRef} className="load-more-on-scroll">
      {show ? children : <Loader />}
    </div>
  );
}