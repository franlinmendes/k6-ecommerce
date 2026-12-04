import http from 'k6/http';
import { BASE_URL } from '../config/env.js';

const JSON_HEADERS = { 'Content-Type': 'application/json' };

export function register(user) {
  return http.post(`${BASE_URL}/auth/register`, JSON.stringify(user), { headers: JSON_HEADERS });
}

export function login(email, password) {
  return http.post(`${BASE_URL}/auth/login`, JSON.stringify({ email, password }), {
    headers: JSON_HEADERS,
  });
}

export function authHeaders(token) {
  return { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` };
}
