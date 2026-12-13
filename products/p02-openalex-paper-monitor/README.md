# OpenAlex Paper Search & Citation Monitor (Unofficial)

Search and monitor scholarly works through the public OpenAlex API. The Actor returns normalized metadata, citation counts, authors, open-access links, topics, and primary source information without crawling publisher pages.

## Inputs

- `query`: search terms (default: `machine learning`).
- `filter`: optional OpenAlex filter such as `type:article` or `is_oa:true`.
- `sort`: relevance, publication date, or citation count.
- `perPage` and `maxItems`: API page size and output cap.
- `fromDate`, `toDate`: inclusive publication date bounds.
- `minCitedByCount`: citation threshold.
- `emitOnlyNew`: suppress work IDs seen in earlier runs.
- `mailto`: optional email for OpenAlex's polite pool. It is only sent as a query parameter and is not collected or stored.

Each dataset row is metadata returned by OpenAlex. No publisher pages, PDFs, contact details, or author enrichment are crawled.

## Pricing

The configured pay-per-event price is **$0.005 USD per paper result delivered**. Requests, duplicate works, and filtered works are not charged.

This is an independent, unofficial integration and is not affiliated with OpenAlex or OurResearch.

## Data and license

OpenAlex metadata is made available under the OpenAlex data terms and CC0 for the metadata where stated by OpenAlex. Users remain responsible for complying with the terms applicable to any linked full text.

## Local development

```bash
npm install
npm run build
npm test
```

