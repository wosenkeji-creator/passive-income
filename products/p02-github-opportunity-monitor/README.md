# GitHub Opportunity & Issue Signal Monitor (Unofficial)

Find public GitHub issues and pull requests that may represent contribution, hiring, partnership, or product opportunities. Uses the official GitHub REST API; it does not scrape GitHub pages or collect email addresses or contact details.

## Input

Choose one or more public repositories, organizations, or a GitHub issue search query. The optional token raises GitHub API limits; anonymous public access works by default. A token is supplied only as an Actor run input and is not written to storage or output.

Useful filters include issue state, labels, keywords, repository stars, primary language, created/updated dates, maximum result count, and whether pull requests are included. Search syntax follows GitHub issue search, for example `good first issue language:TypeScript`.

Set `emitOnlyNew` to suppress issue/PR URLs emitted by previous runs of this Actor. Dataset output is deduplicated within each run in all modes. `updatedSince` is the recommended cursor for subsequent scheduled runs.

## Output and pricing

Each dataset row is one issue or pull-request signal. The proposed event is `signal-event`, charged at **$0.005 per signal actually delivered**. Results are charged immediately before delivery, one at a time. The price is configured on the Apify platform and must match the event name in `.actor/pricing.json`.

The payload contains public issue metadata, repository context, labels, timestamps and matched keywords. It does not include user email, profile bio, or other contact details.

## Limits

GitHub applies REST API rate limits. Anonymous requests have a low shared limit; provide your own token when needed. The Actor makes bounded per-repository requests (up to GitHub's 100-item page) and limits final output to `maxItems`. Very large organizations should be split into smaller runs or narrowed with repository filters. Search results use GitHub's issue search endpoint and its normal result limits.

## Local development

```sh
npm install
npm test
npm run build
```

For a live smoke run, provide an Actor input with at least one public repository or a query. No credentials are required for a small public API request.

## Disclaimer

Unofficial community tool. Not affiliated with, endorsed by, or sponsored by GitHub. Use public data responsibly and follow GitHub's API terms and rate limits.
