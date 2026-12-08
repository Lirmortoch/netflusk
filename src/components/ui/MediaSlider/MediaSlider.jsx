import { useFetch } from "../../../hooks/useFetch";
import PageSlider from "./PageSlider";

export default function MediaSlider({ fetchFnc, fncArgs = [], normalizeFnc, sliderClasses = undefined, Card, Loader }) {
  const {
    isFetching: isLoading,
    error: blockError,
    fetchedData: blockData,
  } = useFetch(
    null, 
    fetchFnc,
    fncArgs,
  );

  let blockItems = blockData?.results;

  if (isLoading) {
    return ( <Loader /> );
  }
  if (blockError || !blockItems?.length) {
    return <p>Error</p>;
  }

  return (
    <PageSlider 
      items={blockItems.map(normalizeFnc)} 
      sliderClasses={`horizontal-slider page-block__slider${sliderClasses !== undefined ? ` ${sliderClasses}` : ""}`}
      Card={Card}   
    />
  );
}