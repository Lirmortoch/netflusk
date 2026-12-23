import PageInProgressWithRedirect from "../../layouts/PageInProgressWithRedirect";

import { useParams } from "react-router-dom";

export default function People({}) {
  const { filter } = useParams();

  return (<PageInProgressWithRedirect title={'People'}/>);
}