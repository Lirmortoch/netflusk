import { error } from '../utils/logger';
import { API_READ_ACCESS_TOKEN } from '../utils/config';

const baseUrl = 'https://api.themoviedb.org/3';

export async function apiReq(path, { method = 'GET', params, body, signal, additionalHeaders, } = {}, errStr = '' ) {
  try {
    const query = params ? `?${new URLSearchParams(params)}` : '';
    
    const url = `${baseUrl}${path}${query}`;
    const options = {
      method,
      signal,
      headers: {
        accept: 'application/json', 
        'content-type': 'application/json',
        Authorization: `Bearer ${API_READ_ACCESS_TOKEN}`,
        ...( additionalHeaders &&  {...additionalHeaders} ),
      },
      ...(body && { body: JSON.stringify(body)}),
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
    error(`${errStr !== '' ? `${errStr}: ` : ''}${err}`);
    throw err;
  }
}