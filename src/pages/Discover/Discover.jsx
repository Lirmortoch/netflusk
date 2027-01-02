import PageWithSwitcher from "../../layouts/PageWithSwitcher";
import Cards from "./Cards/Cards";

import Filters from "./Filters/Filters";

import useDiscover from "./useDiscover";

export default function Discover({}) {
  const {
    moviesOrShows,

    genres,
    genresError,
    genresStatus,

    page,
    typeText,
    genreText,
    adultText,

    newType,
    newGenres,
    newAdult,
    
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
        <Filters
          moviesOrShows={moviesOrShows}
          
          typeText={typeText}
          genreText={genreText}
          adultText={adultText}

          newType={newType}
          newGenres={newGenres}
          newAdult={newAdult}

          handleChangeAdult={handleChangeAdult}
          handleChangeGenre={handleChangeGenre}
          handleChangeType={handleChangeType}
          handleResetFilters={handleResetFilters}

          genres={genres}
          genresError={genresError}
          genresStatus={genresStatus}
        />

        <Cards
          moviesOrShows={moviesOrShows}
          blockStatus={blockStatus}
          blockError={blockError}
          blockData={blockData}

          handleSetPage={handleSetPage}
        />
      </section>
    </PageWithSwitcher>
  );
}
