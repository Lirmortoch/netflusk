import { useRef } from "react";
import useShowOnScroll from "./useShowOnScroll";

export default function ShowOnScroll({ children, Loader, visibilityCoefficient = 0.5 }) {
  const elemRef = useRef();

  const {
    show,
  } = useShowOnScroll(children, elemRef, visibilityCoefficient);

  return (
    <div ref={elemRef}>
      {show ? children : <Loader />}
    </div>
  );
}