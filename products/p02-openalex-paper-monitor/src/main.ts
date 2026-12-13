import { Actor, log } from 'apify';
import { deliverAndCharge, RESULT_EVENT } from './billing.js';
import { fetchWorks, normalizeInput, selectWorks } from './openalex.js';

const SEEN_KEY = 'seen-work-ids';
const MAX_SEEN_IDS = 10000;

await Actor.main(async () => {
  const input = normalizeInput(await Actor.getInput() as Record<string, unknown> | null);
  const stored = await Actor.getValue<string[]>(SEEN_KEY);
  const seen = new Set(Array.isArray(stored) ? stored.map(String) : []);
  const works = await fetchWorks(input);
  const allIds = works.map((work) => work.id).filter((id): id is string => Boolean(id));
  const results = selectWorks(works, input, seen);
  const billing = await deliverAndCharge(
    results,
    { charge: (options) => Actor.charge(options) },
    { push: (record) => Actor.pushData(record) },
  );
  for (const id of allIds) seen.add(id);
  await Actor.setValue(SEEN_KEY, Array.from(seen).slice(-MAX_SEEN_IDS));
  await Actor.setValue('run-summary', {
    query: input.query,
    fetchedWorks: works.length,
    deliveredResults: billing.deliveredResults,
    billing,
    emitOnlyNew: input.emitOnlyNew,
  });
  log.info(`Completed: ${billing.deliveredResults} OpenAlex papers delivered, ${works.length} fetched; charged ${billing.chargedEvents} ${RESULT_EVENT} event(s).`);
});
