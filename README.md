# Scrape Serp — examples

Runnable examples for the **[Google SERP Scraper — AI Mode, Shopping, Local | $2/1K pages](https://apify.com/bovi/google-serp-structural)** on Apify.

Scrape Google Search results (SERP) into clean JSON — organic results, People Also Ask, knowledge panel, related searches. Anchors on stable page structure, not fragile CSS classes, so it keeps working when Google changes its HTML. Every result ships a parse_confidence score.

## What you get per record
`ads` · `ads_count` · `has_ai_overview` · `has_knowledge_panel` · `knowledge_panel` · `organic` · `organic_count` · `paa_count` · `page` · `parse_confidence` · `people_also_ask` · `query` · `related_count` · `related_searches` · `warnings`

## Quickstart
1. Get your Apify token: <https://console.apify.com/account/integrations>
2. Run a language example below. Both call the actor and print the results.

| Example | File |
|---|---|
| Python (`apify-client`) | [`examples/python/run.py`](examples/python/run.py) |
| JavaScript (`apify-client`) | [`examples/javascript/run.js`](examples/javascript/run.js) |
| Sample output (real records) | [`examples/sample_output.json`](examples/sample_output.json) |

## Example input
```json
{
  "queries": [
    "best running shoes 2026"
  ],
  "countryCode": "us",
  "languageCode": "en",
  "resultsPerPage": 10,
  "maxPages": 1,
  "resultTypes": [
    "organic",
    "ads",
    "people_also_ask",
    "knowledge_panel",
    "related_searches"
  ],
  "device": "desktop",
  "renderJs": true,
  "proxyConfiguration": {
    "useApifyProxy": true,
    "apifyProxyGroups": [
      "GOOGLE_SERP"
    ]
  }
}
```

## Links
- **Actor on Apify Store:** <https://apify.com/bovi/google-serp-structural>
- **Apify client docs:** [Python](https://docs.apify.com/api/client/python/) · [JavaScript](https://docs.apify.com/api/client/js/)

---
_MIT-licensed examples. The actor runs on the caller's Apify account (you pay platform compute + per-result)._
