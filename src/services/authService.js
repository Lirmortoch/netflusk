import { apiReq } from './service';

const getGuestSession = async (signal) => apiReq('/authentication/guest_session/new', { signal });
const createReqToken = async (signal) => apiReq('/authentication/token/new', { signal });
const createSessionId = async (request_token, signal) => apiReq('/authentication/session/new', { method: 'POST', body: { request_token }, signal });
const getUserInfo = async (session_id, signal) => apiReq('/account/null', { params: { session_id }, signal });

export {
  getGuestSession,
  createReqToken,
  createSessionId,
  getUserInfo,
}