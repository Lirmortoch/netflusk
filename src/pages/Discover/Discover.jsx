import PageWithSwitcher from "../../layouts/PageWithSwitcher";

import Filters from "./Filters";

import useDiscover from "./useDiscover";

export default function Discover({}) {
  const {
    moviesOrShows,

    page,
    genres,
    type,
    genre,

    setType,
    setGenre,
    setPage,
  } = useDiscover();

  return (
    <PageWithSwitcher>
      <section className="page__cards movie-show-cards cards">
        <Filters moviesOrShows={moviesOrShows} genres={genres} type={type} genre={genre} setType={setType} setGenre={setGenre} />
      </section>
    </PageWithSwitcher>
  );
}