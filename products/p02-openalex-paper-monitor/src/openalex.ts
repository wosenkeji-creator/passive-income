import type { MonitorInput, OpenAlexWork, PaperRecord, SortOption } from './types.js';

export const DEFAULT_ENDPOINT = 'https://api.openalex.org/works';
const SORTS: SortOption[] = ['relevance_score:desc', 'publication_date:desc', 'cited_by_count:desc'];

function isoDate(value: unknown, field: string): string | undefined {
  if (value === undefined || value === null || value === '') return undefined;
  const parsed = new Date(String(value));
  if (Number.isNaN(parsed.getTime())) throw new Error(`${field} must be a valid ISO-8601 date`);
  return parsed.toISOString().slice(0, 10);
}

export function normalizeInput(raw: Record<string, unknown> | null | undefined): MonitorInput {
  const value = raw ?? {};
  const perPage = Number.isInteger(value.perPage) ? Number(value.perPage) : 100;
  const maxItems = Number.isInteger(value.maxItems) ? Number(value.maxItems) : 100;
  if (perPage < 1 || perPage > 200) throw new Error('perPage must be between 1 and 200');
  if (maxItems < 1 || maxItems > 1000) throw new Error('maxItems must be between 1 and 1000');
  const minCitedByCount = value.minCitedByCount === undefined ? undefined : Number(value.minCitedByCount);
  if (minCitedByCount !== undefined && (!Number.isInteger(minCitedByCount) || minCitedByCount < 0)) {
    throw new Error('minCitedByCount must be a non-negative integer');
  }
  const sort = SORTS.includes(value.sort as SortOption) ? value.sort as SortOption : 'relevance_score:desc';
  const mailto = value.mailto ? String(value.mailto).trim() : undefined;
  if (mailto && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mailto)) throw new Error('mailto must be a valid email address');
  return {
    query: String(value.query ?? 'machine learning').trim() || 'machine learning',
    filter: value.filter ? String(value.filter).trim() : undefined,
    sort,
    perPage,
    maxItems,
    fromDate: isoDate(value.fromDate, 'fromDate'),
    toDate: isoDate(value.toDate, 'toDate'),
    minCitedByCount,
    emitOnlyNew: Boolean(value.emitOnlyNew),
    mailto,
  };
}

export function buildSearchUrl(input: MonitorInput, page = 1): string {
  const params = new URLSearchParams({
    search: input.query,
    sort: input.sort,
    'per-page': String(Math.min(input.perPage, input.maxItems)),
    page: String(page),
  });
  const filters = input.filter ? [input.filter] : [];
  if (input.fromDate) filters.push(`from_publication_date:${input.fromDate}`);
  if (input.toDate) filters.push(`to_publication_date:${input.toDate}`);
  // OpenAlex numeric filters expose strict comparisons; subtract one to keep the
  // user-facing minimum inclusive for the integer citation count.
  if (input.minCitedByCount !== undefined && input.minCitedByCount > 0) {
    filters.push(`cited_by_count:>${input.minCitedByCount - 1}`);
  }
  if (filters.length) params.set('filter', filters.join(','));
  if (input.mailto) params.set('mailto', input.mailto);
  return `${DEFAULT_ENDPOINT}?${params.toString()}`;
}

export interface OpenAlexResponse { results?: OpenAlexWork[]; meta?: { count?: number; per_page?: number; page?: number; pages?: number } }

export function normalizeWork(work: OpenAlexWork): PaperRecord | null {
  if (!work.id) return null;
  const authors = (work.authorships ?? [])
    .map((entry) => entry.author?.display_name)
    .filter((name): name is string => Boolean(name))
    .map((name) => String(name));
  const location = work.primary_location;
  const openAccess = work.open_access;
  return {
    id: String(work.id),
    title: work.title ? String(work.title) : null,
    doi: work.doi ? String(work.doi) : null,
    publicationDate: work.publication_date ? String(work.publication_date) : null,
    citedByCount: Number.isFinite(work.cited_by_count) ? Number(work.cited_by_count) : 0,
    authors,
    primaryLocation: location ? {
      landingPageUrl: location.landing_page_url ? String(location.landing_page_url) : null,
      pdfUrl: location.pdf_url ? String(location.pdf_url) : null,
    } : null,
    openAccess: openAccess ? {
      isOa: Boolean(openAccess.is_oa),
      oaUrl: openAccess.oa_url ? String(openAccess.oa_url) : null,
      repositoryHasFulltext: Boolean(openAccess.any_repository_has_fulltext),
    } : null,
    topics: (work.topics ?? [])
      .filter((topic): topic is { display_name?: string | null; score?: number } => Boolean(topic?.display_name))
      .map((topic) => ({ displayName: String(topic.display_name), score: typeof topic.score === 'number' ? topic.score : null })),
    source: location?.source ? {
      displayName: location.source.display_name ? String(location.source.display_name) : null,
      issnL: location.source.issn_l ? String(location.source.issn_l) : null,
    } : null,
  };
}

export async function fetchWorks(input: MonitorInput, fetchImpl: typeof fetch = fetch): Promise<OpenAlexWork[]> {
  const works: OpenAlexWork[] = [];
  const seen = new Set<string>();
  const pages = Math.ceil(input.maxItems / Math.min(input.perPage, input.maxItems));
  for (let page = 1; page <= pages && works.length < input.maxItems; page += 1) {
    const response = await fetchImpl(buildSearchUrl(input, page), { headers: { accept: 'application/json' } });
    if (!response.ok) throw new Error(`OpenAlex API returned HTTP ${response.status}`);
    const body: unknown = await response.json();
    if (!body || typeof body !== 'object' || !Array.isArray((body as OpenAlexResponse).results)) {
      throw new Error('OpenAlex API returned an invalid response');
    }
    for (const work of (body as OpenAlexResponse).results ?? []) {
      if (work.id && !seen.has(work.id)) { seen.add(work.id); works.push(work); }
      if (works.length >= input.maxItems) break;
    }
    if ((body as OpenAlexResponse).results?.length === 0) break;
  }
  return works;
}

export function selectWorks(rawWorks: readonly OpenAlexWork[], input: MonitorInput, seen: ReadonlySet<string>): PaperRecord[] {
  const output: PaperRecord[] = [];
  const current = new Set<string>();
  for (const raw of rawWorks) {
    const work = normalizeWork(raw);
    if (!work || current.has(work.id) || (input.emitOnlyNew && seen.has(work.id))) continue;
    current.add(work.id);
    output.push(work);
    if (output.length >= input.maxItems) break;
  }
  return output;
}
