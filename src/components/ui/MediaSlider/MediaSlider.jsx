import { useDispatch } from "react-redux";

import { useFetch } from "../../../hooks/useFetch";
import PageSlider from "./PageSlider";

import { handleSetNotification } from "../../../store/notificationReducer";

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
  const dispatch = useDispatch();

  let blockItems = blockData?.results;
  // console.log(blockItems, isLoading, blockError)

  if (isLoading) {
    return ( <Loader /> );
  }
  if (blockError || !blockItems?.length) {
    // dispatch(handleSetNotification({
    //   type: 'error',
    //   title: 'Can\'t load media',
    //   message: `Can't load media: ${blockError}`,
    //   isSet: true,
    // }));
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