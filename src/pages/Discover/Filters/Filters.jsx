import SelectOption from "./SelectOption";
import Filter from "./Filter";
import FilterBtn from "./FilterBtn";
import Genres from "../Genres/Genres";

export default function Filters({
  moviesOrShows,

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

  genres,
  genresError,
  genresStatus,
}) {
  return (
    <div className="cards__filter cards-filters">
      <div className="cards-filters__wrap">
        <Filter
          btn={<FilterBtn text={typeText} title={"Type"} />}
          filterClassesBtn="cards-filter__btn cards-filter-btn"
          idValue="type"
        >
          <>
            <SelectOption
              value="discover"
              isCurrent={newType === 'discover'}
              onClick={handleChangeType}
            >
              Discover
            </SelectOption>

            {/* <SelectOption value="today-trending" onClick={handleChangeType} isCurrent={type.val === 'today-trending'} >Today's Trending</SelectOption>
            <SelectOption value="week-trending" onClick={handleChangeType} isCurrent={type.val === 'week-trending'}>This Week's Trending</SelectOption> */}

            <SelectOption
              value="popular"
              onClick={handleChangeType}
              isCurrent={newType === 'popular'}
            >
              Popular
            </SelectOption>
            <SelectOption
              value={`${moviesOrShows === "movies" ? "now-playing" : "on-the-air"}`}
              onClick={handleChangeType}
              isCurrent={newType === "now-playing" || newType === "on-the-air"}
            >
              {`${moviesOrShows === "movies" ? "Now Playing" : "On The Air"}`}
            </SelectOption>

            {moviesOrShows === "movies" ? (
              <SelectOption
                value="upcoming"
                onClick={handleChangeType}
                isCurrent={newType === 'upcoming'}
              >
                Upcoming
              </SelectOption>
            ) : (
              <SelectOption
                value="airing-today"
                onClick={handleChangeType}
                isCurrent={newType === "airing-today"}
              >
                Airing Today
              </SelectOption>
            )}
            <SelectOption
              value="top-rated"
              onClick={handleChangeType}
              isCurrent={newType === "top-rated"}
            >
              Top Rated
            </SelectOption>
          </>
        </Filter>

        <Filter
          btn={
            <FilterBtn
              text={genreText.length === 0 ? 'Select genres' : genreText.join(', ')}
              title={"Genres"}
              defaultVal={newGenres === ''}
            />
          }
          filterClassesBtn="cards-filter__btn cards-filter-btn"
          idValue={"genre"}
        >
          <Genres
            genres={genres}
            genresError={genresError}
            genresStatus={genresStatus}

            newGenres={newGenres}

            handleChangeGenre={handleChangeGenre}
          />
        </Filter>

        <Filter
          btn={<FilterBtn text={adultText} title={"Adult"} />}
          filterClassesBtn="cards-filter__btn cards-filter-btn"
          idValue={"adult"}
        >
          <>
            <SelectOption
              value="false"
              onClick={handleChangeAdult}
              isCurrent={newAdult === "false"}
            >
              No
            </SelectOption>

            <SelectOption
              value="true"
              onClick={handleChangeAdult}
              isCurrent={newAdult === "true"}
            >
              Yes
            </SelectOption>
          </>
        </Filter>
      </div>

      <button className="cards-filters__reset-btn" onClick={handleResetFilters}>
        Reset Filters
      </button>
    </div>
  );
}
