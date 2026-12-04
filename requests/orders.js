import http from 'k6/http';
import { BASE_URL } from '../config/env.js';
import { authHeaders } from './auth.js';

export function createOrder(token) {
  return http.post(`${BASE_URL}/orders`, null, { headers: authHeaders(token) });
}

export function getOrder(token, id) {
  return http.get(`${BASE_URL}/orders/${id}`, { headers: authHeaders(token) });
}
