import { apiReq } from './service';

const getAiringTodayShows = async (page = 1, signal, ) => apiReq(`/tv/airing_today?language=en-US&page=${page}`, { signal });
const getOnTheAirTodayShows = async (page = 1, signal, ) => apiReq(`/tv/on_the_air?language=en-US&page=${page}`, { signal });
const getPopularShows = async (page = 1, signal, ) => apiReq(`/tv/popular?language=en-US&page=${page}`, { signal });
const getTopRatedShows = async (page = 1, signal, ) => apiReq(`/tv/top_rated?language=en-US&page=${page}`, { signal });
const getTrendingShows = async (time_window = 'day', signal, ) => apiReq(`/trending/tv/${time_window}?language=en-US`, { signal });

const getShowsGenres = async (signal, ) => apiReq('/genre/tv/list', { signal });

const getDiscoverShows = async (params, signal, ) => apiReq('/discover/tv', { params, signal });

const getFilteredAiringTodayShowsByGenre = async (params, signal) => apiReq('/discover/tv?sort_by=popularity.desc', { params, signal });
const getFilteredOnTheAirShowsByGenre = async (params, signal) => apiReq('/discover/tv?sort_by=popularity.desc', { params, signal });
const getFilteredPopularShowsByGenre = async (params, signal) => apiReq('/discover/tv?sort_by=popularity.desc', { params, signal });
const getFilteredTopRatedShowsByGenre = async (params, signal) => apiReq('/discover/tv?sort_by=vote_average.desc&vote_count.gte=200',  {params, signal });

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