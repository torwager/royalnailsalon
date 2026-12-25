# Royal Nail & Spa (Monument, CO) — site plan and recommendations

Prepared 2026-12-25. Prototype: https://torwager.github.io/royalnailsalon/

Everything below was checked on 2026-12-25 unless marked otherwise. Items the owner must confirm are collected in section 7.

## 1. What we found

| Fact | Value | Source |
|---|---|---|
| Name on sign, logo, Instagram | Royal Nail & Spa | Google photos, Instagram |
| Name on Google | "Royal Nail Spa-Nail Salon Monument Colorado" | Google listing |
| Name on booking page | ROYAL NAILS & SPA | Nail Solution |
| Legal entity | Royal Nail and Spa L.L.C. (Dec 15, 2026) | Bizapedia |
| Previous name | Grand Nail Spa / Grand Nails Spa 2 (rebranded about Dec 14, 2026) | Salon's Facebook post |
| Address | 15932 Jackson Creek Pkwy, Unit C, Monument, CO 80132 | Google, Facebook, booking page |
| Phone | (719) 487-3065 | Google, Facebook, booking page |
| Hours | Mon–Fri 9–6:30, Sat 9–5, Sun 11–5 | Google |
| Google rating | 4.8 from 516 reviews (mostly earned under the old name) | Google |
| Yelp | 2.7 from 14 reviews, still under the old name | Yelp search result |
| Social | facebook.com/RoyalnailspaCO, instagram.com/royal.nailandspa (both new, under 5 followers) | — |
| Own website | None | — |

The rebrand explains most of what looks broken: outside Google, nearly every listing still says "Grand Nails", and the new name has no web presence yet.

**Main competitor:** Milano Nail Spa Monument (1036 W Baptist Rd) has 4.9 from 1,621 Google reviews and its own website with booking. Glamour Nails & Spa in Gleneagle has 4.6 from 375. The other Monument salons sit between 3.4 and 3.6 on Google and have no real website.

## 2. Website design (built in this repo)

A single fast page, plain HTML/CSS/JS, no build step. Look: aubergine, champagne gold and warm ivory, with a serif display face — "royal" without being gaudy.

| Section | Purpose |
|---|---|
| Sticky header with **Book now** | Booking is one tap away at all times |
| Hero (photo plus optional muted video loop) | Headline, Book online and Call buttons, rating, walk-ins, open 7 days |
| At-a-glance strip | Live "Open now · until 6:30 pm" status, address, phone |
| Services & prices | Five menu cards: pedicures, manicures & gel, dip, acrylic & art, waxing & kids |
| The salon | Rebrand story, three reasons to come, technician-choice button |
| Gallery | Nine-photo masonry grid with lightbox, link to Instagram |
| Reviews | 4.8 / 516 summary, six verbatim Google quotes, "Read all" and "Leave a review" |
| Book | Three routes: online, phone, walk-in |
| Visit | Address, hours table with today highlighted, landmarks, I-25 directions, parking, map |
| FAQ | Walk-ins, the name change, gel vs dip vs acrylic, custom art, groups, kids |
| Mobile action bar | Fixed Call / Book now / Directions at the bottom of the phone screen |

Sections worth adding once the owner supplies material:

- **Meet the team** — a photo and two lines for each technician. Reviewers ask for Tammy, Crystal, Mia and Suki by name, so this would convert well. It needs each person's consent.
- **Gift cards** — not confirmed that the salon sells them.
- **Offers** — the Facebook rebrand post mentions 10–20% off; the terms are not stated, so it is not on the site.
- **Loyalty / referral**, **bridal and party packages**, **policies** (late arrival, redo guarantee, payment methods).

### Photos and video

The prototype uses free stock placeholders (Unsplash and Pexels; see `assets/CREDITS.md`). They must be replaced before launch: showing stock nails as the salon's own work would mislead customers. Several of the salon's own Facebook posts are labelled "AI content" and should not be used as work samples either.

A one-hour phone shoot is enough:

1. Storefront from the car park, showing the new sign.
2. Wide interior with the pedicure chairs, and the polish wall.
3. Ten to twenty finished sets, shot by a window on a plain background.
4. A 10–15 second landscape clip of polish being applied, for the hero.
5. Team portraits, with consent.

Drop the files into `assets/img/` under the existing names and the page picks them up.

## 3. Booking: diagnosis and recommendation

**Nothing is down.** The booking system works; one link on Google is wrong.

| Google button | Where it points | Result |
|---|---|---|
| Website | `https://onlinebooking.nailsolution.us/` | Broken: no salon id, so it shows a loading spinner forever |
| Book online | `https://onlinebooking.nailsolution.us/?storeKey=-OX-1wZHv8am1_2uH8pm_NEW` | Works |
| Appointments | `https://nailsolutionplus.firebaseapp.com/?storeKey=…` | Works (same app) |

The vendor, Nail Solution POS (nailsolution123.com, Arizona), is in business, its certificate is valid, and its API reports Google booking as active for this store. No other booking provider is attached to the listing.

**Recommendation: keep Nail Solution.** It is already paid for and tied to both Google and the salon's register. The site's booking buttons all use the working link.

Fixes for the owner:

1. In Google Business Profile → Edit profile → Contact → **Website**, replace the bare booking address with the new site address. Until the site is approved, paste the full working booking link instead.
2. Under **Bookings / Appointment links**, confirm the link is the working one above.
3. Call Nail Solution support (877-489-5667) and ask them to:
   - remove "CREDIT FEES", which currently shows as a bookable technician;
   - show prices on the online menu (categories appear, prices do not);
   - confirm their domain `nailsolution.us` will renew — the registry shows it expiring 2027-01-05;
   - say whether deposits or card-on-file for no-shows can be switched on.

Alternatives if the owner later wants to switch (prices from each vendor's page, 2026-12-25):

| Option | Monthly cost for about 7 staff | Note |
|---|---|---|
| Nail Solution (current) | Already paid | No change needed |
| GlossGenius Standard | $28 | Cheapest full-featured option; replaces the register |
| Square Appointments Plus | $49 per location | No-show fees need this tier |
| Fresha | about $105 | Plus 20% fee on new marketplace clients |
| Booksy | about $155 | Plus 30% of a new client's first visit with Boost |
| Vagaro | $30 plus $10 per extra calendar | 12-month payment-processing minimum |

Switching means replacing the register and retraining staff a week after a rebrand. Revisit only if the vendor proves unreliable.

## 4. Search visibility

The Google Business Profile drives far more nail-salon customers than any website, so most of the gain is off-site.

### Built into the site

- Title, description and H1 targeting "nail salon Monument CO"; service names and nearby areas in natural copy.
- `NailSalon` structured data: name, address, coordinates, hours, price range, booking action, social links. No star-rating markup, because Google disallows self-serving review markup for local businesses.
- Open Graph tags, sitemap, canonical URL, descriptive alt text, lazy-loaded WebP images, tap-to-call links, name/address/phone in plain text.
- The old name is mentioned ("formerly Grand Nail Spa") so people searching for it land here.
- **The prototype carries `noindex`** so Google does not index placeholder content. Remove that one line in `index.html` at launch.

### Owner actions, in order of impact

1. **Fix the Google profile.**
   - Change the name to exactly what is on the sign. The current title is stuffed with keywords, which breaks Google's naming rule and risks suspension.
   - Set the Website link (section 3).
   - Add every service with a price, and 30 or more real photos including the new storefront.
   - Post weekly and reply to every review.
2. **Keep reviews flowing.** Aim for 8–10 new Google reviews a month. Milano has three times as many.
   - Put a QR card at the register and each station that opens the review form: `https://search.google.com/local/writereview?placeid=ChIJNaRYyGitbIcR92EDpgFUxGs`
   - Ask every customer, not only happy ones, and never offer a discount for a review. Both are against Google policy and the FTC's 2024 review rule.
3. **Rename the old listings.** Claim and update Yelp ("Grand Nails Spa 2"), the Fresha directory page, and the smaller directories so name, address and phone match Google exactly.
4. **Create the missing listings:** Apple Business Connect, Bing Places, Nextdoor business page.
5. **Local links:** Tri-Lakes Chamber of Commerce directory, Our Community News (ocn.me), Tri-Lakes Tribune, Lewis-Palmer and Palmer Ridge school boosters, prom and homecoming specials, a military discount for Academy families.
6. **Instagram as the portfolio:** three posts a week of real finished sets, tagged Monument, booking link in the bio. Reuse the same photos on Google.

### Measuring

- Google Search Console for the site, and the profile's own Performance report for calls, direction requests and bookings.
- A cookieless counter (Cloudflare Web Analytics or GoatCounter, both free) to count taps on Call, Book and Directions.

## 5. Domain

All sensible names were unregistered on 2026-12-25. Nothing has been bought.

| Choice | Domain | Cost per year | Why |
|---|---|---|---|
| Primary | **royalnailsmonument.com** | about $11 | Short, matches how people search, trusted ending |
| Redirect | royalnailsalonmonument.com | about $11 | Catches the "salon" wording |
| Optional | royalnailspamonument.com | about $11 | Matches the signage name "Nail & Spa" |

Avoid:

- `royalnailsalon.com` — held by a reseller.
- `royalnailsco.com` — a different salon in Frisco, CO.
- `.salon` endings — about $50 a year to renew.

The owner should register the domain in their own account (Cloudflare or Porkbun), with auto-renew and two-factor sign-in on. A domain held in someone else's account is a common way for a business to lose its website link.

To connect it: add a `CNAME` file with the domain, point the four GitHub Pages A records and a `www` CNAME at GitHub, tick Enforce HTTPS, then update the canonical, Open Graph, sitemap and structured-data URLs in this repo and the Website field on Google.

## 6. Other things worth doing

- **One name everywhere.** Pick the signage spelling and use it on Google, the booking page, Facebook, Instagram and Yelp.
- **Old 1-star themes.** Older reviews mention tool sanitation. If the salon uses single-use liners and files or sterilises tools, say so on the site with a photo — it answers the worry directly.
- **Email address on the domain** (for example hello@…) once the domain is bought.
- **Accessibility.** The site has keyboard navigation, visible focus, reduced-motion support and readable contrast. Keep alt text accurate when photos are swapped.
- **Privacy.** The site collects nothing. If a contact form or analytics with cookies is added later, add a short privacy note.
- **Printed material.** Put the new domain and a booking QR code on the window, receipts and appointment cards.
- **Keeping it current.** Hours and prices live in `index.html`; holiday hours should also be set on Google.

## 7. To confirm with the owner before launch

1. The exact business name to use (the prototype uses "Royal Nail & Spa").
2. **Current prices.** The prototype's prices come from customer photos of the printed menu dated May 2025, before the rebrand. Manicure, Gel-X, builder gel, waxing and kids' prices were not found and show "Ask".
3. Hours (taken from Google) and holiday closures.
4. Whether parking is free in the lot outside, as the site says.
5. Whether kids' services, group bookings and photo-matched nail art are offered as the FAQ describes.
6. The "20+ years of experience" line, taken from the salon's own Facebook page.
7. Permission to quote the six Google reviews, and whether technicians are happy to be named.
8. Gift cards, current offers, payment methods and any cancellation policy.
9. Real photos and a short video.
