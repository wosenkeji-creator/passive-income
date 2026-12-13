export type SignalType = 'issue' | 'pull_request';
export type SignalSource = 'repository' | 'organization' | 'search';

export interface Input {
  repositories: string[];
  orgs: string[];
  query?: string;
  keywords: string[];
  labels: string[];
  states: Array<'open' | 'closed' | 'all'>;
  includePullRequests: boolean;
  minStars: number;
  languages: string[];
  since?: Date;
  updatedSince?: Date;
  maxItems: number;
  githubToken?: string;
  emitOnlyNew: boolean;
}

export interface RepositoryContext {
  fullName: string;
  id?: number;
  stars: number;
  language: string | null;
}

export interface GitHubIssue {
  id: number;
  number: number;
  title: string;
  body: string | null;
  html_url: string;
  state: string;
  user?: { login?: string } | null;
  labels?: Array<{ name?: string }>;
  created_at: string;
  updated_at: string;
  closed_at: string | null;
  comments?: number;
  pull_request?: { url?: string };
  repository_url?: string;
  repository?: { full_name?: string; id?: number; stargazers_count?: number; language?: string | null };
}

export interface Signal {
  signalId: string;
  signalType: SignalType;
  title: string;
  bodyExcerpt: string;
  url: string;
  repository: string;
  repositoryId: number;
  repositoryStars: number;
  repositoryLanguage: string | null;
  authorLogin: string | null;
  state: string;
  labels: string[];
  createdAt: string;
  updatedAt: string;
  closedAt: string | null;
  comments: number;
  matchedKeywords: string[];
  source: SignalSource;
}

const asStringArray = (value: unknown): string[] => Array.isArray(value)
  ? value.filter((item): item is string => typeof item === 'string').map((item) => item.trim()).filter(Boolean)
  : [];

const asDate = (value: unknown): Date | undefined => {
  if (typeof value !== 'string' || !value.trim()) return undefined;
  const date = new Date(value);
  if (Number.isNaN(date.valueOf())) throw new Error(`Invalid ISO date: ${value}`);
  return date;
};

export function normalizeInput(raw: unknown): Input {
  const value = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const states = asStringArray(value.states).filter((state): state is 'open' | 'closed' | 'all' => state === 'open' || state === 'closed' || state === 'all');
  return {
    repositories: asStringArray(value.repositories).map((repo) => repo.replace(/^https?:\/\/github\.com\//i, '').replace(/\.git$/, '')),
    orgs: asStringArray(value.orgs).map((org) => org.replace(/^@/, '')),
    query: typeof value.query === 'string' && value.query.trim() ? value.query.trim() : undefined,
    keywords: asStringArray(value.keywords), labels: asStringArray(value.labels),
    states: states.length ? states : ['open'],
    includePullRequests: value.includePullRequests === true,
    minStars: typeof value.minStars === 'number' && Number.isFinite(value.minStars) ? Math.max(0, Math.floor(value.minStars)) : 0,
    languages: asStringArray(value.languages), since: asDate(value.since), updatedSince: asDate(value.updatedSince),
    maxItems: typeof value.maxItems === 'number' && Number.isFinite(value.maxItems) ? Math.min(1000, Math.max(1, Math.floor(value.maxItems))) : 100,
    githubToken: typeof value.githubToken === 'string' && value.githubToken.trim() ? value.githubToken.trim() : undefined,
    emitOnlyNew: value.emitOnlyNew === true,
  };
}

export function repositoryMatches(repo: RepositoryContext, input: Input): boolean {
  if (repo.stars < input.minStars) return false;
  if (input.languages.length && !input.languages.some((language) => language.toLowerCase() === (repo.language ?? '').toLowerCase())) return false;
  return true;
}

export function toSignal(issue: GitHubIssue, repo: RepositoryContext | undefined, source: SignalSource, keywords: string[] = []): Signal {
  const repository = repo?.fullName ?? issue.repository?.full_name ?? issue.repository_url?.split('/').slice(-2).join('/') ?? 'unknown/unknown';
  const stars = repo?.stars ?? issue.repository?.stargazers_count ?? 0;
  const language = repo?.language ?? issue.repository?.language ?? null;
  const body = issue.body ?? '';
  const searchable = `${issue.title}\n${body}\n${(issue.labels ?? []).map((label) => label.name ?? '').join(' ')}\n${repository}`.toLowerCase();
  const matchedKeywords = keywords.filter((keyword) => searchable.includes(keyword.toLowerCase()));
  return {
    signalId: String(issue.id), signalType: issue.pull_request ? 'pull_request' : 'issue', title: issue.title,
    bodyExcerpt: body.replace(/\s+/g, ' ').trim().slice(0, 500), url: issue.html_url, repository,
    repositoryId: repo?.id ?? issue.repository?.id ?? 0, repositoryStars: stars, repositoryLanguage: language,
    authorLogin: issue.user?.login ?? null, state: issue.state, labels: (issue.labels ?? []).map((label) => label.name ?? '').filter(Boolean),
    createdAt: issue.created_at, updatedAt: issue.updated_at, closedAt: issue.closed_at ?? null, comments: issue.comments ?? 0,
    matchedKeywords, source,
  };
}

export function signalMatches(signal: Signal, input: Input): boolean {
  if (!input.includePullRequests && signal.signalType === 'pull_request') return false;
  if (input.labels.length && !input.labels.some((wanted) => signal.labels.some((actual) => actual.toLowerCase() === wanted.toLowerCase()))) return false;
  if (input.since && new Date(signal.createdAt) < input.since) return false;
  if (input.updatedSince && new Date(signal.updatedAt) < input.updatedSince) return false;
  if (input.keywords.length && signal.matchedKeywords.length === 0) return false;
  return true;
}

export function dedupeSignals(signals: Signal[]): Signal[] {
  const seen = new Set<string>();
  return signals.filter((signal) => {
    const key = signal.url || signal.signalId;
    if (seen.has(key)) return false;
    seen.add(key); return true;
  });
}

export function applyIncrementalFilter(signals: Signal[], seenUrls: Set<string>, emitOnlyNew: boolean): Signal[] {
  return emitOnlyNew ? signals.filter((signal) => !seenUrls.has(signal.url)) : signals;
}

export function updateSeenUrls(seenUrls: Set<string>, signals: Signal[], limit = 5000): string[] {
  for (const signal of signals) seenUrls.add(signal.url);
  return [...seenUrls].slice(-limit);
}
