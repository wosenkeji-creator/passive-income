import type { AlgoliaHit, DiscussionHit, HnTag, MonitorInput } from './types.js';

export const DEFAULT_DATE_ENDPOINT = 'https://hn.algolia.com/api/v1/search_by_date';
export const DEFAULT_RELEVANCE_ENDPOINT = 'https://hn.algolia.com/api/v1/search';

export function normalizeInput(raw: Record<string, unknown> | null | undefined): MonitorInput {
  const value = raw ?? {};
  const tags: HnTag[] = Array.isArray(value.tags)
    ? value.tags.filter((tag): tag is HnTag => ['story', 'comment', 'poll', 'job'].includes(String(tag)))
    : ['story', 'comment'];
  const searchMode = value.searchMode === 'relevance' ? 'relevance' : 'date';
  const maxItems = Number.isInteger(value.maxItems) ? Number(value.maxItems) : 100;
  if (maxItems < 1 || maxItems > 1000) throw new Error('maxItems must be between 1 and 1000');
  return {
    query: String(value.query ?? 'developer tools').trim() || 'developer tools',
    searchMode,
    tags,
    author: value.author ? String(value.author).trim() : undefined,
    numericFilters: value.numericFilters ? String(value.numericFilters).trim() : undefined,
    minPoints: value.minPoints === undefined ? undefined : Number(value.minPoints),
    fromDate: value.fromDate ? new Date(String(value.fromDate)).toISOString() : undefined,
    toDate: value.toDate ? new Date(String(value.toDate)).toISOString() : undefined,
    maxItems,
    emitOnlyNew: Boolean(value.emitOnlyNew),
  };
}

function epochSeconds(iso: string, field: string): number {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) throw new Error(`${field} must be a valid ISO-8601 date`);
  return Math.floor(date.getTime() / 1000);
}

export function buildSearchUrl(input: MonitorInput, tagOverride?: string): string {
  const endpoint = input.searchMode === 'relevance' ? DEFAULT_RELEVANCE_ENDPOINT : DEFAULT_DATE_ENDPOINT;
  const params = new URLSearchParams({ query: input.query, hitsPerPage: String(Math.min(input.maxItems, 1000)) });
  const tagFilter = input.author ? `author_${input.author}` : tagOverride;
  if (tagFilter) params.set('tags', tagFilter);
  const filters = input.numericFilters ? [input.numericFilters] : [];
  if (input.minPoints !== undefined) filters.push(`points>=${input.minPoints}`);
  if (input.fromDate) filters.push(`created_at_i>=${epochSeconds(input.fromDate, 'fromDate')}`);
  if (input.toDate) filters.push(`created_at_i<=${epochSeconds(input.toDate, 'toDate')}`);
  if (filters.length) params.set('numericFilters', filters.join(','));
  return `${endpoint}?${params.toString()}`;
}

function stripHtml(value: string): string {
  return value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 10000);
}

export function normalizeHit(hit: AlgoliaHit): DiscussionHit | null {
  if (!hit.objectID) return null;
  const type = hit.type ?? (hit._tags?.find((tag): tag is HnTag => ['story', 'comment', 'poll', 'job'].includes(tag)) ?? 'unknown');
  const title = hit.title ?? hit.story_title ?? null;
  const text = hit.text ?? hit.story_text ?? hit.comment_text ?? null;
  return {
    objectID: String(hit.objectID),
    type,
    title: title ? String(title) : null,
    url: hit.url ?? hit.story_url ?? null,
    author: hit.author ?? null,
    points: typeof hit.points === 'number' ? hit.points : null,
    numComments: typeof hit.num_comments === 'number' ? hit.num_comments : null,
    createdAt: hit.created_at ?? null,
    createdAtUnix: typeof hit.created_at_i === 'number' ? hit.created_at_i : null,
    storyId: typeof hit.story_id === 'number' ? hit.story_id : null,
    parentId: typeof hit.parent_id === 'number' ? hit.parent_id : null,
    tags: Array.isArray(hit._tags) ? hit._tags.map(String) : [],
    text: text ? stripHtml(String(text)) : null,
    source: 'hacker-news-algolia',
  };
}

export interface AlgoliaResponse { hits?: AlgoliaHit[]; nbHits?: number; page?: number; nbPages?: number; }

export async function fetchHits(input: MonitorInput, fetchImpl: typeof fetch = fetch): Promise<AlgoliaResponse> {
  const filters = input.author ? [undefined] : input.tags.length > 1 ? input.tags : [input.tags[0]];
  const responses = await Promise.all(filters.map(async (tag) => {
    const response = await fetchImpl(buildSearchUrl(input, tag), { headers: { accept: 'application/json' } });
    if (!response.ok) throw new Error(`Hacker News Algolia API returned HTTP ${response.status}`);
    const body: unknown = await response.json();
    if (!body || typeof body !== 'object') throw new Error('Hacker News Algolia API returned an invalid response');
    return body as AlgoliaResponse;
  }));
  const ids = new Set<string>();
  const hits = responses.flatMap((result) => result.hits ?? []).filter((hit) => {
    if (!hit.objectID || ids.has(hit.objectID)) return false;
    ids.add(hit.objectID);
    return true;
  });
  return { hits, nbHits: responses.reduce((total, result) => total + (result.nbHits ?? 0), 0) };
}

export function selectHits(rawHits: readonly AlgoliaHit[], input: MonitorInput, seen: ReadonlySet<string>): DiscussionHit[] {
  const output: DiscussionHit[] = [];
  const current = new Set<string>();
  for (const raw of rawHits) {
    const hit = normalizeHit(raw);
    if (!hit || current.has(hit.objectID) || (input.emitOnlyNew && seen.has(hit.objectID))) continue;
    if (input.author && input.tags.length && !input.tags.includes(hit.type as HnTag)) continue;
    current.add(hit.objectID);
    output.push(hit);
    if (output.length >= input.maxItems) break;
  }
  return output;
}
