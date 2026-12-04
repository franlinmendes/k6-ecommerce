import { SharedArray } from 'k6/data';
import { VUS, RAMP_UP, HOLD, RAMP_DOWN } from '../config/env.js';
import { closedThresholds } from '../config/thresholds.js';
import { prepareEnvironment } from '../helpers/setup.js';
import { purchaseJourney } from '../flows/purchase.js';

const users = new SharedArray('usuarios', () => JSON.parse(open('../data/users.json')));

export const options = {
  scenarios: {
    compra_modelo_fechado: {
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { duration: RAMP_UP, target: VUS },
        { duration: HOLD, target: VUS },
        { duration: RAMP_DOWN, target: 0 },
      ],
      gracefulRampDown: '10s',
    },
  },
  thresholds: closedThresholds,
};

export function setup() {
  return prepareEnvironment();
}

export default function (data) {
  purchaseJourney(data, users);
}
