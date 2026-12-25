import SelectOption from "./Filter/SelectOption";
import Filter from './Filter/Filter';
import FilterBtn from './Filter/FilterBtn';

export default function Filters({ moviesOrShows, genres, type, genre, adult, handleChangeAdult, handleChangeGenre, handleChangeType, handleResetFilters, }) {
  return (
    <div className="cards__filter cards-filters">
      <div className="cards-filters__wrap">
        <Filter
          btn={<FilterBtn text={type.text} title={'Type'} />}
          filterClassesBtn="cards-filter__btn cards-filter-btn"
          idValue={'type'}
        >
          <>
            <SelectOption value="discover" onClick={handleChangeType} isCurrent={type.val === 'discover'}>Discover</SelectOption>
        
            {/* <SelectOption value="today-trending" onClick={handleChangeType} isCurrent={type.val === 'today-trending'} >Today's Trending</SelectOption>
            <SelectOption value="week-trending" onClick={handleChangeType} isCurrent={type.val === 'week-trending'}>This Week's Trending</SelectOption> */}
        
            <SelectOption value="popular" onClick={handleChangeType} isCurrent={type.val === 'popular'}>Popular</SelectOption>
            <SelectOption
              value={`${moviesOrShows === 'movies' ? 'now-playing' : 'on-the-air'}`}
              onClick={handleChangeType}
              isCurrent={type.val === 'now-playing' || type.val === 'on-the-air'}
            >
              {`${moviesOrShows === 'movies' ? 'Now Playing' : 'On The Air'}`}
            </SelectOption>
        
            { moviesOrShows === 'movies'
              ? <SelectOption value="upcoming" onClick={handleChangeType} isCurrent={type.val === 'upcoming'}>Upcoming</SelectOption>
              : <SelectOption value="airing-today" onClick={handleChangeType} isCurrent={type.val === 'airing-today'}>Airing Today</SelectOption>
            }
            <SelectOption value="top-rated" onClick={handleChangeType} isCurrent={type.val === 'top-rated'}>Top Rated</SelectOption>
          </>
        </Filter>
        
        <Filter
          btn={<FilterBtn text={genre.text} title={'Genre'} defaultVal={ genre.val === null } />}
          filterClassesBtn="cards-filter__btn cards-filter-btn"
          idValue={'genre'}
          >
            <>
              { genres && (
                genres.map(gen => {
                  const text = gen.name;
                  const value = gen.id;

                  return <SelectOption key={value} value={value} onClick={handleChangeGenre} isCurrent={Number(genre.val) === Number(value)}>{text}</SelectOption>
                })
              )}
            </>
        </Filter>

        <Filter
          btn={<FilterBtn text={adult.text} title={'Adult'} />}
          filterClassesBtn="cards-filter__btn cards-filter-btn"
          idValue={'adult'}
        >
          <>
            <SelectOption value="false" onClick={handleChangeAdult} isCurrent={Boolean(adult.val) === false}>No</SelectOption>
        
            <SelectOption value="true" onClick={handleChangeAdult} isCurrent={Boolean(adult.val) === true}>Yes</SelectOption>
          </>
        </Filter>
      </div>

      <button className="cards-filters__reset-btn" onClick={handleResetFilters}>
        Reset Filters
      </button>
    </div>
  );
}