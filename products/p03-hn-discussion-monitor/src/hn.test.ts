import assert from 'node:assert/strict';
import test from 'node:test';
import { buildSearchUrl, fetchHits, normalizeHit, normalizeInput, selectHits } from './hn.js';

test('builds a date search URL with filters', () => {
  const input = normalizeInput({ query: 'browser automation', tags: ['story'], minPoints: 10, fromDate: '2026-01-01T00:00:00Z', maxItems: 20 });
  const url = new URL(buildSearchUrl(input, 'story'));
  assert.equal(url.pathname, '/api/v1/search_by_date');
  assert.equal(url.searchParams.get('tags'), 'story');
  assert.match(url.searchParams.get('numericFilters') ?? '', /points>=10/);
  assert.match(url.searchParams.get('numericFilters') ?? '', /created_at_i>=/);
});

test('queries selected content types independently and merges duplicate objectIDs', async () => {
  const input = normalizeInput({ query: 'x', tags: ['story', 'comment'], maxItems: 10 });
  const calls: string[] = [];
  const result = await fetchHits(input, async (resource) => {
    const url = new URL(String(resource));
    calls.push(url.searchParams.get('tags') ?? 'all');
    const objectID = url.searchParams.get('tags') === 'story' ? 'shared' : 'comment-only';
    return new Response(JSON.stringify({ hits: [{ objectID }], nbHits: 1 }), { status: 200 });
  });
  assert.deepEqual(calls.sort(), ['comment', 'story']);
  assert.deepEqual(result.hits?.map((hit) => hit.objectID), ['shared', 'comment-only']);
});

test('filters author through Algolia author tags, not an unsupported author parameter', () => {
  const input = normalizeInput({ query: 'rails', author: 'dhh', tags: ['story', 'comment'] });
  const url = new URL(buildSearchUrl(input));
  assert.equal(url.searchParams.get('tags'), 'author_dhh');
  assert.equal(url.searchParams.has('author'), false);
});

test('normalizes a public Algolia hit without adding contact fields', () => {
  const hit = normalizeHit({ objectID: '42', title: 'Launch', author: 'alice', points: 7, num_comments: 3, created_at_i: 1700000000, _tags: ['story'] });
  assert.deepEqual(hit, { objectID: '42', type: 'story', title: 'Launch', url: null, author: 'alice', points: 7, numComments: 3, createdAt: null, createdAtUnix: 1700000000, storyId: null, parentId: null, tags: ['story'], text: null, source: 'hacker-news-algolia' });
});

test('deduplicates objectIDs and suppresses previously seen hits', () => {
  const input = normalizeInput({ query: 'x', emitOnlyNew: true, maxItems: 10 });
  const hits = [{ objectID: '1', title: 'old' }, { objectID: '1', title: 'duplicate' }, { objectID: '2', title: 'new' }];
  const selected = selectHits(hits, input, new Set(['1']));
  assert.deepEqual(selected.map((hit) => hit.objectID), ['2']);
});
