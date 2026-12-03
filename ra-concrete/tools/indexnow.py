"""Ping IndexNow (Bing, Yandex) with every page in the live sitemap.

    python3 tools/indexnow.py

Run after a production deploy that adds or changes pages. The key file must be live first.
"""
import json
import sys
import urllib.error
import urllib.request
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ai_search import INDEXNOW_ENDPOINT, INDEXNOW_KEY, SITE, indexnow_body, sitemap_urls  # noqa: E402

HEADERS = {"User-Agent": "ra-concrete-indexnow/1.0"}


def fetch(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=HEADERS), timeout=30) as res:
        return res.read().decode("utf-8")


def main():
    if fetch(f"{SITE}/{INDEXNOW_KEY}.txt").strip() != INDEXNOW_KEY:
        sys.exit("The IndexNow key file isn't live yet. Deploy first, then run this again.")
    body = indexnow_body(sitemap_urls(fetch(f"{SITE}/sitemap.xml")))
    req = urllib.request.Request(
        INDEXNOW_ENDPOINT, data=json.dumps(body).encode("utf-8"), method="POST",
        headers={**HEADERS, "Content-Type": "application/json; charset=utf-8"})
    try:
        with urllib.request.urlopen(req, timeout=30) as res:
            status = res.status
    except urllib.error.HTTPError as err:
        sys.exit(f"IndexNow answered {err.code}: {err.read()[:300]!r}")
    # 200 = accepted, 202 = accepted while the key check is pending.
    if status not in (200, 202):
        sys.exit(f"IndexNow answered {status}")
    print(f"IndexNow: submitted {len(body['urlList'])} URLs (HTTP {status}).")


if __name__ == "__main__":
    try:
        main()
    except urllib.error.URLError as err:
        sys.exit(f"indexnow failed: {err}")
