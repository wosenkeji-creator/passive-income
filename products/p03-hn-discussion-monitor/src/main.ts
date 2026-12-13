import { Actor, log } from 'apify';
import { deliverAndCharge, RESULT_EVENT } from './billing.js';
import { fetchHits, normalizeInput, selectHits } from './hn.js';

const SEEN_KEY = 'seen-object-ids';
const MAX_SEEN_IDS = 10000;

await Actor.main(async () => {
  const input = normalizeInput(await Actor.getInput() as Record<string, unknown> | null);
  const stored = await Actor.getValue<string[]>(SEEN_KEY);
  const seen = new Set(Array.isArray(stored) ? stored.map(String) : []);
  const response = await fetchHits(input);
  const allIds = (response.hits ?? []).map((hit) => hit.objectID).filter((id): id is string => Boolean(id));
  const results = selectHits(response.hits ?? [], input, seen);
  const billing = await deliverAndCharge(
    results,
    { charge: (options) => Actor.charge(options) },
    { push: (record) => Actor.pushData(record) },
  );
  for (const id of allIds) seen.add(id);
  await Actor.setValue(SEEN_KEY, Array.from(seen).slice(-MAX_SEEN_IDS));
  await Actor.setValue('run-summary', {
    query: input.query,
    searchMode: input.searchMode,
    apiEndpoint: input.searchMode === 'date' ? 'search_by_date' : 'search',
    fetchedHits: response.hits?.length ?? 0,
    deliveredHits: billing.deliveredResults,
    billing,
    emitOnlyNew: input.emitOnlyNew,
  });
  log.info(`Completed: ${billing.deliveredResults} Hacker News hits delivered, ${response.hits?.length ?? 0} fetched; charged ${billing.chargedEvents} ${RESULT_EVENT} event(s).`);
});
