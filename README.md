# My Best Friend's Vet: new website (draft)

Static site for Dr. Bailey C. Wood's mobile practice. `python3 build.py` turns `template.html` into `index.html`.

## Before launch
- **Photos** are the practice's own (from mybestfriendsvet.com), resized to WebP and served from a temporary CDN. Copy them into `assets/` and point `build.py` at them.
- **Logo** (`assets/mark.svg`) was traced from a photo of the business card. Ask for the original logo file and swap it in.
- **Booking form** currently opens the visitor's email app addressed to office@mybestfriendsvet.com. To receive submissions without that step, connect a form service (or the AI receptionist) before launch.
- Remove `noindex` from `template.html` when this replaces the live site.

## Confirm with Dr. Wood
- **Clinic address and hours** (Dec 2026: the practice is moving to a brick-and-mortar clinic). Fill `ADDRESS` and `HOURS` at the top of `build.py` and rebuild; until then the page says to call for the address.
- A photo of the new building (with the My Best Friend's Vet sign) for the Visit section.
- Whether limited house calls continue, and whether the $150 house-call fee still applies to them.
- Does the clinic change what's offered (hospitalization, aftercare)? The site still says those aren't offered.
- Bret's bio: the old About page doesn't label which bio is his. We used the Air Force / kennel tech since 2010 / nurse and practice manager bio. Also whether Thea and Russell should be listed.
- The $150 fee wording ("covers the house call and the first pet's consultation").
- Emergency hospitals (VEG Marietta, BluePearl Sandy Springs, UrgentVet East Cobb) are still her picks.
- Which practice photos she's happy to show (all are from her current site).
