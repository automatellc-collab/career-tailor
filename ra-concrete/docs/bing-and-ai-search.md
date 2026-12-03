# Bing, ChatGPT and AI search: R&A Concrete

ChatGPT search, Copilot and DuckDuckGo use Bing's index, so being in Bing matters for showing up in AI
answers, not only on bing.com. Three pieces cover it.

## 1. Bing Webmaster Tools (one time, about 3 minutes, done by the account owner)

1. Go to <https://www.bing.com/webmasters> and sign in with the same Google account that owns
   R&A's Search Console property.
2. Choose **Import from Google Search Console**, allow it, and pick `raconcreteatl.com`. This copies the
   verified site and its sitemap; no DNS or file changes are needed.
3. Under **Sitemaps**, confirm `https://raconcreteatl.com/sitemap.xml` is listed (add it if not).
4. Optional: in **Bing Places for Business**, import the Google Business Profile so the name, phone
   and service areas match.

## 2. IndexNow (after each production deploy that adds or changes pages)

```bash
cd ra-concrete && python3 tools/indexnow.py
```

It checks that `/<key>.txt` is live, reads the live sitemap and tells Bing (and Yandex) to recrawl every
page. The key in `tools/ai_search.py` is public by design: search engines verify it by fetching the key
file from the site. It is not a password. Don't ping more often than the pages actually change.

## 3. llms.txt

`/llms.txt` is a plain-text map of the site for AI assistants (llmstxt.org format). `python3 tools/build.py`
regenerates it from the same data as the town and service pages and the sitemap, so new pages appear in
it automatically. It lists only facts the site already states: no ratings, review counts, awards or
"best" claims, and nothing the owner hasn't confirmed (years in business, license, hours).

## Checks

```bash
cd ra-concrete && python3 tools/build.py && python3 -m unittest discover -s tools/tests -v
```

The tests cover unique titles, descriptions and H1s, descriptions of 160 characters or fewer, self-canonical
pages, English/Spanish twins, a doorway-page guard (no body paragraph repeated across pages), business
and breadcrumb schema, banned hype words, llms.txt, the IndexNow body and key file, the www → apex
redirect and robots.txt.
