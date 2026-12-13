import test from 'node:test';
import assert from 'node:assert/strict';
import { applyIncrementalFilter, dedupeSignals, normalizeInput, signalMatches, toSignal } from './core.js';

test('normalizes public API input and dates', () => {
  const input = normalizeInput({ repositories: ['https://github.com/acme/tools.git'], states: ['closed'], maxItems: 4, since: '2026-01-01T00:00:00Z' });
  assert.deepEqual(input.repositories, ['acme/tools']);
  assert.equal(input.states[0], 'closed');
  assert.equal(input.since?.toISOString(), '2026-01-01T00:00:00.000Z');
});

test('maps issues, filters keywords and excludes pull requests by default', () => {
  const issue = { id: 1, number: 2, title: 'Good first issue', body: 'Help wanted', html_url: 'https://github.com/acme/tools/issues/2', state: 'open', user: { login: 'dev' }, labels: [{ name: 'help wanted' }], created_at: '2026-01-01T00:00:00Z', updated_at: '2026-01-02T00:00:00Z', closed_at: null, comments: 3 };
  const signal = toSignal(issue, { fullName: 'acme/tools', id: 9, stars: 50, language: 'TypeScript' }, 'repository', ['help']);
  assert.equal(signal.signalType, 'issue');
  assert.deepEqual(signal.matchedKeywords, ['help']);
  assert.equal(signalMatches(signal, normalizeInput({ keywords: ['help'] })), true);
  assert.equal(applyIncrementalFilter([signal], new Set([signal.url]), true).length, 0);
});

test('dedupes repeated URLs', () => {
  const signal = { signalId: '1', signalType: 'issue' as const, title: 'x', bodyExcerpt: '', url: 'u', repository: 'a/b', repositoryId: 1, repositoryStars: 0, repositoryLanguage: null, authorLogin: null, state: 'open', labels: [], createdAt: '', updatedAt: '', closedAt: null, comments: 0, matchedKeywords: [], source: 'search' as const };
  assert.equal(dedupeSignals([signal, signal]).length, 1);
});
