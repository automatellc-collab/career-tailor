"""AI-search helpers: /llms.txt and IndexNow.

llms.txt is a plain-Markdown map of the site for AI assistants (llmstxt.org format). It is generated
from the same data as the local pages and the sitemap (tools/local_data/), so a new town or service
shows up here with no second list to keep in step. Facts only: the claims the site already makes,
no ratings, awards or "best" claims.

IndexNow tells Bing (which ChatGPT search and Copilot use) and Yandex that pages changed. The key is
public by design: search engines check it by fetching /<key>.txt from the site.
"""
import re
from pathlib import Path
from urllib.parse import urlparse

import build_local as site

ROOT = Path(__file__).resolve().parent.parent
SITE = site.SITE
INDEXNOW_KEY = "9ba1e50bb850634839d0e277db8682a1"
INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow"
MAX_URLS = 10_000  # the protocol's per-request limit

SUMMARY = (
    "R&A Concrete Construction LLC is a residential and commercial concrete contractor based in "
    "Dallas, Georgia (Paulding County). It pours and finishes concrete at customers' properties across "
    "west and north-west metro Atlanta, from Rome and Cartersville to Marietta and Atlanta."
)

DETAILS = (
    "Services: driveways, patios, sidewalks and walkways, slabs, stamped and colored concrete, "
    "hardscape and pavers, retaining walls, sitting walls and fire pits, and concrete and hardscape "
    "around existing pools.",
    "Service-area business: crews work at the job site; there is no showroom.",
    "Spanish spoken (se habla español).",
    "Estimates start with a call, a text with photos, or the estimate form on the home page.",
    "Contact: (470) 392-0670, alanconcrete97@gmail.com.",
)


def _link(title, path, description):
    return f"- [{title}]({SITE}{path}): {description}"


def service_links():
    hub = site.SERVICES_HUB["en"]
    return [_link(hub["title"], site.services_url("en"), hub["description"])] + [
        _link(s["en"]["title"], site.service_url(s["slug"], "en"), s["en"]["description"]) for s in site.SERVICES
    ]


def area_links():
    hub = site.AREAS_HUB["en"]
    return [_link(hub["title"], site.areas_url("en"), hub["description"])] + [
        _link(c["en"]["title"], site.city_url(c["slug"], "en"), c["en"]["description"]) for c in site.CITIES
    ]


def spanish_links():
    return [
        _link("R&A Concrete en español", "/es/", "Página principal en español."),
        _link(site.SERVICES_HUB["es"]["title"], site.services_url("es"), site.SERVICES_HUB["es"]["description"]),
        _link(site.AREAS_HUB["es"]["title"], site.areas_url("es"), site.AREAS_HUB["es"]["description"]),
    ]


def build_llms_txt():
    def section(heading, lines):
        return [f"## {heading}", "", *lines, ""]

    return "\n".join([
        "# R&A Concrete Construction LLC",
        "",
        f"> {SUMMARY}",
        "",
        *[f"- {d}" for d in DETAILS],
        "",
        *section("Services", service_links()),
        *section("Service areas", area_links()),
        *section("Spanish", spanish_links()),
        "## Optional",
        "",
        f"- [Home page]({SITE}/): overview, recent jobs and the estimate form.",
        f"- [Sitemap]({SITE}/sitemap.xml): every page, with English and Spanish alternates.",
        "",
    ])


def sitemap_urls(xml):
    """Page URLs listed in a sitemap.xml."""
    return re.findall(r"<loc>\s*([^<\s]+)\s*</loc>", xml)


def indexnow_body(urls, site_url=SITE):
    """The IndexNow request body; keeps only this site's URLs, once each, in order."""
    host = urlparse(site_url).netloc
    own = [u for u in dict.fromkeys(urls) if urlparse(u).netloc == host]
    if not own:
        raise ValueError(f"No {host} URLs to submit.")
    if len(own) > MAX_URLS:
        raise ValueError(f"IndexNow takes at most {MAX_URLS} URLs per request; got {len(own)}.")
    return {"host": host, "key": INDEXNOW_KEY, "keyLocation": f"{site_url}/{INDEXNOW_KEY}.txt", "urlList": own}


def main():
    (ROOT / "llms.txt").write_text(build_llms_txt())
    (ROOT / f"{INDEXNOW_KEY}.txt").write_text(INDEXNOW_KEY + "\n")
    print("wrote llms.txt and the IndexNow key file")


if __name__ == "__main__":
    main()
