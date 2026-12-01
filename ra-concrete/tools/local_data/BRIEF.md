# Content brief: R&A Concrete local landing pages

Shared by the writers of `cities_west.py`, `cities_east.py` and `services.py`.
The generator `tools/build_local.py` turns these data files into static HTML pages
(English plus Spanish). Writers produce data only, no HTML.

## The business (only facts you may state)
- Name: R&A Concrete Construction LLC ("R&A" or "R&A Concrete" in copy).
- Residential and commercial concrete contractor, based in Dallas, GA (Paulding County).
  A service-area business: crews go to job sites; there is no showroom. Never print a street address.
- Services (from the owner's business card): driveways (new, extensions, replacements);
  patios; sidewalks and walkways; slabs (garage, shed, workshop, equipment pads);
  stamped and colored concrete; hardscape and pavers; retaining walls, sitting walls, fire pits;
  pool renovations (the concrete and hardscape around an existing pool; exact scope unconfirmed,
  so say "around an existing pool" and "tell us what you have in mind").
- Towns served (the site's list): Atlanta, Marietta, Kennesaw, Woodstock, Acworth, Powder Springs,
  Douglasville, Hiram, Dallas, Villa Rica, Cartersville, Rockmart, Aragon, Rome.
- Spanish spoken (owner speaks Spanish). Estimates start with a call, text (photos welcome) or the form.
- One real documented job: a slab in Rome, GA, built over two days: forms, gravel base, vapor barrier
  and steel, then the pour and finish. Other real photos: a curved backyard patio (steel in curved forms,
  broom finish, control joints), a large power-troweled slab, a broom-finished patio.
- Google rating 5.0 from 4 reviews. Do not quote reviews or invent any.

## Never state (unknown or unverified)
- Years in business, founding year, number of jobs, crew size, awards, prices or price ranges,
  warranties or guarantees, license or insurance details, "free estimates", response times,
  whether R&A removes old concrete or pulls permits, financing, specific past jobs other than the
  Rome slab, named neighborhoods/subdivisions R&A worked in, customer names.
- Superlatives ("best", "#1", "top-rated", "leading"). No "near me" stuffing.
- Specific permit fees, setbacks, code sections, or claims about what a given city requires.
  You MAY say who the permitting jurisdiction generally is (city vs. unincorporated county)
  and advise asking/checking, and that state routes involve GDOT for driveway connections.
- No phone numbers in the copy (the template adds calls to action).

## Local facts: be accurate
Use only geography/civic facts you are confident are true (county, county seat, major roads,
rivers, lakes, well-known landmarks, terrain, general housing mix). If unsure, leave it out.
General Georgia concrete realities you can use: red clay soils that hold water and move with
moisture; hot, humid summers (pour timing, curing, evaporation); summer thunderstorms; occasional
winter freezes; sloped lots and drainage; tree roots near walks and driveways.

## Not doorway pages
Every city page must read as written for that town: what the town is like (terrain, lots, housing,
roads), which projects fit there and why, how permitting jurisdiction generally works there, and
how it relates to R&A's Dallas base. Do not reuse sentences across cities with only the name swapped.
Vary structure and section headings. 350–500 English words of body copy per city page; 450–650 per service page.

## Voice
Plain, confident, practical, matching the home page (read `ra-concrete/index.html`): short sentences,
concrete craft details (base, joints, finish, weather, cure), no hype. Third person "R&A" or "we" is fine.
Spanish: formal *usted*, neutral Latin American Spanish, trade terms already used on the site:
"entrada de autos", "banquetas y caminos", "losa", "concreto estampado y de color",
"hardscape y adoquines", "muros de contención", "muros para sentarse", "fogatas",
"renovación de albercas", "colado", "cimbra", "allanado". See `ra-concrete/tools/es_strings.py`.
Spanish is a natural rewrite, not a word-for-word translation.

## URL slugs (fixed; use these for cross-links)
Cities (EN `/service-areas/<slug>-ga/`, ES `/es/areas-de-servicio/<slug>-ga/`):
atlanta, marietta, kennesaw, woodstock, acworth, powder-springs, douglasville, hiram, dallas,
villa-rica, cartersville, rockmart, aragon, rome

Services (EN `/services/<slug>/`, ES `/es/servicios/<es_slug>/`):
| slug | es_slug |
|---|---|
| driveways | entradas-de-autos |
| patios | patios |
| sidewalks-walkways | banquetas-y-caminos |
| concrete-slabs | losas-de-concreto |
| stamped-colored-concrete | concreto-estampado-y-de-color |
| hardscape-pavers | hardscape-y-adoquines |
| retaining-walls-fire-pits | muros-de-contencion-y-fogatas |
| pool-renovations | renovacion-de-albercas |

## Data format (Python module; plain Unicode strings, no HTML, no entities)

```python
CITIES = [
    {
        "slug": "marietta",
        "name": "Marietta",
        "county": "Cobb",
        "nearby": ["kennesaw", "powder-springs", "acworth"],   # 3 city slugs, geographically near
        "services": ["driveways", "patios", "stamped-colored-concrete", "retaining-walls-fire-pits"],  # 3-5 best-fit service slugs
        "en": {
            "title": "...",          # <= 60 chars, unique, e.g. "Concrete Contractor in Marietta, GA | R&A Concrete"
            "description": "...",    # 140-160 chars, unique, specific
            "h1": "...",             # unique, contains town + concrete
            "lede": "...",           # 1-2 sentences under the H1
            "sections": [            # 3 sections, town-specific headings
                {"h2": "...", "paras": ["...", "..."]},
            ],
            "service_notes": {       # one sentence per slug in "services": why it fits this town
                "driveways": "...",
            },
            "faqs": [{"q": "...", "a": "..."}],   # 3 town-specific FAQs (one about permits/jurisdiction)
        },
        "es": { same keys as "en", all in Spanish; service_notes keyed by the ENGLISH slug },
    },
]
```

Services file:

```python
SERVICES = [
    {
        "slug": "driveways",
        "es_slug": "entradas-de-autos",
        "photo": "work-broom-patio.jpg",   # one of the real photos below, or None
        "cities": ["dallas", "hiram", ...],  # 6-8 city slugs to link where this service fits
        "related": ["concrete-slabs", "stamped-colored-concrete"],  # 2-3 service slugs
        "en": {
            "name": "Concrete driveways",   # short display name
            "title": "...", "description": "...", "h1": "...", "lede": "...",
            "photo_alt": "...",              # describe the actual photo honestly ("" if photo is None)
            "sections": [{"h2": "...", "paras": ["..."]}],   # 3-4 sections
            "includes": ["...", "..."],      # 4-6 short bullet items: scope types (e.g. "New driveways")
            "faqs": [{"q": "...", "a": "..."}],   # 3 FAQs
        },
        "es": { same keys, Spanish },
    },
]
```

Real photos (in `ra-concrete/assets/img/`, all R&A work): `work-broom-patio.jpg` (broom-finished patio),
`after-patio-finished.jpg` (curved backyard patio, finished), `before-patio-steel.jpg` (steel tied inside
curved forms), `job-slab-trowel.jpg` (large slab finished with a riding power trowel),
`job-rome-finish.jpg` (Rome, GA slab being finished), `build-1-forms.jpg`, `build-2-base.jpg`,
`build-3-steel.jpg`, `build-4-pour.jpg`, `build-5-finish.jpg` (Rome slab sequence). Use `None`
when no photo fits (stamped, pavers, walls, pool: there are no R&A photos of those).
