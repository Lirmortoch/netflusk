import { error } from '../utils/logger';
import { API_READ_ACCESS_TOKEN } from '../utils/config';
import { shiftDays } from '../utils/utils';

const baseUrl = 'https://api.themoviedb.org/3';

const getAiringTodayShows = async (page = 1, additionalOptions = {}) => {
  try {
    const url = `${baseUrl}/tv/airing_today?language=en-US&page=${page}`;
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
    error(`Can't get 'airing today' shows: ${err}`);
    throw err;
  }
}
const getOnTheAirTodayShows = async (page = 1, additionalOptions = {}) => {
  try {
    const url = `${baseUrl}/tv/on_the_air?language=en-US&page=${page}`;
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
    error(`Can't get 'on the air' shows: ${err}`);
    throw err;
  }
}
const getPopularShows = async (page = 1, additionalOptions = {}) => {
  try {
    const url = `${baseUrl}/tv/popular?language=en-US&page=${page}`;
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
    error(`Can't get popular shows: ${err}`);
    throw err;
  }
}
const getTopRatedShows = async (page = 1, additionalOptions = {}) => {
  try {
    const url = `${baseUrl}/tv/top_rated?language=en-US&page=${page}`;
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
    error(`Can't get top rated shows: ${err}`);
    throw err;
  }
}
const getTrendingShows = async (time_window = 'day') => {
  try {
    const url = `${baseUrl}/trending/tv/${time_window}?language=en-US`;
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
    error(`Can't get trending shows: ${err}`);
    throw err;
  }
}
const getShowsGenres = async () => {
  try {
    const url = `${baseUrl}/genre/tv/list`;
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
    error(`Can't get shows genres: ${err}`);
    throw err;
  }
}
const getDiscoverShows = async (page = 1, genre = null, adult = false) => {
  try {
    const url = `${baseUrl}/discover/tv?include_adult=${adult}&language=en-US&page=${page}${genre !== null ? `&with_genres=${genre}` : ''}`;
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
    error(`Can't get 'discover' shows: ${err}`);
    throw err;
  }
}

const getFilteredAiringTodayShowsByGenre = async (page = 1, genre = null, adult = false) => {
  try {
    const url = `${baseUrl}/discover/tv?include_adult=${adult}&language=en-US&page=${page}&sort_by=popularity.desc&air_date.lte=${shiftDays(0)}&air_date.gte=${shiftDays(0)}${genre !== null ? `&with_genres=${genre}` : ''}`;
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
    error(`Can't get 'airing today' shows: ${err}`);
    throw err;
  }
}
const getFilteredOnTheAirShowsByGenre = async (page = 1, genre = null, adult = false) => {
  try {
    const url = `${baseUrl}/discover/tv?include_adult=${adult}&language=en-US&page=${page}&sort_by=popularity.desc&air_date.lte=${shiftDays(7)}&air_date.gte=${shiftDays(0)}${genre !== null ? `&with_genres=${genre}` : ''}`;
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
    error(`Can't get 'on the air' shows: ${err}`);
    throw err;
  }
}
const getFilteredPopularShowsByGenre = async (page = 1, genre = null, adult = false) => {
  try {
    const url = `${baseUrl}/discover/tv?include_adult=${adult}&language=en-US&page=${page}&sort_by=popularity.desc${genre !== null ? `&with_genres=${genre}` : ''}`;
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
    error(`Can't get 'popular' shows: ${err}`);
    throw err;
  }
}
const getFilteredTopRatedShowsByGenre = async (page = 1, genre = null, adult = false) => {
  try {
    const url = `${baseUrl}/discover/tv?include_adult=${adult}&language=en-US&page=${page}&sort_by=vote_average.desc&vote_count.gte=200${genre !== null ? `&with_genres=${genre}` : ''}`;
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
    error(`Can't get 'top rated' shows: ${err}`);
    throw err;
  }
}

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