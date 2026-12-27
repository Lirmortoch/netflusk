import { useDispatch } from "react-redux";

import SelectOption from "../Filters/SelectOption";
import { handleSetNotification } from "../../../store/notificationReducer";
import GenresLoader from './GenresLoader';
import GenresError from "./GenresError";

export default function Genres({ genres, genresError, genresStatus, handleChangeGenre, genre }) {
  const dispatch = useDispatch();
  const isError = genresError && genresStatus === 'failed';

  if (genresStatus === 'idle' || genres === 'loading') {
    return ( <GenresLoader/> );
  }
  else if (isError) {
    dispatch(handleSetNotification({
      type: 'error',
      title: 'Couldn\'t load genres',
      message: `${genresError.message}. Try again later.`,
      isSet: true,
    }));

    return <GenresError />
  }
  else if (!isError && genres.length === 0) {
    return <p>No content for load!</p>;
  }

  return (
    genres.map(gen => {
      const text = gen.name;
      const value = gen.id;

      return <SelectOption key={value} value={value} onClick={handleChangeGenre} isCurrent={Number(genre.val) === Number(value)}>{text}</SelectOption>
    })
  );
}