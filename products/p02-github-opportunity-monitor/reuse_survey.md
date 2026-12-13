# Reuse survey

Date: 2026-09-26

## Candidates

| Candidate | Decision | Reason |
|---|---|---|
| Apify official JavaScript SDK (`apify`) | Reuse | Official Actor lifecycle, input, key-value store, dataset and pay-per-event charging are the platform boundary. Avoid implementing a custom runner. |
| Apify official `ts-start` Actor template | Reuse conventions | Existing p01 in this product family uses the official SDK and TypeScript build layout. This Actor follows that tested family layout and Docker base. No separate Actor framework is added. |
| GitHub REST API, Issues, Repositories and Search endpoints | Reuse directly | Official public API supports repo/organization discovery, issue metadata, labels, updated cursors and search. Public requests work without account credentials for small runs. |
| Octokit | Not selected | Mature and official-adjacent, but it would add a dependency without improving this Actor's small REST surface. Native Node `fetch` is available in the Apify Node 20 image and allows transparent rate-limit handling. |
| Crawlee / browser automation / HTML scraping | Rejected | Unneeded for an official JSON API and would add runtime cost and maintenance. This Actor must not scrape GitHub pages. |
| Existing Store GitHub issue Actors | Not forked | A distinct product must be evaluated against exact input, incremental-deduplication and per-event billing needs. A generic issue scraper is not evidence that it already satisfies these requirements; this implementation uses GitHub's stable API and Apify's native billing boundary. Re-check Store candidates before remote publication. |

## Terms and commercialization caveat

This Actor uses GitHub's official API and returns public issue metadata with filtering and signal shaping. GitHub's API terms and subscription terms may restrict resale or commercial redistribution of API data; charging per delivered result could be construed as resale. Whether this use requires a paid GitHub subscription or other authorization has **not been resolved**. A public endpoint being technically accessible without authentication is not permission to resell its output. Hold Store publication and paid pricing until GitHub's current terms are reviewed and this specific paid-result use is confirmed as permitted (or GitHub provides the required subscription/authorization). Do not treat this product as cleared for monetization yet.

## Gap and scope

The missing product behavior is filtering and shaping public issue/PR records as opportunity signals, deduplicating repeated API results, optionally suppressing previously emitted URLs, and charging only for rows delivered. The Actor composes existing APIs and SDK primitives for that purpose; it does not implement a new crawler, API protocol, or persistent database.

## Verification still required before publication

Local build, unit tests, public API smoke run, schema validation in the Apify platform, and a remote Actor build/run are separate gates. This preparation does not claim remote verification or publication.
