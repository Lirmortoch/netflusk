import useFilters from './useFilters';
import SelectOption from "./Filter/SelectOption";

export default function Filters({}) {
  const {
    moviesOrShows,
    
    type,
    genre,
    page,
    genres,
  } = useFilters();

  return (
    <div className="cards__filter cards-filters">
      <ul className="cards-filters__select cards-filter" id="type">
        <SelectOption value="discover" isCurrent={true}>Discover</SelectOption>
        
        <SelectOption value="today-trending">Today's Trending</SelectOption>
      
        <SelectOption value="week-trending">This Week's Trending</SelectOption>
      
        <SelectOption value="popular">Popular</SelectOption>

        <SelectOption 
            value={`${moviesOrShows === 'movies' ? 'now-playing' : 'on-the-air'}`}
          >
            {`${moviesOrShows === 'movies' ? 'Now Playing' : 'On The Air'}`}
        </SelectOption>
        
        { moviesOrShows === 'movies' 
          ? <SelectOption value="upcoming">Upcoming</SelectOption>
          : null 
        }

        <SelectOption value="top-rated">Top Rated</SelectOption>
      </ul>

      <ul className="cards-filters__select cards-filter" id="genre">

      </ul>
    </div>
  );
}