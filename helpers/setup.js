import { check, fail } from 'k6';
import { status, listCategories } from '../requests/products.js';
import { safeJson } from './checks.js';

export function prepareEnvironment() {
  if (!check(status(), { 'setup - API disponível': (r) => r.status === 200 })) {
    fail('API indisponível');
  }

  const categories = (safeJson(listCategories())?.items || []).slice(0, 10).map((c) => c.name);

  return { categories };
}
