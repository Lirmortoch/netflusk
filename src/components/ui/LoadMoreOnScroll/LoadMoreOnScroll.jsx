import { useRef } from "react";
import useLoadMoreOnScroll from './useLoadMoreOnScroll';

export default function LoadMoreOnScroll({ Loader, handleFunc, addClasses = undefined, visibilityCoefficient = 0.5, text = undefined }) {
  const elemRef = useRef();

  useLoadMoreOnScroll(elemRef, visibilityCoefficient, handleFunc);
  
  return (
    <div ref={elemRef} className={`load-more-on-scroll${addClasses === undefined ? '' : ` ${addClasses}`}`}>
      {text === undefined ? <Loader /> : (
        <>
          <p className={`${addClasses === undefined ? '' : `${addClasses}__text`}`}>{text}</p>
          <Loader />
        </>
      )}
    </div>
  );
}