Testes usando  k6 da [API de eCommerce](https://github.com/tiagotaq/ecommerce_performance_lab_api), uma copia sem alteracoes foi criada em `api/`  para que o professor possa validar.

## Como executar

```
cd api 
npm install 
npm start
```
O localhost vai ser iniciado.

Em outro terminal, na raiz do projeto:

k6 run tests/closed-model.js              # modelo fechado: jornada de compra
k6 run tests/open-model.js                # modelo aberto: navegação
k6 run -e VUS=8 -e THINK_MAX=2 tests/closed-model.js


A API degrada conforme o req/s (latência em `GET /products`, 503 em `POST /orders` acima de 10 rps). Por isso o padrão do modelo fechado é 5 VUs: com 10 VUs, picos de requests alinhadas passam de 10 rps e `order_success_rate` falha. Os dados da API ficam em memória: reinicie-a para comparar execuções.

## Onde cada conceito foi aplicado

| Conceito | Onde |
|---|---|
| Rampup e Rampdown (stages) | `stages` em `tests/closed-model.js` (`ramping-vus`) e `tests/open-model.js` (`ramping-arrival-rate`): sobe, mantém e desce. Durações em `RAMP_UP`, `HOLD`, `RAMP_DOWN` (`config/env.js`). |
| Think Time (sleep) | `thinkTime()` em `helpers/think.js` faz `sleep()` aleatório entre `THINK_MIN` e `THINK_MAX`. Chamado entre os passos em `flows/purchase.js` e `flows/browse.js`. |
| Checks | `checkResponse()` em `helpers/checks.js` usa `check()` para validar status, tempo e campos do body. Usado em todas as requests dos `flows/` e no `setup`. |
| Thresholds | `config/thresholds.js`: `http_req_failed`, `http_req_duration`, `checks`, thresholds por tag (`{endpoint:products}`, `{endpoint:search}`), das métricas customizadas e `dropped_iterations`. Aplicados na opção `thresholds` dos dois testes. |
| Geração dinâmica de dados | `generateUser()` em `helpers/data.js` gera nome e e-mail únicos (timestamp + VU + iteração + aleatório). `flows/purchase.js` cadastra um usuário novo a cada iteração ímpar. |
| Reaproveitamento de dados de outra request | Token do login enviado no header `Authorization` das requests seguintes (`authHeaders` em `requests/auth.js`); id do produto vindo de `GET /products` usado em detalhe, estoque e carrinho; id do pedido de `POST /orders` usado em `GET /orders/:id` (`flows/purchase.js`). |
| Variáveis de ambiente | `config/env.js` lê `__ENV`: `BASE_URL`, `THINK_MIN`, `THINK_MAX`, `RAMP_UP`, `HOLD`, `RAMP_DOWN`, `VUS`, `PEAK_RATE`, `PRE_ALLOCATED_VUS`, `MAX_VUS`. Passadas com `k6 run -e NOME=valor`. |
| SharedArray (Data Driven) | `users` em `tests/closed-model.js` lê `data/users.json` (credenciais de login); `terms` em `tests/open-model.js` lê `data/search-terms.json` (buscas e filtros). |
| Função setup | `prepareEnvironment()` em `helpers/setup.js`, exportada como `setup()` nos dois testes: confere `/status` e lê as categorias usadas nos filtros. O retorno chega como `data` na função principal. |
| Métricas customizadas | `helpers/metrics.js`: `Trend` (`login_duration`, `order_creation_time`), `Counter` (`orders_created`), `Rate` (`order_success_rate`), `Gauge` (`cart_items`). Alimentadas em `flows/purchase.js`. |
| Modelo fechado (VUs) | `tests/closed-model.js`: executor `ramping-vus`, a carga é o número de usuários virtuais. |
| Modelo aberto (throughput) | `tests/open-model.js`: executor `ramping-arrival-rate`, a carga é em iterações por segundo (`timeUnit: '1s'`), com `preAllocatedVUs` e `maxVUs`. |
| Modularização | `config/`, `helpers/`, `requests/` e `flows/` são importados pelos dois testes em `tests/`, sem duplicar código. |
