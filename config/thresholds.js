export const commonThresholds = {
  http_req_failed: ['rate<0.05'],
  http_req_duration: ['p(95)<800'],
  'http_req_duration{endpoint:products}': ['p(95)<500'],
  checks: ['rate>0.95'],
};

export const closedThresholds = {
  ...commonThresholds,
  login_duration: ['p(95)<600'],
  order_creation_time: ['p(95)<1000'],
  order_success_rate: ['rate>0.9'],
  orders_created: ['count>0'],
};

export const openThresholds = {
  ...commonThresholds,
  'http_req_duration{endpoint:search}': ['p(95)<800'],
  dropped_iterations: ['count<1'],
};
