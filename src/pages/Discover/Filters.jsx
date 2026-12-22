import useFilters from './useFilters';
import SelectOption from "./Filter/SelectOption";
import Filter from './Filter/Filter';
import FilterBtn from './Filter/FilterBtn';

export default function Filters({}) {
  const {
    moviesOrShows,

    genres,

    type,
    genre,

    setType,
    setGenre,
  } = useFilters();

  function handleChangeType(e) {
    setType({ val: e.currentTarget.value, text: e.currentTarget.textContent });
  }

  return (
    <div className="cards__filter cards-filters">
      <Filter
        btn={<FilterBtn text={type.text} title={'Type'} />}
        filterClassesBtn="cards-filter__btn cards-filter-btn" 
        idValue={'type'}
        >
          <>
            <SelectOption value="discover" onClick={handleChangeType} isCurrent={true}>Discover</SelectOption>
            
            <SelectOption value="today-trending" onClick={handleChangeType}>Today's Trending</SelectOption>
          
            <SelectOption value="week-trending" onClick={handleChangeType}>This Week's Trending</SelectOption>
          
            <SelectOption value="popular" onClick={handleChangeType}>Popular</SelectOption>

            <SelectOption 
                value={`${moviesOrShows === 'movies' ? 'now-playing' : 'on-the-air'}`}
                onClick={handleChangeType}
              >
                {`${moviesOrShows === 'movies' ? 'Now Playing' : 'On The Air'}`}
            </SelectOption>
            
            { moviesOrShows === 'movies' 
              ? <SelectOption value="upcoming" onClick={handleChangeType}>Upcoming</SelectOption>
              : null 
            }

            <SelectOption value="top-rated" onClick={handleChangeType}>Top Rated</SelectOption>
          </>
      </Filter>


      <Filter
        btn={<FilterBtn text={genre.text} title={'Genre'} defaultVal={ genre.val === null } />}
        filterClassesBtn="cards-filter__btn cards-filter-btn" 
        idValue={'genre'}
        >
          <>
            
          </>
      </Filter>
    </div>
  );
}