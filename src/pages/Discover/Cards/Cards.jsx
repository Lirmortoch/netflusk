import { useDispatch } from "react-redux";
import { handleSetNotification } from "../../../store/notificationReducer";

import { normalizeMovie, normalizeShow } from '../../../utils/normalizeData';

import MovieShowCard from "../../../components/ui/MovieShowCard/MovieShowCard";
import ErrorWithReload from '../../../components/ui/ErrorWithReload/ErrorWithReload';
import CardsLoader from "./CardsLoader";
import LoadMoreOnScroll from "../../../components/ui/LoadMoreOnScroll/LoadMoreOnScroll";
import Loader1 from '../../../components/ui/Loaders/Loader1';

export default function Cards({ moviesOrShows, blockStatus, blockError, blockData, handleSetPage }) {
  const dispatch = useDispatch();

  const isError = blockError && blockStatus === 'failed';

  if (blockStatus === 'idle' || blockStatus === 'loading') {
    return ( <CardsLoader /> );
  }
  else if (isError) {
    dispatch(handleSetNotification({
      type: 'error',
      title: 'Couldn\'t load cards',
      message: `${blockError.message}. Try again later.`,
      isSet: true,
    }));

    return ( 
      <ErrorWithReload title={`Can't load cards`} additionalClasses={'cards__error'} />
    );
  }
  else if (!isError && blockData.length === 0) {
    return (
      <p className="cards__no-content">No content for load!</p>
    );
  }

  const normalizeFnc = moviesOrShows === 'movies' ? normalizeMovie : normalizeShow;
  const cards = blockData.map(normalizeFnc);

  return (
    <ul className="cards__wrap">
      {
        cards.map((item) => <MovieShowCard key={item.id} extraClasses={'card-1 card-2'} name={item.name} date={item.date} rating={item.rating} poster_path={item.poster_path} />)
      }

      <LoadMoreOnScroll Loader={Loader1} handleFunc={handleSetPage} visibilityCoefficient={0.95} addClasses={'cards-loader'} text={'Loading more content'} />
    </ul>
  );
}