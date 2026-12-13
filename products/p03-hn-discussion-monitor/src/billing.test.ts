import assert from 'node:assert/strict';
import test from 'node:test';
import { deliverAndCharge, RESULT_EVENT } from './billing.js';

test('charges one event per delivered hit', async () => {
  const charged: string[] = [];
  const pushed: string[] = [];
  const results = [{ objectID: '1' }, { objectID: '2' }] as any;
  const summary = await deliverAndCharge(results, { charge: async ({ eventName }) => { charged.push(eventName); return { chargedCount: 1, eventChargeLimitReached: false, chargeableWithinLimit: {} }; } }, { push: async (record) => { pushed.push(record.objectID); } });
  assert.deepEqual(charged, [RESULT_EVENT, RESULT_EVENT]);
  assert.deepEqual(pushed, ['1', '2']);
  assert.equal(summary.deliveredResults, 2);
});

test('does not deliver a hit when the run budget is exhausted', async () => {
  let pushed = 0;
  const summary = await deliverAndCharge([{ objectID: '1' }] as any, { charge: async () => ({ chargedCount: 0, eventChargeLimitReached: true, chargeableWithinLimit: {} }) }, { push: async () => { pushed += 1; } });
  assert.equal(pushed, 0);
  assert.equal(summary.budgetExhausted, true);
  assert.equal(summary.withheldForBudget, 1);
});
