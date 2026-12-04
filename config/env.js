const num = (value, fallback) =>
  value !== undefined && value !== '' && !isNaN(Number(value)) ? Number(value) : fallback;

export const BASE_URL = (__ENV.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');

export const THINK_MIN = num(__ENV.THINK_MIN, 1);
export const THINK_MAX = num(__ENV.THINK_MAX, 3);

export const RAMP_UP = __ENV.RAMP_UP || '30s';
export const HOLD = __ENV.HOLD || '1m';
export const RAMP_DOWN = __ENV.RAMP_DOWN || '30s';

export const VUS = num(__ENV.VUS, 5);

export const PEAK_RATE = num(__ENV.PEAK_RATE, 10);
export const PRE_ALLOCATED_VUS = num(__ENV.PRE_ALLOCATED_VUS, 40);
export const MAX_VUS = num(__ENV.MAX_VUS, 100);
