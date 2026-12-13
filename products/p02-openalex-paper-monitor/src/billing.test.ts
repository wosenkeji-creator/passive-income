import test from 'node:test';
import assert from 'node:assert/strict';
import { deliverAndCharge, RESULT_EVENT } from './billing.js';

test('billing charges and delivers each result until budget is exhausted', async () => {
  const results = [{ id: 'W1' }, { id: 'W2' }] as any[];
  const events: string[] = [];
  const delivered: string[] = [];
  const summary = await deliverAndCharge(
    results,
    { charge: async ({ eventName }) => { events.push(eventName); return { chargedCount: 1, eventChargeLimitReached: false } as any; } },
    { push: async (record) => { delivered.push(record.id); } },
  );
  assert.deepEqual(events, [RESULT_EVENT, RESULT_EVENT]);
  assert.deepEqual(delivered, ['W1', 'W2']);
  assert.equal(summary.chargedEvents, 2);
});

test('billing withholds the result when the charge limit is already reached', async () => {
  const delivered: string[] = [];
  const summary = await deliverAndCharge(
    [{ id: 'W1' }] as any[],
    { charge: async () => ({ chargedCount: 0, eventChargeLimitReached: true } as any) },
    { push: async (record) => { delivered.push(record.id); } },
  );
  assert.deepEqual(delivered, []);
  assert.equal(summary.budgetExhausted, true);
  assert.equal(summary.withheldForBudget, 1);
});
