import http from 'k6/http';
import { BASE_URL } from '../config/env.js';
import { authHeaders } from './auth.js';

export function addToCart(token, productId, quantity) {
  return http.post(`${BASE_URL}/cart/items`, JSON.stringify({ productId, quantity }), {
    headers: authHeaders(token),
  });
}

export function getCart(token) {
  return http.get(`${BASE_URL}/cart`, { headers: authHeaders(token) });
}
