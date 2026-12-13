# Welcome to the Jungle Job Scraper (Unofficial)

Unofficial Apify Actor for collecting structured job postings from public Welcome to the Jungle pages. It is not affiliated with, endorsed by, or operated by Welcome to the Jungle.

The Actor reads the public sitemap and extracts `JobPosting` JSON-LD from public job-detail pages. It never asks for a Welcome to the Jungle login, account cookies, or other user-authenticated session data. Each matching posting is delivered to the default dataset in a machine-readable format for recruiting research, job-market analysis, or data-pipeline use.

## What you get

Each dataset item can include the job title, company, locations, contract type, publication and validity dates, industry, qualifications, source URL, and optionally the full description. The default dataset view highlights title, company, location, employment type, publication date, and URL.

A `run-summary` record is written to the default key-value store. It separates a valid zero-match search from a structural or cost-limit outcome, so you can decide whether to adjust a filter, result limit, or budget before running again.

## Quick start

1. Leave the public sitemap URL unchanged.
2. Start with `maxResults: 100` and `maxPages: 500`.
3. Add any combination of `country`, `city`, `contractType`, `company`, or `updatedSince` to narrow the result set.
4. Set `includeDescription` to `false` when you only need job metadata.

Example input:

```json
{
  "country": "France",
  "city": "Paris",
  "contractType": "FULL_TIME",
  "updatedSince": "2026-09-01",
  "maxResults": 100,
  "maxPages": 500,
  "includeDescription": false
}
```

`updatedSince` accepts an ISO-8601 date. Sitemap entries without a `lastmod` value are retained so that incomplete metadata does not silently remove a potentially relevant posting.

## Pricing

This Actor uses Apify pay-per-event pricing. One `job-result` event is charged for every job posting delivered to the dataset at **$0.003 per result**.

Fetched pages that are filtered out or cannot be parsed are not charged. When your run's cost limit is reached, the Actor stops before delivering additional unpaid results and records the withheld count in `run-summary`.

## Limits and support

Only public pages are processed. Website availability, public sitemap coverage, and page structure are controlled by the source website and may change. For an issue, include the Apify run URL, the input used, and a short description of the unexpected result. Do not include account credentials, cookies, or private candidate data in a report.

