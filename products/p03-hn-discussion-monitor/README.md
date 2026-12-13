# Hacker News Discussion Monitor (Unofficial)

Search and monitor public Hacker News developer discussions through the Hacker News Algolia API. The Actor supports stories, comments, polls, and jobs, with point, author, numeric, and date filters.

## Inputs

- `query`: words or phrases to search (default: `developer tools`).
- `searchMode`: `date` uses `search_by_date`; `relevance` uses `search`.
- `tags`: any of `story`, `comment`, `poll`, `job`.
- `author`, `numericFilters`, `minPoints`, `fromDate`, `toDate`, `maxItems`.
- `emitOnlyNew`: when enabled, records whose Algolia `objectID` appeared in an earlier run are omitted.

Each dataset row is a structured public hit signal with title, URL, author, score, comment count, timestamps, type, and source text when supplied by Algolia. No linked pages or personal contact information are collected.

## Pricing

The configured pay-per-event price is **$0.005 USD per discussion hit delivered**. API requests, duplicate hits, and filtered hits are not charged.

This is an independent, unofficial integration and is not affiliated with or endorsed by Hacker News or Y Combinator.

## Local development

```bash
npm install
npm run build
npm test
```
