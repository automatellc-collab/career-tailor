# My Best Friend's Vet: new website (draft)

Static site for Dr. Bailey C. Wood's mobile practice. `python3 build.py` turns `template.html` into `index.html`.

## Before launch
- **Photos** are the practice's own (from mybestfriendsvet.com), resized to WebP and served from a temporary CDN. Copy them into `assets/` and point `build.py` at them.
- **Logo** (`assets/mark.svg`) was traced from a photo of the business card. Ask for the original logo file and swap it in.
- **Booking form** currently opens the visitor's email app addressed to office@mybestfriendsvet.com. To receive submissions without that step, connect a form service (or the AI receptionist) before launch.
- Remove `noindex` from `template.html` when this replaces the live site.

## Confirm with Dr. Wood
- **Address** is set to 3140 Johnson Ferry Rd, Suite 100 (the former Kent Vet Clinic building, from the user's photo). Confirm the suite and how the practice wants it written.
- **The building photo** is the real photo with the Kent signs swapped for My Best Friend's Vet by AI; the caption says the signs are shown as they'll look once installed. Replace it with a real photo once the signs are up.
- **Clinic hours** (Dec 2026: the practice is moving to a brick-and-mortar clinic). Fill `ADDRESS` and `HOURS` at the top of `build.py` and rebuild; until then the page says to call for the address.
- A photo of the new building (with the My Best Friend's Vet sign) for the Visit section.
- Whether limited house calls continue, and whether the $150 house-call fee still applies to them.
- Does the clinic change what's offered (hospitalization, aftercare)? The site still says those aren't offered.
- Bret's bio: the old About page doesn't label which bio is his. We used the Air Force / kennel tech since 2010 / nurse and practice manager bio. Also whether Thea and Russell should be listed.
- The $150 fee wording ("covers the house call and the first pet's consultation").
- Emergency hospitals (VEG Marietta, BluePearl Sandy Springs, UrgentVet East Cobb) are still her picks.
- Which practice photos she's happy to show (all are from her current site).
