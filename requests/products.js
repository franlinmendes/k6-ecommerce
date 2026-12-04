import http from 'k6/http';
import { BASE_URL } from '../config/env.js';

function queryString(params) {
  return Object.keys(params)
    .map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(params[k])}`)
    .join('&');
}

export function status() {
  return http.get(`${BASE_URL}/status`);
}

export function listCategories() {
  return http.get(`${BASE_URL}/categories`);
}

export function listProducts(params) {
  return http.get(`${BASE_URL}/products?${queryString(params)}`, { tags: { endpoint: 'products' } });
}

export function searchProducts(params) {
  return http.get(`${BASE_URL}/search/products?${queryString(params)}`, {
    tags: { endpoint: 'search' },
  });
}

export function getProduct(id) {
  return http.get(`${BASE_URL}/products/${id}`);
}

export function getStock(id) {
  return http.get(`${BASE_URL}/products/${id}/stock`);
}
