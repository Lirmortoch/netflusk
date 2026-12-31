import { apiReq } from './service';

const getNowPlayingMovies = async (signal, page = 1, ) => apiReq(`/movie/now_playing?language=en-US&page=${page}`, { signal });
const getPopularMovies = async (signal, page = 1, ) => apiReq(`/movie/popular?language=en-US&page=${page}`, { signal });

const getTopRatedMovies = async (signal, page = 1, ) => apiReq(`/movie/top_rated?language=en-US&page=${page}`, { signal });
const getUpcomingMovies = async (signal, page = 1, ) => apiReq(`/movie/upcoming?language=en-US&page=${page}`, { signal });
const getTrendingMovies = async (signal, time_window = 'day', ) => apiReq(`/trending/movie/${time_window}?language=en-US`, { signal });

const getMoviesGenres = async (signal) => apiReq('/genre/movie/list', { signal });

const getDiscoverMovies = async (signal, params, ) => apiReq('/discover/movie', { params, signal });
const getFilteredNowPlayingMoviesByGenre = async (signal, params, ) => apiReq('/discover/movie?sort_by=popularity.desc&with_release_type=2|3', { params, signal });
const getFilteredPopularMoviesByGenre = async (signal, params, ) => apiReq('/discover/movie?sort_by=popularity.desc', { params, signal });
const getFilteredTopRatedMoviesByGenre = async (signal, params, ) => apiReq('/discover/movie?sort_by=vote_average.desc&vote_count.gte=200', { params, signal });
const getFilteredUpcomingMoviesByGenre = async (signal, params, ) => apiReq('/discover/movie?sort_by=popularity.desc&with_release_type=2|3', { params, signal });

export {
  getNowPlayingMovies,
  getPopularMovies,
  getTopRatedMovies,
  getUpcomingMovies,
  getTrendingMovies,
  getMoviesGenres,
  getDiscoverMovies,

  getFilteredNowPlayingMoviesByGenre,
  getFilteredPopularMoviesByGenre,
  getFilteredTopRatedMoviesByGenre,
  getFilteredUpcomingMoviesByGenre,
}