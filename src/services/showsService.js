import { apiReq } from './service';

const getAiringTodayShows = async (signal, page = 1, ) => apiReq(`/tv/airing_today?language=en-US&page=${page}`, { signal });
const getOnTheAirTodayShows = async (signal, page = 1, ) => apiReq(`/tv/on_the_air?language=en-US&page=${page}`, { signal });
const getPopularShows = async (signal, page = 1, ) => apiReq(`/tv/popular?language=en-US&page=${page}`, { signal });
const getTopRatedShows = async (signal, page = 1, ) => apiReq(`/tv/top_rated?language=en-US&page=${page}`, { signal });
const getTrendingShows = async (signal, time_window = 'day', ) => apiReq(`/trending/tv/${time_window}?language=en-US`, { signal });

const getShowsGenres = async (signal, ) => apiReq('/genre/tv/list', { signal });

const getDiscoverShows = async (signal, params, ) => apiReq('/discover/tv', { params, signal });

const getFilteredAiringTodayShowsByGenre = async (signal, params, ) => apiReq('/discover/tv?sort_by=popularity.desc', { params, signal });
const getFilteredOnTheAirShowsByGenre = async (signal, params, ) => apiReq('/discover/tv?sort_by=popularity.desc', { params, signal });
const getFilteredPopularShowsByGenre = async (signal, params, ) => apiReq('/discover/tv?sort_by=popularity.desc', { params, signal });
const getFilteredTopRatedShowsByGenre = async (signal, params, ) => apiReq('/discover/tv?sort_by=vote_average.desc&vote_count.gte=200',  { params, signal });

export {
  getAiringTodayShows,
  getOnTheAirTodayShows,
  getPopularShows,
  getTopRatedShows,
  getTrendingShows,
  getShowsGenres,
  getDiscoverShows,

  getFilteredAiringTodayShowsByGenre,
  getFilteredOnTheAirShowsByGenre,
  getFilteredPopularShowsByGenre,
  getFilteredTopRatedShowsByGenre,
}