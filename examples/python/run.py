"""
google-serp-structural — Python example.

    pip install apify-client
    export APIFY_TOKEN=...        # https://console.apify.com/account/integrations
    python run.py

Docs: https://apify.com/bovi/google-serp-structural
"""
import os
from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run_input = {   'queries': ['best running shoes 2026'],
    'countryCode': 'us',
    'languageCode': 'en',
    'resultsPerPage': 10,
    'maxPages': 1,
    'resultTypes': [   'organic',
                       'ads',
                       'people_also_ask',
                       'knowledge_panel',
                       'related_searches'],
    'device': 'desktop',
    'renderJs': True,
    'proxyConfiguration': {'useApifyProxy': True, 'apifyProxyGroups': ['GOOGLE_SERP']}}

run = client.actor("bovi/google-serp-structural").call(run_input=run_input)

for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(item)
