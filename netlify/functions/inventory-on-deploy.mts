import type { DeploySucceededEvent } from '@netlify/functions';
import observe from './inventory-observer.mts';

export default {
  async deploySucceeded(event: DeploySucceededEvent) {
    if (event.deploy.context !== 'production') return;
    await observe();
  },
};
