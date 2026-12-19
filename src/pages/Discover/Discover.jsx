import { useState } from "react";
import PageWithSwitcher from "../../layouts/PageWithSwitcher";
import { useFetch } from "../../hooks/useFetch";

export default function Discover({}) {
  const [type, setType] = useState('discover');
  const [page, setPage] = useState(1);

  // const {
  //   isFetching: isLoading,
  //   error: mediaError,
  //   fetchedData: mediaData,
  // } = useFetch(
  //   {},
  //   ,
  //   []
  // );

  return (
    <PageWithSwitcher>
      <section className="page__cards movie-show-cards cards">
        
      </section>
    </PageWithSwitcher>
  );
}