import { useDispatch, useSelector } from "react-redux";

import { useFetch } from "../../../hooks/useFetch";
import PageSlider from "./PageSlider";

import { handleSetNotification } from "../../../store/notificationReducer";
import ErrorWithReload from "../ErrorWithReload/ErrorWithReload";

export default function MediaSlider({ name, fetchFnc, fncArgs = [], normalizeFnc, sliderClasses = undefined, Card, Loader }) {
  const {
    status: blockStatus,
    error: blockError,
    fetchedData: blockData,
  } = useFetch(
    null, 
    fetchFnc,
    fncArgs,
  );
  const dispatch = useDispatch();
  const moviesOrShows = useSelector(({ appSettings }) => appSettings.moviesOrShows);

  const blockItems = blockData?.results;
  const isError = blockError && blockStatus === 'failed';
  
  if (blockStatus === 'idle' || blockStatus === 'loading') {
    return ( <Loader /> );
  }
  else if (isError) {
    const title = `Couldn't load '${name}' ${moviesOrShows}`;
    dispatch(handleSetNotification({
      type: 'error',
      title,
      message: `${blockError.message}. Try again later.`,
      isSet: true,
    }));

    return ( 
      <ErrorWithReload title={title} additionalClasses={'slider__error'} />
    );
  }
  else if (!isError && blockItems.length === 0) {
    return (
      <p>No content for load!</p>
    );
  }

  return (
    <PageSlider 
      items={blockItems.map(normalizeFnc)} 
      sliderClasses={`horizontal-slider page-block__slider${sliderClasses !== undefined ? ` ${sliderClasses}` : ""}`}
      Card={Card}   
    />
  );
}