import { error } from '../utils/logger';
import { API_READ_ACCESS_TOKEN } from '../utils/config';
import { shiftDays } from '../utils/utils';

const baseUrl = 'https://api.themoviedb.org/3';

const getNowPlayingMovies = async (page = 1, additionalOptions = {}) => {
  try {
    const url = `${baseUrl}/movie/now_playing?language=en-US&page=${page}`;
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json', 
        'content-type': 'application/json',
        Authorization: `Bearer ${API_READ_ACCESS_TOKEN}`,
      },
    }

    const response = await fetch(url, options);

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(errorData?.status_message || `HTTP ${response.status}`);
    }

    const data = await response.json();

    return data;
  }
  catch (err) {
    error(`Can't get 'now playing' movies: ${err}`);
    throw err;
  }
}
const getPopularMovies = async (page = 1, additionalOptions = {}) => {
  try {
    const url = `${baseUrl}/movie/popular?language=en-US&page=${page}`;
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json', 
        'content-type': 'application/json',
        Authorization: `Bearer ${API_READ_ACCESS_TOKEN}`,
      },
    }

    const response = await fetch(url, options);

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(errorData?.status_message || `HTTP ${response.status}`);
    }

    const data = await response.json();

    return data;
  }
  catch (err) {
    error(`Can't get popular movies: ${err}`);
    throw err;
  }
}
const getTopRatedMovies = async (page = 1, additionalOptions = {}) => {
  try {
    const url = `${baseUrl}/movie/top_rated?language=en-US&page=${page}`;
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json', 
        'content-type': 'application/json',
        Authorization: `Bearer ${API_READ_ACCESS_TOKEN}`,
      },
    }

    const response = await fetch(url, options);

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(errorData?.status_message || `HTTP ${response.status}`);
    }

    const data = await response.json();

    return data;
  }
  catch (err) {
    error(`Can't get 'top rated' movies: ${err}`);
    throw err;
  }
}
const getUpcomingMovies = async (page = 1, additionalOptions = {}) => {
  try {
    const url = `${baseUrl}/movie/upcoming?language=en-US&page=${page}`;
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json', 
        'content-type': 'application/json',
        Authorization: `Bearer ${API_READ_ACCESS_TOKEN}`,
      },
    }

    const response = await fetch(url, options);

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(errorData?.status_message || `HTTP ${response.status}`);
    }

    const data = await response.json();

    return data;
  }
  catch (err) {
    error(`Can't get upcoming movies: ${err}`);
    throw err;
  }
}
const getTrendingMovies = async (time_window = 'day') => {
  try {
    const url = `${baseUrl}/trending/movie/${time_window}?language=en-US`;
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json', 
        'content-type': 'application/json',
        Authorization: `Bearer ${API_READ_ACCESS_TOKEN}`,
      },
    }

    const response = await fetch(url, options);

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(errorData?.status_message || `HTTP ${response.status}`);
    }

    const data = await response.json();

    return data;
  }
  catch (err) {
    error(`Can't get trending movies: ${err}`);
    throw err;
  }
}
const getMoviesGenres = async () => {
  try {
    const url = `${baseUrl}/genre/movie/list`;
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json', 
        'content-type': 'application/json',
        Authorization: `Bearer ${API_READ_ACCESS_TOKEN}`,
      },
    }

    const response = await fetch(url, options);

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(errorData?.status_message || `HTTP ${response.status}`);
    }

    const data = await response.json();

    return data;
  }
  catch (err) {
    error(`Can't get movies genres: ${err}`);
    throw err;
  }
}
const getDiscoverMovies = async (page = 1, genre = null, adult = false) => {
  try {
    const url = `${baseUrl}/discover/movie?include_adult=${adult}&language=en-US&page=${page}${genre !== null ? `&with_genres=${genre}` : ''}`;
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json', 
        'content-type': 'application/json',
        Authorization: `Bearer ${API_READ_ACCESS_TOKEN}`,
      },
    }

    const response = await fetch(url, options);

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(errorData?.status_message || `HTTP ${response.status}`);
    }

    const data = await response.json();

    return data;
  }
  catch (err) {
    error(`Can't get 'discover' movies: ${err}`);
    throw err;
  }
}

const getFilteredNowPlayingMoviesByGenre = async (page = 1, genre = null, adult = false) => {
  try {
    const url = `${baseUrl}/discover/movie?include_adult=${adult}&include_video=false&language=en-US&page=${page}&sort_by=popularity.desc&with_release_type=2|3&release_date.gte=${shiftDays(-49)}&release_date.lte=${shiftDays(0)}${genre !== null ? `&with_genres=${genre}` : ''}`;
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json', 
        'content-type': 'application/json',
        Authorization: `Bearer ${API_READ_ACCESS_TOKEN}`,
      },
    }

    const response = await fetch(url, options);

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(errorData?.status_message || `HTTP ${response.status}`);
    }

    const data = await response.json();

    return data;
  }
  catch (err) {
    error(`Can't get 'now playing' movies: ${err}`);
    throw err;
  }
}
const getFilteredPopularMoviesByGenre = async (page = 1, genre = null, adult = false) => {
  try {
    const url = `${baseUrl}/discover/movie?include_adult=${adult}&include_video=false&language=en-US&page=${page}&sort_by=popularity.desc${genre !== null ? `&with_genres=${genre}` : ''}`;
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json', 
        'content-type': 'application/json',
        Authorization: `Bearer ${API_READ_ACCESS_TOKEN}`,
      },
    }

    const response = await fetch(url, options);

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(errorData?.status_message || `HTTP ${response.status}`);
    }

    const data = await response.json();

    return data;
  }
  catch (err) {
    error(`Can't get 'popular' movies: ${err}`);
    throw err;
  }
}
const getFilteredTopRatedMoviesByGenre = async (page = 1, genre = null, adult = false) => {
  try {
    const url = `${baseUrl}/discover/movie?include_adult=${adult}&include_video=false&language=en-US&page=${page}&sort_by=vote_average.desc&vote_count.gte=200${genre !== null ? `&with_genres=${genre}` : ''}`;
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json', 
        'content-type': 'application/json',
        Authorization: `Bearer ${API_READ_ACCESS_TOKEN}`,
      },
    }

    const response = await fetch(url, options);

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(errorData?.status_message || `HTTP ${response.status}`);
    }

    const data = await response.json();

    return data;
  }
  catch (err) {
    error(`Can't get 'top rated' movies: ${err}`);
    throw err;
  }
}
const getFilteredUpcomingMoviesByGenre = async (page = 1, genre = null, adult = false) => {
  try {
    const url = `${baseUrl}/discover/movie?include_adult=${adult}&include_video=false&language=en-US&page=${page}&sort_by=popularity.desc&with_release_type=2|3&release_date.gte=${shiftDays(1)}&release_date.lte=${shiftDays(21)}${genre !== null ? `&with_genres=${genre}` : ''}`;
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json', 
        'content-type': 'application/json',
        Authorization: `Bearer ${API_READ_ACCESS_TOKEN}`,
      },
    }

    const response = await fetch(url, options);

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(errorData?.status_message || `HTTP ${response.status}`);
    }

    const data = await response.json();

    return data;
  }
  catch (err) {
    error(`Can't get 'upcoming' movies: ${err}`);
    throw err;
  }
}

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