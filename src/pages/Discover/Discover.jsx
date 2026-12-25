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
    adult,

    setPage,

    handleChangeAdult,
    handleChangeGenre,
    handleChangeType,
    handleResetFilters,

    blockStatus,
    blockError,
    blockData,
  } = useDiscover();

  return (
    <PageWithSwitcher>
      <section className="page__cards movie-show-cards cards">
        <Filters moviesOrShows={moviesOrShows} genres={genres} type={type} genre={genre} adult={adult} handleChangeAdult={handleChangeAdult} handleChangeGenre={handleChangeGenre} handleChangeType={handleChangeType} handleResetFilters={handleResetFilters} />
      </section>
    </PageWithSwitcher>
  );
}