# Reuse survey

## Selected components

- **Apify TypeScript Actor template / `apify` Node SDK 3.x**: already used by the local WTTJ Actor and provides lifecycle, input, dataset, key-value store, structured logging, and pay-per-event charging. Reused directly.
- **Hacker News Algolia Search API**: the official public search service at `hn.algolia.com/api/v1/search_by_date` and `/search` returns structured stories, comments, polls, and jobs without browser automation or credentials. Reused directly as the data source.
- **Node.js built-in `fetch`, `URLSearchParams`, and `node:test`**: sufficient for HTTP, query construction, and deterministic tests; no scraper or proxy dependency is needed.

## Rejected alternatives

- HTML scraping of news.ycombinator.com was rejected because the structured Algolia API is more stable and avoids page parsing.
- Browser automation, proxy rotation, and login based sources were rejected because they add cost and reliability risk for a public discussion monitor.
- A new HTTP wrapper or MCP adapter was rejected; this Actor is a thin Apify integration around the existing API.

## Scope and privacy

The Actor emits only fields returned by the public Algolia hit and does not enrich authors, discover contact details, or crawl linked pages. Persistent `objectID` state is used only for optional incremental delivery.
