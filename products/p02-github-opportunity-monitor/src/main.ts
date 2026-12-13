import { Actor, log } from 'apify';
import { applyIncrementalFilter, dedupeSignals, normalizeInput, repositoryMatches, signalMatches, toSignal, updateSeenUrls, type GitHubIssue, type Input, type RepositoryContext, type Signal } from './core.js';

const API = 'https://api.github.com';
const headersFor = (token?: string): Record<string, string> => ({
  Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', ...(token ? { Authorization: `Bearer ${token}` } : {}),
});

async function githubGet<T>(path: string, token?: string): Promise<T> {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const response = await fetch(`${API}${path}`, { headers: headersFor(token) });
    if (response.ok) return await response.json() as T;
    if (response.status === 403 || response.status === 429) {
      const retryAfter = Number(response.headers.get('retry-after') ?? '0');
      if (attempt < 2) { await new Promise((resolve) => setTimeout(resolve, Math.max(1000, retryAfter * 1000))); continue; }
    }
    const detail = (await response.text()).slice(0, 300);
    throw new Error(`GitHub API ${response.status} for ${path}: ${detail}`);
  }
  throw new Error(`GitHub API request failed: ${path}`);
}

async function fetchRepo(name: string, token?: string): Promise<RepositoryContext> {
  const repo = await githubGet<{ full_name: string; id: number; stargazers_count: number; language: string | null }>(`/repos/${encodeURIComponent(name).replace('%2F', '/')}`, token);
  return { fullName: repo.full_name, id: repo.id, stars: repo.stargazers_count, language: repo.language };
}

async function collectOrgRepos(org: string, input: Input): Promise<RepositoryContext[]> {
  const repos = await githubGet<Array<{ full_name: string; id: number; stargazers_count: number; language: string | null }>>(`/orgs/${encodeURIComponent(org)}/repos?type=all&per_page=100`, input.githubToken);
  return repos.map((repo) => ({ fullName: repo.full_name, id: repo.id, stars: repo.stargazers_count, language: repo.language })).filter((repo) => repositoryMatches(repo, input));
}

async function collectRepoIssues(repo: RepositoryContext, state: 'open' | 'closed' | 'all', input: Input): Promise<GitHubIssue[]> {
  const since = input.updatedSince ?? input.since;
  const params = new URLSearchParams({ state, per_page: '100', sort: 'updated', direction: 'desc' });
  if (since) params.set('since', since.toISOString());
  if (input.labels.length) params.set('labels', input.labels.join(','));
  return githubGet<GitHubIssue[]>(`/repos/${repo.fullName}/issues?${params.toString()}`, input.githubToken);
}

async function searchIssues(input: Input): Promise<GitHubIssue[]> {
  const parts = [input.query ?? '', ...input.keywords.map((keyword) => `"${keyword}"`)].filter(Boolean);
  if (!parts.length) return [];
  if (!input.includePullRequests) parts.push('type:issue');
  if (input.updatedSince) parts.push(`updated:>=${input.updatedSince.toISOString().slice(0, 10)}`);
  const params = new URLSearchParams({ q: parts.join(' '), per_page: String(Math.min(input.maxItems, 100)), sort: 'updated', order: 'desc' });
  const result = await githubGet<{ items: GitHubIssue[] }>(`/search/issues?${params.toString()}`, input.githubToken);
  return result.items;
}

async function loadSeen(): Promise<Set<string>> {
  const value = await Actor.getValue<string[]>('seen-signals');
  return new Set(Array.isArray(value) ? value : []);
}

async function chargeAndPush(signals: Signal[]): Promise<{ delivered: number; charged: number; withheld: number }> {
  let delivered = 0; let charged = 0;
  for (const signal of signals) {
    const result = await Actor.charge({ eventName: 'signal-event' });
    if (result.chargedCount === 0 && result.eventChargeLimitReached) break;
    await Actor.pushData(signal); delivered += 1; charged += result.chargedCount;
    if (result.eventChargeLimitReached) break;
  }
  return { delivered, charged, withheld: signals.length - delivered };
}

export async function run(input: Input): Promise<{ signals: Signal[]; billing: { delivered: number; charged: number; withheld: number } }> {
  const repos = new Map<string, RepositoryContext>();
  for (const name of input.repositories) {
    try { const repo = await fetchRepo(name, input.githubToken); if (repositoryMatches(repo, input)) repos.set(repo.fullName, repo); }
    catch (error) { log.warning(`Skipping repository ${name}: ${error instanceof Error ? error.message : String(error)}`); }
  }
  for (const org of input.orgs) {
    try { for (const repo of await collectOrgRepos(org, input)) repos.set(repo.fullName, repo); }
    catch (error) { log.warning(`Skipping organization ${org}: ${error instanceof Error ? error.message : String(error)}`); }
  }
  const candidates: Array<{ issue: GitHubIssue; repo?: RepositoryContext; source: 'repository' | 'organization' | 'search' }> = [];
  for (const repo of repos.values()) {
    for (const state of input.states) {
      for (const issue of await collectRepoIssues(repo, state, input)) candidates.push({ issue, repo, source: input.orgs.length ? 'organization' : 'repository' });
    }
  }
  if (input.query || input.keywords.length) for (const issue of await searchIssues(input)) candidates.push({ issue, source: 'search' });
  const signals = dedupeSignals(candidates.map(({ issue, repo, source }) => toSignal(issue, repo, source, input.keywords)).filter((signal) => signalMatches(signal, input))).slice(0, input.maxItems);
  const seen = await loadSeen();
  const output = applyIncrementalFilter(signals, seen, input.emitOnlyNew);
  await Actor.setValue('seen-signals', updateSeenUrls(seen, output));
  return { signals: output, billing: await chargeAndPush(output) };
}

await Actor.main(async () => {
  const input = normalizeInput(await Actor.getInput());
  const result = await run(input);
  await Actor.setValue('run-summary', { ...result.billing, matchedSignals: result.signals.length, checkedAt: new Date().toISOString() });
  log.info(`Completed: ${result.billing.delivered} GitHub signals delivered.`);
});
