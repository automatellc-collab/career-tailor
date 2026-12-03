"""SEO checks on the built site. Run after python3 tools/build.py:

    python3 -m unittest discover -s tools/tests -v
"""
import html
import json
import re
import sys
import unittest
from collections import Counter
from pathlib import Path

TOOLS = Path(__file__).resolve().parent.parent
ROOT = TOOLS.parent
sys.path.insert(0, str(TOOLS))
sys.path.insert(0, str(TOOLS / "local_data"))

import ai_search  # noqa: E402
import build_local  # noqa: E402

SITE = build_local.SITE
HYPE = re.compile(r"(#1\b|number one|top-rated|award|best (concrete|contractor|in)|guarantee|garantiz|\b\d(\.\d)?\s*stars?\b)", re.I)


def sitemap_paths():
    xml = (ROOT / "sitemap.xml").read_text()
    return [u[len(SITE):] for u in ai_search.sitemap_urls(xml)]


def page(path):
    return (ROOT / path.strip("/") / "index.html").read_text()


def first(pattern, text):
    m = re.search(pattern, text, re.S)
    return html.unescape(m.group(1)).strip() if m else None


def body_paragraphs(text):
    """Paragraphs written for this page: article copy and FAQ answers, not shared chrome."""
    blocks = re.findall(r'<article class="prose">(.*?)</article>', text, re.S)
    blocks += re.findall(r'<div class="faq-body"><p>(.*?)</p></div>', text, re.S)
    return [html.unescape(p).strip() for b in blocks for p in re.findall(r"<p>(.*?)</p>", b, re.S) or [b]]


class PagesTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.paths = sitemap_paths()
        cls.pages = {p: page(p) for p in cls.paths}

    def test_sitemap_matches_generated_pages(self):
        generated = {"/" + str(f.parent.relative_to(ROOT)) + "/" for f in ROOT.glob("**/index.html")
                     if f.parent != ROOT and "assets" not in f.parts}
        generated |= {"/", "/es/"}
        self.assertEqual(set(self.paths), generated)
        self.assertEqual(len(self.paths), 50)

    def test_titles_descriptions_and_h1s_are_unique(self):
        for tag, pattern in (("title", r"<title>(.*?)</title>"),
                             ("description", r'<meta name="description" content="(.*?)"'),
                             ("h1", r"<h1[^>]*>(.*?)</h1>")):
            values = {p: re.sub(r"<[^>]+>", "", first(pattern, t) or "") for p, t in self.pages.items()}
            dupes = [v for v, n in Counter(values.values()).items() if n > 1 or not v]
            self.assertEqual(dupes, [], f"duplicate or missing {tag}")

    def test_descriptions_fit_in_search_results(self):
        for p, t in self.pages.items():
            desc = first(r'<meta name="description" content="(.*?)"', t)
            self.assertLessEqual(len(desc), 160, p)

    def test_every_page_is_self_canonical_and_indexable(self):
        for p, t in self.pages.items():
            self.assertEqual(first(r'<link rel="canonical" href="(.*?)"', t), SITE + p)
            self.assertNotRegex(t, r'<meta name="robots"[^>]*noindex', p)

    def test_every_page_has_its_language_twin(self):
        for p, t in self.pages.items():
            for lang in ("en", "es"):
                alt = first(rf'<link rel="alternate" hreflang="{lang}" href="(.*?)"', t)
                self.assertIn(alt[len(SITE):], self.paths, f"{p} -> {lang}")

    def test_no_body_paragraph_repeats_across_pages(self):
        """Doorway guard: town and service pages must not share copy with the name swapped."""
        seen = {}
        for p, t in self.pages.items():
            for para in body_paragraphs(t):
                if len(para) < 60:
                    continue
                self.assertNotIn(para, seen, f"{p} repeats a paragraph from {seen.get(para)}")
                seen[para] = p

    def test_local_pages_have_business_and_breadcrumb_schema(self):
        for p, t in self.pages.items():
            if p in ("/", "/es/"):
                continue
            graph = json.loads(first(r'<script type="application/ld\+json">(.*?)</script>', t))["@graph"]
            types = {n["@type"] for n in graph}
            self.assertIn("GeneralContractor", types, p)
            self.assertIn("BreadcrumbList", types, p)
            business = next(n for n in graph if n["@type"] == "GeneralContractor")
            self.assertTrue(business["areaServed"], p)
            self.assertTrue(business["sameAs"], p)

    def test_copy_makes_no_hype_or_rating_claims(self):
        for name in ("cities_east.py", "cities_west.py", "services.py", "hubs.py"):
            text = (TOOLS / "local_data" / name).read_text()
            self.assertIsNone(HYPE.search(text), f"{name}: {HYPE.search(text)}")


class AiSearchTest(unittest.TestCase):
    def test_llms_txt_opens_with_name_and_summary(self):
        lines = ai_search.build_llms_txt().split("\n")
        self.assertEqual(lines[0], "# R&A Concrete Construction LLC")
        self.assertTrue(lines[2].startswith("> R&A Concrete Construction LLC is a residential and commercial"))

    def test_llms_txt_links_every_english_page(self):
        txt = ai_search.build_llms_txt()
        for p in sitemap_paths():
            if not p.startswith("/es/"):
                self.assertIn(f"]({SITE}{p}):", txt, p)
        self.assertIn(f"]({SITE}/sitemap.xml):", txt)

    def test_llms_txt_is_built_and_makes_no_rating_claims(self):
        txt = ai_search.build_llms_txt()
        self.assertEqual((ROOT / "llms.txt").read_text(), txt)
        self.assertIsNone(HYPE.search(txt))
        self.assertNotRegex(txt, r"\b(rated|rating|reviews?)\b")

    def test_indexnow_body_keeps_only_this_sites_urls_once(self):
        body = ai_search.indexnow_body(["https://a.com/", "https://a.com/x", "https://a.com/x", "https://b.com/y"],
                                       "https://a.com")
        self.assertEqual(body, {"host": "a.com", "key": ai_search.INDEXNOW_KEY,
                                "keyLocation": f"https://a.com/{ai_search.INDEXNOW_KEY}.txt",
                                "urlList": ["https://a.com/", "https://a.com/x"]})
        with self.assertRaisesRegex(ValueError, "No a.com URLs"):
            ai_search.indexnow_body(["https://b.com/"], "https://a.com")

    def test_reads_page_urls_from_a_sitemap(self):
        xml = "<urlset><url><loc>https://a.com/</loc></url><url><loc> https://a.com/x </loc></url></urlset>"
        self.assertEqual(ai_search.sitemap_urls(xml), ["https://a.com/", "https://a.com/x"])

    def test_key_file_holds_exactly_the_key(self):
        key = ai_search.INDEXNOW_KEY
        self.assertRegex(key, r"^[0-9a-f]{32}$")
        self.assertEqual((ROOT / f"{key}.txt").read_text().strip(), key)


class HostingTest(unittest.TestCase):
    def test_www_redirects_permanently_to_the_apex(self):
        redirects = json.loads((ROOT / "vercel.json").read_text())["redirects"]
        www = [r for r in redirects if r.get("has", [{}])[0].get("value") == "www.raconcreteatl.com"]
        self.assertEqual(len(www), 1)
        self.assertTrue(www[0]["permanent"])
        self.assertEqual(www[0]["destination"], "https://raconcreteatl.com/:path*")

    def test_robots_allows_crawling_and_points_at_the_sitemap(self):
        robots = (ROOT / "robots.txt").read_text()
        self.assertIn("Allow: /", robots)
        self.assertIn(f"Sitemap: {SITE}/sitemap.xml", robots)
        self.assertNotRegex(robots, r"Disallow: /\s*$|Disallow: /assets")


if __name__ == "__main__":
    unittest.main()
