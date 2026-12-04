import { register, login } from '../requests/auth.js';
import { listProducts, getProduct, getStock } from '../requests/products.js';
import { addToCart, getCart } from '../requests/cart.js';
import { createOrder, getOrder } from '../requests/orders.js';
import { checkResponse, safeJson } from '../helpers/checks.js';
import { generateUser, randomInt, randomItem } from '../helpers/data.js';
import { thinkTime } from '../helpers/think.js';
import {
  loginDuration,
  orderCreationTime,
  ordersCreated,
  orderSuccessRate,
  cartItemsGauge,
} from '../helpers/metrics.js';

function authenticate(users) {
  let credentials;

  if (__ITER % 2 === 0) {
    credentials = users[(__VU - 1) % users.length];
  } else {
    const newUser = generateUser();
    const registerRes = register(newUser);
    checkResponse(registerRes, 'Cadastro', 201, {
      'retornou o id do usuário': (b) => b.user && b.user.id > 0,
    });
    credentials = { email: newUser.email, password: newUser.password };
  }

  const loginRes = login(credentials.email, credentials.password);
  loginDuration.add(loginRes.timings.duration);
  checkResponse(loginRes, 'Login', 200, { 'retornou o token': (b) => !!b.token });

  return safeJson(loginRes)?.token;
}

export function purchaseJourney(data, users) {
  const token = authenticate(users);
  if (!token) return;
  thinkTime();

  const listRes = listProducts({
    category: randomItem(data.categories),
    page: randomInt(1, 5),
    limit: 10,
  });
  checkResponse(listRes, 'Listar produtos', 200, {
    'retornou itens': (b) => Array.isArray(b.items) && b.items.length > 0,
  });
  const items = safeJson(listRes)?.items || [];
  if (items.length === 0) return;
  thinkTime();

  const product = randomItem(items);
  const detailRes = getProduct(product.id);
  checkResponse(detailRes, 'Detalhe do produto', 200, {
    'id confere': (b) => b.id === product.id,
  });

  const stockRes = getStock(product.id);
  checkResponse(stockRes, 'Consulta de estoque', 200, {
    'estoque é numérico': (b) => typeof b.stock === 'number',
  });
  thinkTime();

  const addRes = addToCart(token, product.id, 1);
  checkResponse(addRes, 'Adicionar ao carrinho', 201, {
    'carrinho tem itens': (b) => b.items.length > 0,
  });

  const cartRes = getCart(token);
  checkResponse(cartRes, 'Consultar carrinho', 200, {
    'carrinho não está vazio': (b) => b.items.length > 0,
  });
  cartItemsGauge.add((safeJson(cartRes)?.items || []).length);
  thinkTime();

  const orderRes = createOrder(token);
  orderCreationTime.add(orderRes.timings.duration);
  orderSuccessRate.add(orderRes.status === 201);
  if (orderRes.status === 201) ordersCreated.add(1);

  checkResponse(orderRes, 'Criar pedido', 201, {
    'pedido PENDING com total': (b) => b.status === 'PENDING' && b.total > 0,
  });
  const orderId = safeJson(orderRes)?.id;
  if (!orderId) return;

  const getOrderRes = getOrder(token, orderId);
  checkResponse(getOrderRes, 'Consultar pedido', 200, {
    'mesmo id do pedido criado': (b) => b.id === orderId,
  });
  thinkTime();
}
