import { check } from 'k6';

export function safeJson(res) {
  try {
    return res.json();
  } catch (e) {
    return null;
  }
}

export function checkResponse(res, label, expectedStatus, validators = {}, maxMs = 1000) {
  const body = safeJson(res);
  const rules = {
    [`${label} - status ${expectedStatus}`]: (r) => r.status === expectedStatus,
    [`${label} - resposta < ${maxMs}ms`]: (r) => r.timings.duration < maxMs,
  };
  for (const [name, fn] of Object.entries(validators)) {
    rules[`${label} - ${name}`] = () => body !== null && !!fn(body);
  }
  return check(res, rules);
}
