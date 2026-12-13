import test from 'node:test';
import assert from 'node:assert/strict';
import { buildSearchUrl, normalizeInput, normalizeWork, selectWorks } from './openalex.js';

test('buildSearchUrl encodes query, filters, date bounds and polite mailto', () => {
  const input = normalizeInput({
    query: 'large language model',
    filter: 'type:article',
    sort: 'cited_by_count:desc',
    perPage: 20,
    maxItems: 20,
    fromDate: '2024-01-01',
    toDate: '2024-12-31',
    minCitedByCount: 10,
    mailto: 'research@example.com',
  });
  const url = new URL(buildSearchUrl(input));
  assert.equal(url.searchParams.get('search'), 'large language model');
  assert.equal(url.searchParams.get('sort'), 'cited_by_count:desc');
  assert.equal(url.searchParams.get('per-page'), '20');
  assert.equal(url.searchParams.get('mailto'), 'research@example.com');
  assert.equal(url.searchParams.get('filter'), 'type:article,from_publication_date:2024-01-01,to_publication_date:2024-12-31,cited_by_count:>9');
});

test('normalizeWork maps authors, locations, open access and topics', () => {
  const record = normalizeWork({
    id: 'https://openalex.org/W1',
    doi: 'https://doi.org/10.1234/example',
    title: 'Example paper',
    publication_date: '2024-02-03',
    cited_by_count: 7,
    authorships: [{ author: { display_name: 'Ada Lovelace' } }, { author: { display_name: 'Grace Hopper' } }],
    primary_location: { landing_page_url: 'https://example.org/paper', pdf_url: 'https://example.org/paper.pdf', source: { display_name: 'Example Journal', issn_l: '1234-5678' } },
    open_access: { is_oa: true, oa_url: 'https://example.org/oa', any_repository_has_fulltext: true },
    topics: [{ display_name: 'Information retrieval', score: 0.91 }],
  });
  assert.equal(record?.title, 'Example paper');
  assert.deepEqual(record?.authors, ['Ada Lovelace', 'Grace Hopper']);
  assert.equal(record?.openAccess?.isOa, true);
  assert.equal(record?.topics[0].displayName, 'Information retrieval');
});

test('selectWorks deduplicates and supports incremental delivery', () => {
  const input = normalizeInput({ query: 'ai', maxItems: 3, emitOnlyNew: true });
  const works = [
    { id: 'https://openalex.org/W1', title: 'One' },
    { id: 'https://openalex.org/W1', title: 'One duplicate' },
    { id: 'https://openalex.org/W2', title: 'Two' },
  ];
  const records = selectWorks(works, input, new Set(['https://openalex.org/W2']));
  assert.deepEqual(records.map((record) => record.id), ['https://openalex.org/W1']);
});

test('normalizeInput rejects invalid page and date values', () => {
  assert.throws(() => normalizeInput({ perPage: 201 }), /perPage/);
  assert.throws(() => normalizeInput({ fromDate: 'not-a-date' }), /fromDate/);
});
