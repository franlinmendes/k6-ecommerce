import { listProducts, searchProducts, getProduct } from '../requests/products.js';
import { checkResponse, safeJson } from '../helpers/checks.js';
import { randomItem } from '../helpers/data.js';
import { thinkTime } from '../helpers/think.js';

export function browseJourney(terms) {
  const term = randomItem(terms);

  const listRes = listProducts({
    category: term.category,
    minPrice: term.minPrice,
    maxPrice: term.maxPrice,
    limit: 10,
  });
  checkResponse(listRes, 'Listar produtos', 200, {
    'retornou paginação': (b) => Array.isArray(b.items) && b.page === 1,
  });

  const searchRes = searchProducts({ q: term.q, limit: 10 });
  checkResponse(searchRes, 'Buscar produtos', 200, {
    'retornou itens': (b) => Array.isArray(b.items),
  });

  const found = safeJson(searchRes)?.items || [];
  if (found.length > 0) {
    const product = randomItem(found);
    const detailRes = getProduct(product.id);
    checkResponse(detailRes, 'Detalhe do produto', 200, {
      'id confere': (b) => b.id === product.id,
    });
  }
  thinkTime();
}
