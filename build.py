# Builds index.html for My Best Friend's Vet. Run: python3 build.py
import json, html

CDN = "https://d2ol7oe51mr4n9.cloudfront.net/user_3GWGoVq9cQ93A6ZqLG4JkrqcG1f/"
# Real practice photos (from their current site), resized to WebP. Copy into /assets before launch.
P = {
    "dr-wood-boston": ("15c36a97-6a74-457a-9936-74c47143afbd", 960, 1280, "Dr. Bailey Wood smiling while a Boston terrier puppy kisses her cheek"),
    "dr-wood-scrubs": ("cee3d877-2144-4ca9-8eeb-7901b7ee7524", 640, 853, "Dr. Bailey Wood in embroidered scrubs, holding a small white dog"),
    "dr-wood-dachshund": ("e7c04777-55db-4b18-84eb-9b834ed2ed6d", 640, 853, "Dr. Wood in a white coat cradling a dachshund"),
    "kittens": ("5fbaef49-8acd-4b3c-b6f2-63fb077cc939", 481, 640, "Newborn kittens held gently in two hands after a C-section"),
    "bret-puppies": ("f31d3e5d-69a8-4cdd-8479-079ffa74c873", 800, 600, "Bret holding two red puppies"),
    "bret-patient": ("44a6235c-7c27-4e82-a273-9425763003ee", 480, 640, "Bret comforting a dog on a blanket as it wakes up"),
    "surgery": ("d55a2ef8-0042-4ea2-83ce-812a510b89fc", 640, 853, "Dr. Wood in a gown and gloves performing surgery"),
    "surgery-ready": ("5a2295a1-210f-4597-b896-9dd53445fa75", 640, 853, "Dr. Wood in a surgical cap and mask"),
    "frenchie": ("5e397eb4-3413-4eca-861d-a1a2c246e8ea", 900, 1200, "A French bulldog sitting on a knit blanket"),
    "tuxedo-cat": ("53243013-6255-41ab-8cd8-088c4a603734", 480, 640, "A black and white cat beside yellow flowers"),
    "frenchie-lifejacket": ("3ea98658-35f0-470d-8403-501425d2a75b", 900, 1200, "A French bulldog in a shark life jacket on a dock"),
    "pup-lawn": ("8356f795-a524-4b22-bca8-2337c63c9819", 900, 1200, "A white and tan dog smiling on a green lawn"),
    "beagle-nap": ("6442362a-7542-4a59-8120-1ab7f320c9ed", 640, 853, "A spotted hound napping on a couch"),
    "two-dogs-river": ("658fcb1e-feaa-4220-b034-25dbbf197579", 975, 1300, "Two black dogs sitting by a river"),
    "cat-fireplace": ("f0b0acce-9911-4c40-b663-37ae10ff70ac", 900, 1200, "Two cats in front of a lit fireplace"),
    "tabby": ("e07abd5f-1b1d-419f-924f-04fc5bf02c82", 480, 640, "A tabby cat sitting in the garden"),
    "dane-couch": ("b78385b8-43d4-45e4-a9b3-acf32f78d151", 1200, 1091, "A senior Great Dane resting on a pillow"),
    "paw-hand": ("66aae54f-2dc4-47e3-a020-146c8d7695c8", 640, 853, "A dog's paw resting in a person's hand"),
}

def img(k, cls="", sizes="", loading="lazy", extra=""):
    i, w, h, alt = P[k]
    c = f' class="{cls}"' if cls else ""
    s = f' sizes="{sizes}"' if sizes else ""
    return f'<img{c} src="{CDN}{i}.webp" alt="{html.escape(alt)}" width="{w}" height="{h}" loading="{loading}" decoding="async"{s}{extra}>'

# Clinic details: fill these in when confirmed and rebuild. Left as None, the page shows "call for the address".
ADDRESS = ("3140 Johnson Ferry Rd, Suite 100", "Marietta, GA 30062")  # the former Kent Vet Clinic building; confirm with Dr. Wood
HOURS = None          # e.g. [("Mon–Fri", "8 AM – 5 PM"), ("Sat", "By appointment"), ("Sun", "Closed")]

PHONE, TEL, EMAIL = "(404) 561-8360", "+14045618360", "office@mybestfriendsvet.com"
SITE = "https://www.mybestfriendsvet.com"
STORE = "https://mybestfriendsvet.securevetsource.com/index.pml"
IG = "https://www.instagram.com/mybestfriendsvet/"
SMS = "sms:+14045618360?&body=" + "Hi%20Dr.%20Wood%2C%20I%27d%20like%20to%20set%20up%20a%20house%20call.%20My%20address%20is%3A%20"

SERVICES = [
    ("wellness", "Wellness visits", "Exams, vaccines and yearly testing, planned around how your pet actually lives.",
     ["Heartworm, intestinal parasite and bloodwork screening", "Dogs: rabies, distemper/parvo, Bordetella, influenza, leptospirosis, Lyme", "Cats: rabies, FVRCP, feline leukemia", "Heartworm, flea and tick prevention"]),
    ("sick", "Sick visits", "Diagnostics and treatment for most illnesses, with a doctor who already knows your pet's history.",
     ["Exams, lab work and medications", "Skin, ear, stomach and urinary problems", "Ongoing care for chronic conditions", "Referral to a specialist only when it's truly needed"]),
    ("surgery", "Surgery", "Done by Dr. Wood herself.",
     ["Spays and neuters", "Pyometra", "Bladder stone removal", "Foreign body and mass removal"]),
    ("dental", "Dental care", "A full oral health workup, not just a polish.",
     ["Exam and dental X-rays", "Scaling and polishing", "Treatment of problems found"]),
    ("eol", "End of life", "Gentle, unhurried care and honest guidance when it's time to say goodbye.",
     ["Quality-of-life conversations", "Hospice and comfort care", "Peaceful euthanasia"]),
]

FAQ = [
    ("Which pets do you see?", "Dogs and cats."),
    ("Are you still a mobile vet?", "We now see most patients at our clinic in East Cobb. We still have very limited house calls for pets who can't travel. Call us to ask."),
    ("I'm a new client. What do I need?", "Just the request form on this page, with a line about each pet. If you have records from a previous vet, bring them or have them sent to us."),
    ("Can you keep my pet overnight?", "No. We can't offer hospitalization, long-term aftercare or orthopedic surgery. If your pet needs those, we'll point you to the right hospital."),
    ("How do I refill my pet's medication?", "Through our online pharmacy, which ships Dr. Wood's recommendations and your pet's chronic medications to your door."),
    ("What if it's an emergency?", "Go to an emergency hospital right away. The three we trust are listed on this page. Call us on the way and we'll help you decide."),
]

GALLERY = ["frenchie", "tuxedo-cat", "pup-lawn", "frenchie-lifejacket", "beagle-nap", "cat-fireplace", "two-dogs-river", "tabby", "dane-couch"]

ICON = {
    "wellness": '<path d="M12 21s-7-4.4-9.3-9A5.2 5.2 0 0 1 12 6.6 5.2 5.2 0 0 1 21.3 12C19 16.6 12 21 12 21z"/>',
    "sick": '<path d="M9 3h6M10 3v6.5L5.6 17a2.6 2.6 0 0 0 2.2 4h8.4a2.6 2.6 0 0 0 2.2-4L14 9.5V3"/><path d="M7.5 15h9"/>',
    "surgery": '<path d="M3 21l9-9M14.5 3.5l6 6-8.5 8.5-6-6z"/>',
    "dental": '<path d="M7 3c-2.5 0-4 2-4 4.5 0 3 1.5 4 2 7 .4 2.6 1 6.5 2.5 6.5S9.5 17 12 17s3 4 4.5 4 2.1-3.9 2.5-6.5c.5-3 2-4 2-7C21 5 19.5 3 17 3c-2 0-3 1-5 1S9 3 7 3z"/>',
    "eol": '<path d="M12 21c-4.5-3-8-6.6-8-10.5A4.5 4.5 0 0 1 12 8a4.5 4.5 0 0 1 8 2.5C20 14.4 16.5 18 12 21z"/><path d="M12 3v3"/>',
}

def svc(s):
    k, name, line, items = s
    return f'''<article class="svc" id="svc-{k}">
      <svg class="svc-i" viewBox="0 0 24 24" aria-hidden="true">{ICON[k]}</svg>
      <h3>{name}</h3><p>{line}</p>
      <ul>{"".join(f"<li>{html.escape(i)}</li>" for i in items)}</ul>
    </article>'''

schema = {
    "@context": "https://schema.org", "@type": "VeterinaryCare", "name": "My Best Friend's Vet",
    "url": SITE, "telephone": "+1-404-561-8360", "email": EMAIL,
    "image": CDN + P["dr-wood-boston"][0] + ".webp",
    "description": "Full-service veterinary clinic for dogs and cats in East Cobb, GA. Wellness, sick visits, surgery, dental and end-of-life care with Dr. Bailey C. Wood, DVM.",
    "address": {"@type": "PostalAddress", **({"streetAddress": ADDRESS[0]} if ADDRESS else {}), "addressLocality": "Marietta", "addressRegion": "GA", "addressCountry": "US"},
    "employee": {"@type": "Person", "name": "Dr. Bailey C. Wood", "jobTitle": "Veterinarian, DVM"},
    "sameAs": [IG],
}

if ADDRESS:
    maps = "https://maps.google.com/?q=" + html.escape(("My Best Friend's Vet " + ADDRESS[0] + " " + ADDRESS[1]).replace(" ", "+"))
    WHERE_SHORT = f"{ADDRESS[0]}, {ADDRESS[1]}"
    WHERE_BLOCK = f'<p class="addr"><b>{html.escape(ADDRESS[0])}</b><br>{html.escape(ADDRESS[1])}</p><p><a class="btn btn--ghost" href="{maps}" rel="noopener">Get directions</a></p>'
else:
    WHERE_SHORT = "Now seeing patients at our East Cobb clinic"
    WHERE_BLOCK = '<p>We now see patients at our clinic in East Cobb, Marietta. Call <a href="tel:{{TEL}}">{{PHONE}}</a> or <a href="{{SMS}}">text us</a> for the address and directions.</p>'
if HOURS:
    HOURS_BLOCK = '<div class="hours"><p class="hours-h">Hours</p><table><tbody>' + "".join(f"<tr><th scope=\"row\">{html.escape(d)}</th><td>{html.escape(h)}</td></tr>" for d, h in HOURS) + "</tbody></table></div>"
else:
    HOURS_BLOCK = '<div class="hours"><p class="hours-h">Hours</p><p>Call <a href="tel:{{TEL}}">{{PHONE}}</a> for this week\'s hours and the next open appointment.</p></div>'

page = open("template.html").read()
page = page.replace("{{BLDG}}", CDN + "3eb6754f-f23e-4468-ba17-c101692983b7.webp").replace("{{WHERE_BLOCK}}", WHERE_BLOCK).replace("{{WHERE_SHORT}}", WHERE_SHORT).replace("{{HOURS_BLOCK}}", HOURS_BLOCK)
out = (page
    .replace("{{SERVICES}}", "\n".join(svc(s) for s in SERVICES))
    .replace("{{FAQ}}", "\n".join(f'<details><summary>{html.escape(q)}</summary><p>{html.escape(a)}</p></details>' for q, a in FAQ))
    .replace("{{GALLERY}}", "\n".join(f'<li>{img(k, sizes="(min-width: 900px) 300px, 62vw")}</li>' for k in GALLERY))
    .replace("{{SCHEMA}}", json.dumps(schema))
    .replace("{{PHONE}}", PHONE).replace("{{TEL}}", TEL).replace("{{EMAIL}}", EMAIL)
    .replace("{{SMS}}", SMS).replace("{{STORE}}", STORE).replace("{{IG}}", IG).replace("{{CDN}}", CDN))
import re
out = re.sub(r"\{\{IMG:([\w-]+)(?:\|([^|}]*))?(?:\|([^|}]*))?(?:\|([^}]*))?\}\}",
             lambda m: img(m.group(1), m.group(2) or "", m.group(3) or "", m.group(4) or "lazy"), out)
assert "{{" not in out, re.findall(r"\{\{[^}]*\}\}", out)
open("index.html", "w").write(out)
print("index.html", len(out))
