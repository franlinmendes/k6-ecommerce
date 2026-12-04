import { Trend, Counter, Rate, Gauge } from 'k6/metrics';

export const loginDuration = new Trend('login_duration', true);
export const orderCreationTime = new Trend('order_creation_time', true);
export const ordersCreated = new Counter('orders_created');
export const orderSuccessRate = new Rate('order_success_rate');
export const cartItemsGauge = new Gauge('cart_items');
