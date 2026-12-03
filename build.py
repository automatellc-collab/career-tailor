# Builds index.html for Pink Me Up Brazilian Nail Salon.
# Facts, prices, hours and reviews come from the salon's Vagaro page (vagaro.com/pinkmeupnails), Dec 3 2026.
# Photos and the salon video come from the salon's current website; hosted on the Higgsfield CDN for now.
import html

CDN = "https://d2ol7oe51mr4n9.cloudfront.net/user_3GWGoVq9cQ93A6ZqLG4JkrqcG1f/"
A = {
    "video": CDN + "56b6f6df-5f81-4549-b53d-1626718dd1b7.mp4",
    "poster": CDN + "c5f0d688-8dc1-41a9-8ff1-8ab0e02a6960.webp",
    "logo": CDN + "4522fc94-3518-4223-87b9-55af6adb2605.png",
    "lounge": CDN + "f54800ae-6a0e-4be2-8533-27eefb9f9b3f.webp",
    "pedi": CDN + "31f6b224-d780-4e18-9daa-cc8c651dbaa4.webp",
    "room": CDN + "341cf669-b6a8-41af-abdf-97980b51545e.webp",
    "tables": CDN + "aa552bc3-1293-48ce-8a66-496dc5887d9d.webp",
    "desk": CDN + "31fa292d-e5ea-4c7a-82c6-f8336209366e.webp",
    "coffee": CDN + "da346ebf-f594-42be-a322-4245cc28f4b9.webp",
}
GALLERY = [  # (id, alt)
    ("0d122698-ae11-4133-a137-5d24528b0b47", "Short almond nails in a sheer pink with a thin white tip"),
    ("6407f76e-feb3-4591-b751-d8e0e2976687", "Long coffin nails with a nude-to-glitter fade and bright orange French tips"),
    ("4c7eafbd-ff89-4c62-8dd9-0c88d76315a3", "Short square nails in a clean milky white"),
    ("d15a28ad-4f22-4436-b2fb-d7b422d179c2", "Long square nails in a glossy rosy nude with gold rings"),
    ("2e10c973-855a-424b-94f9-2717bb7d3cef", "Short nails in pale pink with a delicate white French"),
    ("f8480703-4412-4151-84e5-9071ad7466c3", "Medium almond nails in a classic white French on a denim dress"),
    ("ee70933d-70f3-45e5-a6c2-bbe0861f7efc", "Hands with short nails in a bright coral orange"),
    ("46a0f60a-4995-4ecb-8167-f355871ee52b", "Matching mani and pedi in soft pink with white sandals"),
]

BOOK = "https://www.vagaro.com/pinkmeupnails/book-now"
TEL = "tel:+14705059665"
PHONE = "(470) 505-9665"
IG = "https://www.instagram.com/pinkmeup_nailsalon"
MAPS = "https://www.google.com/maps/search/?api=1&query=Pink+Me+Up+Brazilian+Nail+Salon+2211+Roswell+Rd+Suite+166+Marietta+GA+30062"

# (category, note, [(name, price, time, description, tag)])
MENU = [
    ("Manicures", "Natural nails. Add gel polish to a spa manicure for $15.", [
        ("Signature manicure with cuticle care", "37", "60 min", "Detailed cuticle cleaning and trimming, shaping, buffing and polish.", ""),
        ("Signature gel manicure with cuticle care", "52", "1 hr 15 min", "Full cuticle care and gel color that lasts 2 to 4 weeks.", "Most booked"),
        ("Express manicure", "28", "", "Shape and polish, no cuticle work.", ""),
        ("Express gel manicure", "40", "50 min", "Gel color for when you're short on time. No cuticle work.", ""),
        ("Essential cuticle care", "25", "", "Cuticle work only, no polish.", ""),
        ("Spa Calm & Glow, lavender and paraffin", "70", "", "Lavender soak and a warm paraffin wrap that leaves hands soft.", ""),
        ("Spa Jelly Touch", "70", "", "Hydrating jelly soak with a classic manicure and polish.", ""),
    ]),
    ("Russian e-file", "Natural nails only. Removal and nail art are add-ons.", [
        ("Russian e-file manicure + structured gel", "135", "2 hr 20 min", "E-file cuticle work, nail prep and a structured gel overlay in a solid color.", ""),
        ("Russian e-file manicure + builder gel", "120", "2 hr 20 min", "E-file cuticle work with a builder gel overlay for strength.", ""),
        ("Russian e-file gel manicure", "85", "2 hr", "Gel applied tight to the cuticle for a fresh look that lasts 3+ weeks.", ""),
        ("Russian e-file cuticle care", "55", "1 hr 20 min", "Cuticle work only, no color.", ""),
    ]),
    ("Builder & hard gel", "Strength on your natural nails. No added length.", [
        ("Builder gel overlay", "90", "1 hr 50 min", "Nail prep, cuticle care, builder gel and gel polish.", ""),
        ("Builder gel fill-in", "80", "1 hr 30 min", "Every 2 to 4 weeks: rebalance, cuticle care and gel polish.", ""),
        ("Hard gel overlay", "95", "1 hr 50 min", "A strong, glossy overlay on natural nails.", ""),
        ("Hard gel overlay fill-in", "90", "1 hr 30 min", "Maintenance for an existing hard gel overlay.", ""),
    ]),
    ("Extensions", "New sets.", [
        ("Dual form extensions", "135", "2 hr", "Hard gel built on forms, no plastic tips, so there's no seam to lift.", "Our specialty"),
        ("Fiberglass extensions", "135", "2 hr 30 min", "Light, strong length built with fiberglass mesh.", ""),
        ("Gel-X full set", "85", "2 hr", "Soft-gel tips that last 2 to 4 weeks with no dust or harsh filing.", ""),
        ("Gel-X fill-in", "75", "1 hr 30 min", "", ""),
        ("Fill-in with polish", "100", "2 hr", "", ""),
        ("Fill-in, no polish", "90", "2 hr 30 min", "", ""),
    ]),
    ("Pedicures", "Add gel polish to a spa pedicure for $10.", [
        ("Peppermint Christmas spa pedicure", "78", "", "Sea salt soak, sugar scrub, mud masque, warm candle massage and hot towels.", "December only"),
        ("Signature pedicure", "42", "1 hr", "Nail and cuticle care, exfoliation, foot massage and a hot towel.", ""),
        ("Signature gel pedicure", "55", "1 hr 15 min", "Full nail care, foot filing, exfoliation, hot towel wrap and gel color.", ""),
        ("24K Golden spa pedicure", "95", "", "Gold soak, gold sugar polish, collagen mask, hot stones and a long massage.", "Our most indulgent"),
        ("Collagen Dolce coffee pedicure", "75", "", "Coffee soak, sugar scrub, massage butter and a collagen mask.", ""),
        ("Volcano Spa Eruption pedicure", "75", "", "Deep exfoliation, hydration and hot towels.", ""),
        ("Ultimate Jelly spa pedicure", "75", "", "A hydrating jelly foot bath for very soft feet.", ""),
        ("Citrus Paradise pedicure", "67", "", "Citrus soak and scrub, callus care, massage and a citrus mask.", ""),
        ("Lavender Calm spa pedicure", "67", "", "Lavender soak and scrub, callus care, massage, mask and reflexology.", ""),
    ]),
    ("Mani + pedi", "Natural nails only, no extensions.", [
        ("Signature gel mani & gel pedi", "105", "", "Gel color on hands and feet, with exfoliation and hot towels.", ""),
        ("Signature gel mani & regular pedi", "90", "", "", ""),
        ("Signature classic mani & gel pedi", "90", "", "", ""),
        ("Signature classic mani-pedi", "70", "", "Soak, exfoliation, massage and hot towels for hands and feet.", ""),
    ]),
    ("Kids", "Under 8.", [
        ("Kid manicure", "15", "", "", ""),
        ("Kid pedicure", "20", "", "", ""),
        ("Kid gel manicure", "25", "", "", ""),
        ("Kid gel pedicure", "28", "", "", ""),
    ]),
]

TEAM = [
    ("Ruth Lopes", "Owner · nail specialist", "Brazilian licensed nail specialist with over five years of experience. Mom of three boys.", "Português · English · Español"),
    ("Vanessa Curty", "Nail technician", "Known for a gentle touch and thorough, careful cuticle work.", "Português · English"),
    ("Kétene Freitas", "Nail technician", "Detailed, precise work, and especially careful gel removal and nail prep.", "Português · English"),
    ("Layla Caetano", "Nail technician", "Clients book her again and again for the finish.", "Português · English"),
]

REVIEWS = [
    ("My cuticles have no dead skin anywhere, and the polish covers the nails all the way to the cuticle.", "Cathy S."),
    ("The salon is impeccably clean. Such a relaxed atmosphere, which reflects the Brazilian warmth of the owner.", "Debora B."),
    ("It's been 16 days and the growth is seamless and in beautiful condition.", "Aridny R., on her builder gel set with Ruth"),
    ("My daughter had the best experience. She felt like a princess from start to finish.", "Lizette C."),
]

HOURS = [("Monday", "10 am – 7 pm"), ("Tuesday", "10 am – 7 pm"), ("Wednesday", "Closed"), ("Thursday", "10 am – 7 pm"),
         ("Friday", "10 am – 7 pm"), ("Saturday", "10 am – 6 pm"), ("Sunday", "Closed")]

e = html.escape


def slug(s):
    return "".join(c.lower() if c.isalnum() else "-" for c in s).strip("-").replace("--", "-")


tabs = "".join(
    f'<button type="button" role="tab" class="tab" id="t-{slug(c)}" aria-controls="p-{slug(c)}" aria-selected="{"true" if i == 0 else "false"}">{e(c)}</button>'
    for i, (c, _, _) in enumerate(MENU))
panels = ""
for i, (c, note, items) in enumerate(MENU):
    rows = ""
    for name, price, time, desc, tag in items:
        rows += f"""
          <li class="svc">
            <div class="svc-top"><h3>{e(name)}{f' <span class="tag">{e(tag)}</span>' if tag else ''}</h3><span class="dots" aria-hidden="true"></span><span class="price">${price}</span></div>
            {f'<p class="svc-d">{e(desc)}</p>' if desc else ''}{f'<p class="svc-t">{e(time)}</p>' if time else ''}
          </li>"""
    panels += f"""
        <div class="panel" role="tabpanel" id="p-{slug(c)}" aria-labelledby="t-{slug(c)}"{'' if i == 0 else ' data-hidden'}>
          <h3 class="panel-h">{e(c)}</h3>
          <p class="panel-note">{e(note)}</p>
          <ul class="svcs">{rows}
          </ul>
        </div>"""

gallery = "".join(
    f'<li class="g g{i}"><img src="{CDN}{gid}.webp" width="600" height="800" alt="{e(alt)}" loading="lazy"></li>'
    for i, (gid, alt) in enumerate(GALLERY))

team = "".join(f"""
        <li class="person">
          <span class="mono" aria-hidden="true">{e(n[0])}</span>
          <h3>{e(n)}</h3><p class="role">{e(r)}</p><p>{e(b)}</p><p class="langs">{e(l)}</p>
        </li>""" for n, r, b, l in TEAM)

reviews = "".join(f"""
        <figure class="rev"><blockquote>“{e(q)}”</blockquote><figcaption>{e(w)}</figcaption></figure>""" for q, w in REVIEWS)

hours = "".join(f'<div{" class=closed" if h == "Closed" else ""}><dt>{d}</dt><dd>{h}</dd></div>' for d, h in HOURS)

DRIPS = [(4, 22, 70), (11, 14, 40), (19, 26, 90), (27, 12, 30), (34, 18, 85), (46, 30, 110), (55, 14, 55),
         (63, 22, 95), (71, 12, 35), (79, 26, 95), (88, 16, 60), (95, 20, 80)]  # (left %, width px, max length px)
drips = "".join(f'<span class="drip" style="left:{l}%;--w:{w}px;--len:{ln}px"></span>' for l, w, ln in DRIPS)

page = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Pink Me Up Brazilian Nail Salon · Marietta, GA · Book on Vagaro</title>
<meta name="description" content="Brazilian nail salon in East Cobb, Marietta. Russian e-file manicures, builder gel, dual form and Gel-X extensions, and spa pedicures. 5.0 from 87 reviews. Walk-ins welcome.">
<meta name="theme-color" content="#FFF7F9">
<meta property="og:title" content="Pink Me Up Brazilian Nail Salon">
<meta property="og:description" content="Brazilian nail care in East Cobb. Book on Vagaro or call (470) 505-9665.">
<meta property="og:image" content="{A['lounge']}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400&family=Figtree:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="preload" as="image" href="{A['poster']}">
<script type="application/ld+json">{{"@context":"https://schema.org","@type":"NailSalon","name":"Pink Me Up Brazilian Nail Salon","telephone":"+14705059665","email":"pinkmeupbrnails@gmail.com","url":"https://www.pinkmeupbraziliannailsalon.com","image":"{A['lounge']}","address":{{"@type":"PostalAddress","streetAddress":"2211 Roswell Road, Suite 166","addressLocality":"Marietta","addressRegion":"GA","postalCode":"30062","addressCountry":"US"}},"aggregateRating":{{"@type":"AggregateRating","ratingValue":"5.0","reviewCount":"87"}},"openingHoursSpecification":[{{"@type":"OpeningHoursSpecification","dayOfWeek":["Monday","Tuesday","Thursday","Friday"],"opens":"10:00","closes":"19:00"}},{{"@type":"OpeningHoursSpecification","dayOfWeek":"Saturday","opens":"10:00","closes":"18:00"}}],"sameAs":["{IG}"]}}</script>
<script>document.documentElement.classList.add("js");</script>
<style>
:root {{
  --paper: #FFF7F9; --blush: #F8BCD8; --blush-2: #FBDDEA; --berry: #4A1830; --berry-2: #7A3A58; --gold: #B08A4F; --line: #F0D3DF;
  --display: "Fraunces", Georgia, serif; --body: "Figtree", system-ui, sans-serif;
  --max: 1220px; --g: 20px; --ease: cubic-bezier(.2,.7,.2,1);
}}
* {{ box-sizing: border-box; }}
html {{ scroll-behavior: smooth; scroll-padding-top: 92px; -webkit-text-size-adjust: 100%; }}
body {{ margin: 0; background: var(--paper); color: var(--berry); font: 400 17px/1.6 var(--body); -webkit-font-smoothing: antialiased; }}
h1, h2, h3, p, ul, ol, dl, dd, figure, blockquote {{ margin: 0; padding: 0; }}
ul, ol {{ list-style: none; }}
img, video {{ display: block; max-width: 100%; }}
a {{ color: inherit; }}
:focus-visible {{ outline: 2px solid var(--gold); outline-offset: 3px; }}
.wrap {{ max-width: var(--max); margin: 0 auto; padding: 0 var(--g); }}
.skip {{ position: absolute; left: -999px; }} .skip:focus {{ left: 10px; top: 10px; z-index: 99; background: var(--berry); color: #fff; padding: 10px 14px; }}
h2 {{ font: 300 clamp(2.1rem, 5vw, 3.6rem)/1.05 var(--display); letter-spacing: -.015em; text-wrap: balance; }}
.kicker {{ font: 500 14px/1.4 var(--body); color: var(--gold); }}
.lead {{ max-width: 34rem; color: var(--berry-2); font-size: 18px; }}
.btn {{ display: inline-flex; align-items: center; justify-content: center; min-height: 52px; padding: 0 26px; border-radius: 999px; font: 600 15px var(--body); text-decoration: none; transition: transform .2s var(--ease), background .2s; }}
.btn:active {{ transform: scale(.97); }}
.btn-solid {{ background: var(--berry); color: #fff; }} .btn-solid:hover {{ background: #5e2340; }}
.btn-line {{ box-shadow: inset 0 0 0 1.5px var(--berry); color: var(--berry); }} .btn-line:hover {{ background: #fff; }}

/* Liquid Glass menu */
.top {{ position: sticky; top: 10px; z-index: 40; width: calc(100% - 20px); max-width: calc(var(--max) + 20px); margin: 10px auto 0; display: flex; align-items: center; gap: 14px;
  min-height: 62px; padding: 8px 8px 8px 20px; border-radius: 999px; border: 1px solid rgba(255,255,255,.85);
  background: linear-gradient(135deg, rgba(255,255,255,.82), rgba(255,247,249,.66) 55%, rgba(251,221,234,.74));
  -webkit-backdrop-filter: blur(18px) saturate(170%); backdrop-filter: blur(18px) saturate(170%);
  box-shadow: inset 0 1px 0 #fff, 0 14px 34px -22px rgba(74,24,48,.5); }}
.logo {{ display: block; width: 132px; height: 44px; margin-right: auto; background: url({A['logo']}) left center / contain no-repeat; }}
.nav {{ display: none; gap: 30px; font: 500 15px var(--body); }}
.nav a {{ text-decoration: none; color: var(--berry-2); position: relative; }}
.nav a:hover {{ color: var(--berry); }}
.top .btn {{ min-height: 46px; padding: 0 20px; }}
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {{ .top, .dock {{ background: rgba(255,247,249,.97); }} }}

/* hero: the salon's own arches frame its video */
.hero {{ position: relative; padding: 18px 0 92px; }}
.hero-in {{ display: grid; gap: 22px; }}
.arch {{ position: relative; justify-self: center; width: min(100%, 520px); aspect-ratio: 520 / 600; }}
@media (max-width: 999px) {{ .arch {{ aspect-ratio: auto; height: min(46vh, 400px); height: min(46svh, 400px); width: min(100% - 24px, 440px); }} }}
.arch-win {{ position: absolute; inset: 0; overflow: hidden; border-radius: 999px 999px 18px 18px; background: var(--blush-2); }}
.arch-win video, .arch-win img {{ width: 100%; height: 100%; object-fit: cover; }}
.arch::before {{ content: ""; position: absolute; inset: -12px -12px 8px; border: 1px solid var(--gold); border-bottom: 0; border-radius: 999px 999px 0 0; }}
.badge {{ position: absolute; left: -6px; bottom: 26px; padding: 12px 16px; border-radius: 18px; background: rgba(255,255,255,.9); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); box-shadow: 0 16px 30px -18px rgba(74,24,48,.5); font: 500 14px/1.35 var(--body); }}
.badge b {{ display: block; font: 400 24px/1 var(--display); color: var(--berry); }}
.hero h1 {{ margin-top: 12px; font: 300 clamp(2.6rem, 7.6vw, 5.1rem)/1.02 var(--display); letter-spacing: -.02em; text-wrap: balance; }}
.hero .lead {{ margin-top: 14px; }}
.ctas {{ display: flex; flex-wrap: wrap; gap: 10px; margin-top: 22px; }}
.facts {{ display: flex; flex-wrap: wrap; gap: 6px 18px; margin-top: 18px; font: 500 14px var(--body); color: var(--berry-2); }}
.facts span::before {{ content: ""; display: inline-block; width: 6px; height: 6px; margin: 0 8px 2px 0; border-radius: 50%; background: var(--blush); }}

/* Pour Scroll: pink polish drips from the hero's edge as you scroll */
.pour {{ position: absolute; left: 0; right: 0; bottom: 0; height: 26px; background: var(--blush); }}
.drip {{ position: absolute; top: 18px; width: var(--w); height: calc(var(--len) * var(--p, 0) + 10px); margin-left: calc(var(--w) / -2); background: var(--blush); border-radius: 0 0 999px 999px; }}
.drip::after {{ content: ""; position: absolute; left: 50%; bottom: -6px; width: calc(var(--w) * 1.25); aspect-ratio: 1; transform: translateX(-50%); border-radius: 50%; background: inherit; }}
.drip::before {{ content: ""; position: absolute; left: 22%; top: 4px; width: 22%; height: 60%; border-radius: 999px; background: rgba(255,255,255,.45); }}

section {{ position: relative; }}
.sec {{ padding: 40px 0; }}
.sec-head {{ display: grid; gap: 10px; margin-bottom: 26px; }}

/* why */
.why {{ padding-top: 96px; }}
.why-in {{ display: grid; gap: 28px; }}
.points {{ display: grid; gap: 16px; }}
.points li {{ padding-top: 14px; border-top: 1px solid var(--line); }}
.points h3 {{ font: 400 1.35rem/1.25 var(--display); }}
.points p {{ margin-top: 6px; color: var(--berry-2); }}
.why-photo {{ border-radius: 999px 999px 20px 20px; overflow: hidden; aspect-ratio: 4/5; width: min(100%, 340px); justify-self: center; }}
.why-photo img {{ width: 100%; height: 100%; object-fit: cover; }}

/* services menu */
.menu {{ background: #fff; border-radius: 32px; padding: 40px 0 44px; }}
.season {{ display: grid; gap: 4px; margin-bottom: 20px; padding: 18px 22px; border-radius: 20px; background: var(--blush-2); }}
.season b {{ font: 400 1.25rem/1.3 var(--display); }}
.season span {{ color: var(--berry-2); font-size: 15px; }}
.tabs {{ display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; margin: 0 calc(var(--g) * -1) 8px; padding: 2px var(--g) 12px; scroll-snap-type: x proximity; }}
.tabs::-webkit-scrollbar {{ display: none; }}
.tab {{ flex: none; scroll-snap-align: start; min-height: 44px; padding: 0 18px; border: 1px solid var(--line); border-radius: 999px; background: #fff; color: var(--berry-2); font: 500 15px var(--body); cursor: pointer; }}
.tab[aria-selected="true"] {{ background: var(--berry); border-color: var(--berry); color: #fff; }}
.js .panel[data-hidden] {{ display: none; }}
.panel-h {{ font: 400 1.6rem/1.2 var(--display); margin-top: 18px; }}
.js .panel-h {{ position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }}
.panel-note {{ margin: 10px 0 8px; color: var(--berry-2); font-size: 15px; }}
.svc {{ padding: 14px 0; border-bottom: 1px solid var(--line); }}
.svc-top {{ display: flex; align-items: baseline; gap: 10px; }}
.svc h3 {{ font: 500 17px/1.35 var(--body); }}
.dots {{ flex: 1; min-width: 14px; border-bottom: 1.5px dotted #e2b8ca; transform: translateY(-4px); }}
.price {{ font: 400 22px/1 var(--display); }}
.svc-d {{ margin-top: 4px; max-width: 46rem; color: var(--berry-2); font-size: 15px; }}
.svc-t {{ margin-top: 2px; color: var(--gold); font: 500 13px var(--body); }}
.tag {{ display: inline-block; margin-left: 6px; padding: 2px 9px; border-radius: 999px; background: var(--blush-2); color: var(--berry); font: 600 11.5px/1.6 var(--body); vertical-align: 2px; white-space: nowrap; }}
.menu-foot {{ display: flex; flex-wrap: wrap; align-items: center; gap: 12px 22px; margin-top: 24px; color: var(--berry-2); font-size: 15px; }}

/* gallery */
.gallery {{ columns: 2; column-gap: 12px; }}
.g {{ break-inside: avoid; margin-bottom: 12px; overflow: hidden; border-radius: 18px; background: var(--blush-2); }}
.g img {{ width: 100%; height: auto; aspect-ratio: 3/4; object-fit: cover; }}
.g0, .g5 {{ border-radius: 999px 999px 18px 18px; }}

/* reviews */
.reviews {{ background: var(--berry); color: #fff; border-radius: 32px; margin: 0 10px; }}
.reviews .kicker {{ color: var(--blush); }}
.revs {{ display: grid; gap: 22px; margin-top: 26px; }}
.rev blockquote {{ font: 300 1.45rem/1.35 var(--display); }}
.rev figcaption {{ margin-top: 12px; color: var(--blush); font: 500 14px var(--body); }}
.reviews .btn-line {{ color: #fff; box-shadow: inset 0 0 0 1.5px rgba(255,255,255,.7); margin-top: 28px; }}
.reviews .btn-line:hover {{ background: rgba(255,255,255,.1); }}

/* team */
.people {{ display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }}
.person {{ padding: 16px; border-radius: 22px; background: #fff; }}
.person h3 {{ font-size: 1.2rem !important; }}
.mono {{ display: grid; place-items: center; width: 44px; height: 54px; border-radius: 999px 999px 10px 10px; background: var(--blush-2); font: 400 28px var(--display); margin-bottom: 10px; }}
.person h3 {{ font: 400 1.4rem/1.2 var(--display); }}
.role {{ color: var(--gold); font: 500 14px var(--body); margin: 2px 0 8px; }}
.person p {{ color: var(--berry-2); font-size: 15.5px; }}
.person .langs {{ margin-top: 10px; color: var(--berry); font-size: 14px; }}
.team-note {{ margin-top: 14px; color: var(--berry-2); font-size: 15px; }}

/* Arch walk: step through the salon's arches as you scroll (near the end, so it never blocks the menu) */
.walk {{ height: 190vh; }}
.walk-stage {{ position: sticky; top: 0; height: 100vh; height: 100svh; overflow: hidden; display: grid; place-items: center; background: var(--paper); }}
.walk-arch {{ position: relative; width: min(78vw, 440px); max-height: 68svh; aspect-ratio: 440 / 560; border-radius: 999px 999px 0 0; overflow: hidden; background: var(--blush-2); }}
.walk-arch::after {{ content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 1px rgba(176,138,79,.5); pointer-events: none; }}
.walk-stage::before {{ content: ""; position: absolute; width: calc(min(78vw, 440px) + 26px); max-height: calc(68svh + 13px); aspect-ratio: 466 / 573; border: 1px solid var(--gold); border-bottom: 0; border-radius: 999px 999px 0 0; transform: translateY(-6px); }}
.room {{ position: absolute; inset: -8% 0; width: 100%; height: 116%; object-fit: cover; transform: translateY(var(--y, 0)); clip-path: inset(var(--c, 0) 0 0 0); will-change: transform, clip-path; }}
.walk-copy {{ position: absolute; z-index: 5; left: 0; right: 0; bottom: max(9vh, 116px); height: 0; text-align: center; pointer-events: none; }}
.walk-copy p {{ position: absolute; left: 50%; bottom: 0; width: max-content; padding: 10px 28px 14px; border-radius: 999px; background: rgba(255,247,249,.8); -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); box-shadow: 0 14px 30px -18px rgba(74,24,48,.5);
  font: 300 clamp(2rem, 6.4vw, 3.8rem)/1.05 var(--display); color: var(--berry); opacity: 0; transition: opacity .5s, transform .5s var(--ease); transform: translate(-50%, 12px); }}
.walk-copy p.on {{ opacity: 1; transform: translate(-50%, 0); }}
@media (min-width: 1000px) {{ .walk-copy {{ bottom: 9vh; }} }}

/* visit */
.visit-in {{ display: grid; gap: 26px; }}
.hours {{ display: grid; gap: 0; max-width: 420px; }}
.hours div {{ display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid var(--line); }}
.hours dt {{ font-weight: 500; }} .hours .closed dd {{ color: var(--berry-2); }}
.info {{ display: grid; gap: 10px; align-content: start; }}
.info h3 {{ font: 400 1.3rem var(--display); }}
.info p {{ color: var(--berry-2); }}
.info a {{ color: var(--berry); text-underline-offset: 4px; }}
.policy {{ font-size: 14px; color: var(--berry-2); max-width: 36rem; }}
.foot {{ padding: 28px 0 100px; text-align: center; color: var(--berry-2); font-size: 14px; }}
.foot .logo {{ margin: 0 auto 14px; width: 150px; height: 40px; background-position: center; }}

/* phone dock (glass) */
.dock {{ position: fixed; z-index: 40; left: 10px; right: 10px; bottom: calc(10px + env(safe-area-inset-bottom)); display: grid; grid-template-columns: 1fr 1.4fr; gap: 8px; padding: 7px; border-radius: 999px; border: 1px solid rgba(255,255,255,.85);
  background: linear-gradient(135deg, rgba(255,255,255,.8), rgba(251,221,234,.72)); -webkit-backdrop-filter: blur(18px) saturate(170%); backdrop-filter: blur(18px) saturate(170%); box-shadow: 0 14px 30px -14px rgba(74,24,48,.55); }}
.dock .btn {{ min-height: 48px; padding: 0 12px; }}

.reveal {{ opacity: 1; }}
.js .reveal {{ opacity: 0; transform: translateY(18px); transition: opacity .9s var(--ease), transform .9s var(--ease); }}
.js .reveal.in {{ opacity: 1; transform: none; }}

@media (min-width: 720px) {{
  .gallery {{ columns: 3; column-gap: 16px; }} .g {{ margin-bottom: 16px; }}
  .people {{ grid-template-columns: 1fr 1fr; }}
  .revs {{ grid-template-columns: 1fr 1fr; gap: 44px; }}
}}
@media (min-width: 1000px) {{
  :root {{ --g: 40px; }}
  .nav {{ display: flex; }}
  .logo {{ width: 150px; }}
  .hero {{ padding: 28px 0 120px; }}
  .sec {{ padding: 60px 0; }}
  .why {{ padding-top: 118px; }}
  .sec-head {{ margin-bottom: 34px; }}
  .menu {{ padding: 56px 0 60px; }}
  .reviews {{ margin: 0 20px; }}
  .hero-in {{ grid-template-columns: 1.05fr .95fr; align-items: center; gap: 70px; }}
  .hero-copy {{ order: -1; }}
  .why-in {{ grid-template-columns: 1.1fr .9fr; gap: 80px; align-items: center; }}
  .why-photo {{ justify-self: end; }}
  .sec-head {{ grid-template-columns: 1fr 1fr; align-items: end; }}
  .menu-in {{ display: grid; grid-template-columns: 250px 1fr; gap: 50px; }}
  .tabs {{ flex-direction: column; overflow: visible; margin: 0; padding: 0; position: sticky; top: 100px; align-self: start; }}
  .tab {{ text-align: left; }}
  .gallery {{ columns: 4; }}
  .people {{ grid-template-columns: repeat(4, 1fr); }}
  .visit-in {{ grid-template-columns: 1fr 1fr 1fr; }}
  .dock {{ display: none; }}
  .foot {{ padding-bottom: 50px; }}
}}
@media (prefers-reduced-motion: reduce) {{
  html {{ scroll-behavior: auto; }}
  .js .reveal {{ opacity: 1; transform: none; transition: none; }}
  .walk {{ height: auto; }} .walk-stage {{ position: relative; height: auto; padding: 60px 0; }}
  .room + .room, .walk-copy {{ display: none; }} .walk-stage::before {{ display: none; }}
}}
</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top" id="top">
  <a class="logo" href="#top" aria-label="Pink Me Up Brazilian Nail Salon, home"></a>
  <nav class="nav" aria-label="Sections"><a href="#services">Services</a><a href="#work">Our work</a><a href="#team">Team</a><a href="#visit">Visit</a></nav>
  <a class="btn btn-solid" href="{BOOK}" rel="noopener">Book now</a>
</header>

<main id="main">
  <section class="hero" aria-labelledby="h1">
    <div class="wrap hero-in">
      <div class="arch">
        <div class="arch-win"><video src="{A['video']}" poster="{A['poster']}" autoplay muted loop playsinline preload="metadata" aria-label="Inside the salon: white pedicure chairs and manicure tables"></video></div>
        <p class="badge"><b>5.0 ★</b>87 reviews on Vagaro</p>
      </div>
      <div class="hero-copy">
        <p class="kicker">Brazilian nail salon · East Cobb, Marietta</p>
        <h1 id="h1">Brazilian nail care, right down to the cuticle.</h1>
        <p class="lead">Owner Ruth Lopes and her team of Brazilian nail techs do Russian e-file manicures, builder gel, dual form extensions and spa pedicures. Coffee is on us.</p>
        <div class="ctas"><a class="btn btn-solid" href="{BOOK}" rel="noopener">Book on Vagaro</a><a class="btn btn-line" href="{TEL}">Call {PHONE}</a></div>
        <p class="facts"><span>Walk-ins welcome</span><span>Free parking</span><span>English · Español · Português</span></p>
      </div>
    </div>
    <div class="pour" aria-hidden="true">{drips}</div>
  </section>

  <section class="sec why" aria-labelledby="why-h">
    <div class="wrap why-in">
      <div>
        <p class="kicker">What makes it Brazilian</p>
        <h2 id="why-h" style="margin-top:8px">The detail is in the cuticle.</h2>
        <ul class="points" style="margin-top:22px">
          <li class="reveal"><h3>Cuticle work done by hand, thoroughly</h3><p>Every signature service starts with careful cuticle cleaning, so polish sits right up to the edge with nothing to lift.</p></li>
          <li class="reveal"><h3>Gentle on your natural nails</h3><p>Dual form and builder gel add strength and length with no plastic tips, and gel comes off with careful prep instead of heavy filing.</p></li>
          <li class="reveal"><h3>A calm, beautiful room</h3><p>Arches, soft pink walls, and a coffee bar with hot chocolate, cappuccino and cold drinks while you sit.</p></li>
        </ul>
      </div>
      <figure class="why-photo reveal"><img src="{A['lounge']}" width="750" height="1000" alt="The salon's lounge: two white armchairs under pink arches with the words 'be your own kind of beautiful'" loading="lazy"></figure>
    </div>
  </section>

  <section class="sec" id="services" aria-labelledby="svc-h">
    <div class="wrap">
      <div class="menu">
        <div class="wrap" style="padding:0 clamp(0px,3vw,40px)">
          <div class="sec-head"><div><p class="kicker">Services &amp; prices</p><h2 id="svc-h" style="margin-top:10px">The menu</h2></div><p class="lead">Prices are from our Vagaro booking page. Pick a service there and choose your tech.</p></div>
          <p class="season"><b>This month: the Peppermint Christmas spa pedicure, $78</b><span>Sea salt soak, sugar scrub, mud masque and a warm candle massage. Only in December.</span></p>
          <div class="menu-in">
            <div class="tabs" role="tablist" aria-label="Service categories">{tabs}</div>
            <div>{panels}
            </div>
          </div>
          <div class="menu-foot"><a class="btn btn-solid" href="{BOOK}" rel="noopener">Book a service</a><span>Deposits apply toward your total. Please give 24 hours' notice to cancel.</span></div>
        </div>
      </div>
    </div>
  </section>

  <section class="sec" id="work" aria-labelledby="work-h">
    <div class="wrap">
      <div class="sec-head"><div><p class="kicker">Our work</p><h2 id="work-h" style="margin-top:10px">Done here, on real clients.</h2></div><p class="lead">More every week on Instagram at <a href="{IG}" rel="noopener">@pinkmeup_nailsalon</a>.</p></div>
      <ul class="gallery">{gallery}</ul>
    </div>
  </section>

  <section class="sec reviews" aria-labelledby="rev-h">
    <div class="wrap">
      <p class="kicker">5.0 from 87 reviews on Vagaro</p>
      <h2 id="rev-h" style="margin-top:10px">In our clients' words</h2>
      <div class="revs">{reviews}
      </div>
      <a class="btn btn-line" href="https://www.vagaro.com/pinkmeupnails" rel="noopener">Read all reviews</a>
    </div>
  </section>

  <section class="sec" id="team" aria-labelledby="team-h">
    <div class="wrap">
      <div class="sec-head"><div><p class="kicker">The team</p><h2 id="team-h" style="margin-top:10px">Brazilian hands, every one.</h2></div><p class="lead">You can choose your nail tech when you book.</p></div>
      <ul class="people">{team}
      </ul>
      <p class="team-note">Sophia Delmondes and Maria Silva also take appointments.</p>
    </div>
  </section>

  <section class="walk" aria-label="A walk through the salon">
    <div class="walk-stage">
      <div class="walk-arch">
        <img class="room" src="{A['desk']}" width="750" height="1000" alt="The front desk with the Pink Me Up sign" loading="lazy">
        <img class="room" src="{A['pedi']}" width="750" height="1000" alt="A row of white pedicure chairs" loading="lazy">
        <img class="room" src="{A['lounge']}" width="750" height="1000" alt="The lounge under the pink arches" loading="lazy">
      </div>
      <div class="walk-copy" aria-hidden="true"><p data-step="0">Come in.</p><p data-step="1">Sit back.</p><p data-step="2">Leave polished.</p></div>
    </div>
  </section>

  <section class="sec" id="visit" aria-labelledby="visit-h">
    <div class="wrap">
      <div class="sec-head"><div><p class="kicker">Visit</p><h2 id="visit-h" style="margin-top:10px">Find us on Roswell Road.</h2></div></div>
      <div class="visit-in">
        <div class="info">
          <h3>Address</h3>
          <p>2211 Roswell Road, Suite 166<br>Marietta, GA 30062</p>
          <p><a href="{MAPS}" rel="noopener">Get directions</a> · Free parking</p>
        </div>
        <div><h3 style="font:400 1.3rem var(--display);margin-bottom:8px">Hours</h3><dl class="hours">{hours}</dl></div>
        <div class="info">
          <h3>Contact</h3>
          <p><a href="{TEL}">{PHONE}</a><br><a href="mailto:pinkmeupbrnails@gmail.com">pinkmeupbrnails@gmail.com</a><br><a href="{IG}" rel="noopener">@pinkmeup_nailsalon</a></p>
          <p>Walk-ins welcome, kids too. Visa, Mastercard, Discover, Amex, debit and cash.</p>
          <p class="policy">Please cancel or reschedule at least 24 hours ahead. Changes with less notice have a 25% fee based on the service booked.</p>
        </div>
      </div>
    </div>
  </section>
</main>

<footer class="foot"><span class="logo" aria-hidden="true"></span>Pink Me Up Brazilian Nail Salon · 2211 Roswell Road, Suite 166, Marietta, GA 30062</footer>
<nav class="dock" aria-label="Quick contact"><a class="btn btn-line" href="{TEL}">Call</a><a class="btn btn-solid" href="{BOOK}" rel="noopener">Book now</a></nav>

<script>
(() => {{
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Services tabs (all panels show without JS)
  const tabs = [...document.querySelectorAll(".tab")];
  const select = (t, focus) => {{
    tabs.forEach(x => {{ const on = x === t; x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute("aria-controls")).toggleAttribute("data-hidden", !on); }});
    if (focus) t.focus();
    t.scrollIntoView({{ block: "nearest", inline: "nearest" }});
  }};
  tabs.forEach((t, i) => {{
    t.tabIndex = i ? -1 : 0;
    t.addEventListener("click", () => select(t));
    t.addEventListener("keydown", ev => {{
      const d = {{ ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }}[ev.key];
      if (d) {{ ev.preventDefault(); select(tabs[(i + d + tabs.length) % tabs.length], true); }}
    }});
  }});

  // Reveal on scroll
  const io = new IntersectionObserver(es => es.forEach(en => {{ if (en.isIntersecting) {{ en.target.classList.add("in"); io.unobserve(en.target); }} }}), {{ rootMargin: "0px 0px -8% 0px" }});
  document.querySelectorAll(".reveal").forEach(el => reduce ? el.classList.add("in") : io.observe(el));

  const hero = document.querySelector(".hero"), pour = document.querySelector(".pour");
  const walk = document.querySelector(".walk"), rooms = [...document.querySelectorAll(".room")], lines = [...document.querySelectorAll(".walk-copy p")];
  const clamp = v => Math.max(0, Math.min(1, v));
  let queued = false;
  const frame = () => {{
    queued = false;
    // Pour Scroll: drips lengthen as the hero scrolls away
    const hb = hero.getBoundingClientRect();
    pour.style.setProperty("--p", clamp(1 - (hb.bottom - innerHeight * 0.35) / (innerHeight * 0.9)).toFixed(3));
    // Arch walk: each next room slides up inside the same arch like a curtain; photos never scale, so they stay sharp
    if (!reduce) {{
      const wb = walk.getBoundingClientRect(), p = clamp(-wb.top / (wb.height - innerHeight));
      const seg = 1 / 3;
      rooms.forEach((img, k) => {{
        const enter = k === 0 ? 1 : clamp((p - (k - 0.5) * seg) / (seg * 0.8));
        const e = 1 - Math.pow(1 - enter, 3);
        img.style.setProperty("--c", ((1 - e) * 100).toFixed(2) + "%");
        img.style.setProperty("--y", ((1 - e) * 6 - p * 4).toFixed(2) + "%");
      }});
      const step = p < seg * 0.85 ? 0 : p < seg * 1.85 ? 1 : 2;
      lines.forEach((l, i) => l.classList.toggle("on", wb.top < innerHeight * .2 && wb.bottom > innerHeight * .8 && i === step));
    }}
  }};
  addEventListener("scroll", () => {{ if (!queued) {{ queued = true; requestAnimationFrame(frame); }} }}, {{ passive: true }});
  addEventListener("resize", frame);
  frame();
}})();
</script>
</body>
</html>
"""

open("index.html", "w").write(page)
print("ok", len(page))
