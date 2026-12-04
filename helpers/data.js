export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function randomItem(list) {
  return list[randomInt(0, list.length - 1)];
}

export function generateUser() {
  const suffix = `${Date.now()}-${__VU}-${__ITER}-${randomInt(0, 999999)}`;
  return {
    name: `Usuario k6 ${suffix}`,
    email: `k6.${suffix}@perf.test`,
    password: 'Senha@123',
  };
}
