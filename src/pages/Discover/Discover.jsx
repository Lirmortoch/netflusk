import PageWithSwitcher from "../../layouts/PageWithSwitcher";
import Cards from "./Cards/Cards";

import Filters from "./Filters";

import useDiscover from "./useDiscover";

export default function Discover({}) {
  const {
    moviesOrShows,

    genres,
    type,
    genre,
    adult,

    handleChangeAdult,
    handleChangeGenre,
    handleChangeType,
    handleResetFilters,
    handleSetPage,

    blockStatus,
    blockError,
    blockData,
  } = useDiscover();

  return (
    <PageWithSwitcher>
      <section className="page__cards movie-show-cards cards">
        <Filters moviesOrShows={moviesOrShows} genres={genres} type={type} genre={genre} adult={adult} handleChangeAdult={handleChangeAdult} handleChangeGenre={handleChangeGenre} handleChangeType={handleChangeType} handleResetFilters={handleResetFilters} />

        <Cards blockStatus={blockStatus} blockError={blockError} blockData={blockData} />
      </section>
    </PageWithSwitcher>
  );
}