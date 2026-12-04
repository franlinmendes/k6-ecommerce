import { sleep } from 'k6';
import { THINK_MIN, THINK_MAX } from '../config/env.js';

export function thinkTime() {
  sleep(THINK_MIN + Math.random() * (THINK_MAX - THINK_MIN));
}
