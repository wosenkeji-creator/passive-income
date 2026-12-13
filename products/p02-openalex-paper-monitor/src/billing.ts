import type { ChargeResult } from 'apify';
import type { PaperRecord } from './types.js';

export const RESULT_EVENT = 'paper-result';
export interface ChargeGateway { charge(options: { eventName: string }): Promise<ChargeResult>; }
export interface ResultSink { push(record: PaperRecord): Promise<unknown>; }
export interface BillingSummary { deliveredResults: number; chargedEvents: number; withheldForBudget: number; budgetExhausted: boolean; }

export async function deliverAndCharge(results: readonly PaperRecord[], gateway: ChargeGateway, sink: ResultSink): Promise<BillingSummary> {
  let deliveredResults = 0;
  let chargedEvents = 0;
  let budgetExhausted = false;
  for (const result of results) {
    const charge = await gateway.charge({ eventName: RESULT_EVENT });
    if (charge.chargedCount === 0 && charge.eventChargeLimitReached) { budgetExhausted = true; break; }
    await sink.push(result);
    deliveredResults += 1;
    chargedEvents += charge.chargedCount;
    if (charge.eventChargeLimitReached) { budgetExhausted = true; break; }
  }
  return { deliveredResults, chargedEvents, withheldForBudget: results.length - deliveredResults, budgetExhausted };
}
