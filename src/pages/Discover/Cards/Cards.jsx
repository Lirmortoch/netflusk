import { useDispatch } from "react-redux";
import { handleSetNotification } from "../../../store/notificationReducer";

import CardsError from "./CardsError";
import CardsLoader from "./CardsLoader";

export default function Cards({ blockStatus, blockError, blockData, }) {
  const dispatch = useDispatch();

  const isError = blockError && blockStatus === 'failed';
  //console.log(blockData);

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
      <CardsError />
    );
  }
  else if (!isError && blockData.length === 0) {
    return (
      <p>No content for load!</p>
    );
  }

  return (
    <div className="cards__wrap">
      <ul>{blockData.map((item, i) => <li key={item.id}>{i+1}. {item.title || item.name}</li>)}</ul>
    </div>
  );
}