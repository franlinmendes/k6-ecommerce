import { SharedArray } from 'k6/data';
import {
  PEAK_RATE,
  PRE_ALLOCATED_VUS,
  MAX_VUS,
  RAMP_UP,
  HOLD,
  RAMP_DOWN,
} from '../config/env.js';
import { openThresholds } from '../config/thresholds.js';
import { prepareEnvironment } from '../helpers/setup.js';
import { browseJourney } from '../flows/browse.js';

const terms = new SharedArray('termos-de-busca', () =>
  JSON.parse(open('../data/search-terms.json')),
);

export const options = {
  scenarios: {
    navegacao_modelo_aberto: {
      executor: 'ramping-arrival-rate',
      startRate: 1,
      timeUnit: '1s',
      preAllocatedVUs: PRE_ALLOCATED_VUS,
      maxVUs: MAX_VUS,
      stages: [
        { duration: RAMP_UP, target: PEAK_RATE },
        { duration: HOLD, target: PEAK_RATE },
        { duration: RAMP_DOWN, target: 0 },
      ],
    },
  },
  thresholds: openThresholds,
};

export function setup() {
  return prepareEnvironment();
}

export default function () {
  browseJourney(terms);
}
