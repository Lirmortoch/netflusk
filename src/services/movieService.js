import { apiReq } from './service';

const getNowPlayingMovies = async (page = 1, signal, ) => apiReq(`/movie/now_playing?language=en-US&page=${page}`, { signal });
const getPopularMovies = async (page = 1, signal, ) => apiReq(`/movie/popular?language=en-US&page=${page}`, { signal });
const getTopRatedMovies = async (page = 1, signal, ) => apiReq(`/movie/top_rated?language=en-US&page=${page}`, { signal });
const getUpcomingMovies = async (page = 1, signal, ) => apiReq(`/movie/upcoming?language=en-US&page=${page}`, { signal });
const getTrendingMovies = async (time_window = 'day', signal, ) => apiReq(`/trending/movie/${time_window}?language=en-US`, { signal });

const getMoviesGenres = async (signal) => apiReq('/genre/movie/list', { signal });

const getDiscoverMovies = async (params, signal) => apiReq('/discover/movie', { params, signal });
const getFilteredNowPlayingMoviesByGenre = async (params, signal) => apiReq('/discover/movie?sort_by=popularity.desc&with_release_type=2|3', { params, signal });
const getFilteredPopularMoviesByGenre = async (params, signal) => apiReq('/discover/movie?sort_by=popularity.desc', { params, signal });
const getFilteredTopRatedMoviesByGenre = async (params, signal) => apiReq('/discover/movie?sort_by=vote_average.desc&vote_count.gte=200', { params, signal });
const getFilteredUpcomingMoviesByGenre = async (params, signal) => apiReq('/discover/movie?sort_by=popularity.desc&with_release_type=2|3', { params, signal });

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