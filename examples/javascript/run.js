/**
 * google-serp-structural — JavaScript example.
 *
 *   npm install apify-client
 *   export APIFY_TOKEN=...        # https://console.apify.com/account/integrations
 *   node run.js
 *
 * Docs: https://apify.com/bovi/google-serp-structural
 */
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const input = {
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
};

const run = await client.actor('bovi/google-serp-structural').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const item of items) console.log(item);
