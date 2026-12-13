# Reuse survey

## Selected components

- **Apify TypeScript Actor template / `apify` Node SDK 3.x**: reused from the existing p03 Actor. It provides lifecycle, input, dataset, key-value state, structured logging, and pay-per-event charging.
- **OpenAlex REST API (`api.openalex.org/works`)**: selected as a mature public scholarly metadata API. It supports search, filters, citation counts, topics, open-access metadata, pagination, and an optional polite-pool email. No API key is required for this Actor.
- **Node.js built-in `fetch`, `URLSearchParams`, and `node:test`**: sufficient for HTTP, URL construction, normalization, and deterministic tests.

## Rejected alternatives

- **GitHub public API** was investigated for the earlier opportunity monitor, but commercial redistribution and rate-limit terms were not sufficiently clear for this Store product.
- **Google Scholar scraping** was rejected because it is brittle, rate-limited, and would require browser/proxy infrastructure.
- **Crossref-only search** was rejected because its citation and topic coverage is weaker for the requested monitor; OpenAlex already exposes the needed normalized fields.
- HTML scraping, browser automation, proxy rotation, and login based sources were rejected because the selected API is structured and public.
- A new HTTP wrapper or MCP adapter was rejected; this Actor is a thin Apify integration around the existing API.

## Terms, limits, and privacy

OpenAlex documents its metadata as reusable under its data terms, with CC0 metadata where stated by OpenAlex. This Actor only returns API metadata and links; it does not download full text or collect contact information. OpenAlex asks clients to use a polite-pool email and rate limits apply; `mailto` is optional and is never persisted by the Actor.

