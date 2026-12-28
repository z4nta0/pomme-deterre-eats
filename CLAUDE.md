# Project CLAUDE.md: pomme-deterre-eats

Lake Pomme de Terre Eats, a guide to every place to eat around Lake Pomme de
Terre in southwest Missouri (React, Vite, React Router, TypeScript), to be
deployed on Netlify at https://pommedeterreeats.com/. Every rule in the
user-level CLAUDE.md applies here from the first file (a new project, so
`strict` is on from the start); this file records only what's specific to
this project. The-bernie-bears (`../the-bernie-bears`) is the source of this
project's configs and its closest multi-page worked example, and
tech-geek-support (`../tech-geek-support`) the closest example of a site
built fresh under the rules (its "## Rebuild" order is followed here).

## Kind of site
Decided by the user 2026-11-25. The user's own project (z4nta0), a real,
indexed directory with normal SEO, never the demo treatment.
- **One site, not one per business**: the user first planned a separate
  site for each eating place, then chose one site holding all of them, which
  also concentrates the search value on one domain.
- **License**: the code is source available under the PolyForm Noncommercial
  License 1.0.0 in `LICENSE.md`. The written content, images, and the Lake
  Pomme de Terre Eats name and marks stay all rights reserved, and the
  listed businesses' own names, logos, menus, and photos stay theirs, which
  `LICENSE.md`'s note says too.
- **Feel of the main pages**: modern and clean, business-like and
  professional, with a touch of fun or whimsy, never too serious.

## Pages
Decided by the user 2026-11-25.
- **The main site, built first**:
  - **Home** (`/`): what the site is and how to use it, a few randomly
    chosen eating places highlighted, and a section for owners explaining how
    to get in touch, either to add their place or to change its entry.
  - **Listing** (`/places`, confirmed by the user 2026-11-25): every eating
    place, with a search and town and kind filters kept in the address
    (`q`, `town`, `kind`), so the home page's search opens it searched.
    - **Order** (added 2026-12-05): a "Sort by" menu (name, town, or
      distance) and a "Reverse order" toggle, kept as `sort` and `dir` with
      the defaults dropped. "Clear" keeps the order and the starting point.
    - **Distance** (added 2026-12-05): a "From" menu picks a starting point,
      a town (kept as `from`) or "My location". A town measures by road,
      from `src/core/drives.json`, which `npm run drives` writes from each
      town's center to each place through the public OSRM server, since the
      lake makes a straight line misleading. "My location" asks the browser
      only when chosen, measures in a straight line, says so, and never
      puts the position in the address. With a starting point each card
      shows its distance, a "Within" menu limits it to 5, 10, 15, or 30
      miles (`within`, the user's choice, with Flemington's farthest place
      just under 30), and "Sort by" gains distance. `_headers`'
      Permissions-Policy allows location for the site itself alone.
    - **"How far from me?"** (decided by the user 2026-12-05): with no
      starting point, each card, on the listing and the home page's picks,
      offers the button where its distance will show, at that line's
      height, so the card keeps its size. Pressing it does what "My
      location" does, every card switching to its distance and focus
      landing on the pressed card's. A visitor who has already granted the
      site location gets the distances on load (the listing only when it
      opens with no town), since the browser reports the grant and answers
      without a prompt. `ui/my-location.ts` holds the shared hook. A
      refusal leaves the buttons and a line pointing to the towns.
  - **About** (`/about`) and **Contact** (`/contact`), plus the 404 page.
  - **Ko-fi** (decided by the user 2026-12-06, following the tech-geek
    sites): About closes with a white "Support my work" panel below the
    prose and sidebar, its coral "Buy me a coffee" button opening
    https://ko-fi.com/techgeekdev in a new tab from `TIP_URL_STR` in
    `pages/about/about.tsx`. Its words say the guide is free and always will
    be, and a tip is never expected, so the cost paragraph above it says the
    guide carries no ads or paid listings rather than that it earns nothing.
    `tests/interaction/ko-fi.spec.ts` checks the link.
  - **Privacy** (`/privacy`, added 2026-12-05, linked from the footer's
    Explore column and About's cost paragraph): what the guide does with a
    visitor's location, Google's map, a Contact message, browser storage,
    and the host's logs, dated by its last update, beside About's sidebar
    layout with an "At a glance" checklist and a navy card whose "Ask me"
    button opens the Contact form with a question chosen. A change to any
    of those (a new outside service, analytics, a cookie) updates the page
    and its date in the same change.
- **Each eating place's own page, built later** (`/places/<slug>`, confirmed
  by the user 2026-11-25, each record's `sluStr`): it works like a small website of its own and is styled after
  the business. Most will have a hero, a menu section, and an about section,
  though not every one follows that exactly.
  - **Its bar is its own**: section links to that page's own sections, not
    the main site's pages. A link back to the main site's home may join it,
    once its look is reconciled with the business's styling.
  - **Its footer is the main site's**, styled after the business.

## Place pages
Decided by the user 2026-11-29, with 254 Cafe as the first. A place's page
(`pages/place-detail/`, at `/places/<slug>`) is built from two records: its
listing row in `core/places.ts` and its detail, one JSON file per place in
`core/details/`, named for its slug, which `core/place-details.ts` types and
looks up. A slug with no detail shows the 404 page.
- **Structure**, in this order (redesigned with the user 2026-11-29): a
  hero whose band is filled by a photo of the place's front under a shade of
  the place's main color, solid under the words and thinning toward the
  right (an even shade at 960px wide and below, and the photo as a strip
  above the words at 640px and below), holding the round logo as a badge,
  the place's kinds and town, name, tagline, address, hours in a line, phone,
  Facebook page, website, and a call and a directions button; the Menu;
  Visit, two panels with titled bands in the main color, "Find it" (a map,
  the address, and directions and call buttons) and "Hours" (every day of
  the week, today's row marked, then any dated notice), side by side above
  960px, each band also naming the place at the title's size; and About, a
  pale band across the page with the logo beside the text, the pair
  centered and the text left-aligned. The logo shows in both the hero and
  About, by the user's choice.
- **Buttons wear the second accent** (decided by the user 2026-11-29): the
  hero's and a Visit panel's main button is filled in the accent's text
  shade and turns white with an accent outline on hover, the one hover that
  shows on both the band and a white panel. The second button has an accent
  outline, with text in the light shade on the band and the text shade on a
  panel, and fills in on hover. The bar's call button is filled the same
  way and deepens to the main color on hover.
- **The light shade for text on the bands** (`--acs-lig-col`) is chosen as
  close to the place's own accent as still reads at 4.5:1 on its main
  color (254 Cafe's `#ff5555`), and the user checks each page with WAVE.
- **Content lives in JSON** (decided by the user 2026-11-29): the menu, hours,
  address parts, text, title, description, and colors, in the JSON format
  (alphabetical keys, no comments), so a menu stays compact and a price is
  easy to change. `places.ts` stays TypeScript.
- **Nothing is invented, and unread prices are left off**: a price the menu
  photo doesn't show clearly has no `priStr`, and the page shows the item
  without one. The page says which month its menu was read.
- **254 Cafe's page is confirmed**: the user checked every price and that
  its burgers are half-pound ones on 2026-11-29.
- **Hours**: the regular hours, plus a dated notice (`notObj`) for temporary
  ones, with a line on where it came from. A notice is removed or updated by
  hand once its dates pass. A personal reason a place gives for a change is
  left out.
- **Colors**: a detail's `theObj` maps the color tokens the place overrides
  to its values. The app root sets them on its wrapper on the place's page,
  so the bar, the page, and the footer all wear them, the guide's logo and
  wordmark included. Decided by the user 2026-11-29: this is the default
  for every place's page, and the user will say if a place's colors don't
  work out.
- **A place's card** (decided by the user 2026-11-29): a place with a page
  gets a card like a small copy of it, `plaCarArt--themed`: its logo, town,
  kinds, and name on a band in its main color over a stripe of its second
  accent, a border in the main color, its text and filled buttons in its
  colors, and the whole card opening its page. The "Menu and hours" link's
  click area covers the card, with the card's other links a layer above
  it, so that button shifts color and dims on press rather than lifting or
  scaling, since a transform would shrink its click area to the button. A
  place without a page keeps the plain card.
- **The bar**: its links become the page's section links ("Menu", "Visit",
  "About"), and its button calls the place when it has a phone number. A
  place with no number (decided 2026-12-05, with Cashew Express, a food
  truck reached only through Facebook) shows a "Get directions" button
  there instead, and its hero leads with a filled directions button. The
  brand still returns to the guide's home page, and the phone menu keeps
  the guide's town chips and email.
- **Section links** go through `ui/section-link.ts`, adapted from
  reese-roofing's: a section link only shows on the page that holds its
  section, so a plain click always scrolls in place and never navigates,
  and its helpers are plain functions, not hooks. The page clears a hash it
  arrives with, flagged with `keeBoo` for the scroll hook, the flag the
  listing's choices also send so the page stays where it is (fixed
  2026-12-05, when every filter change jumped to the top).
- **Photos**: each place's originals (logo, front, menu pictures) sit in
  `design/photos/<slug>/`, which git ignores, so the user keeps a backup of
  them, as does the home page's hero image in `design/photos/home/`.
  `npm run photos` renders the front photos into `src/assets/places/`
  as WebP, each row of the script naming its size and how far down the
  original its crop sits: up to the original's full width, since the hero
  spans the screen, with a 1,280px copy for narrow screens and an 800px one
  made from it for phones (added 2026-12-09, after PageSpeed's test phone
  fetched the 1,280px copy for a 721px hero). The originals so
  far are JPEGs, so they're encoded lossy at 0.75 (decided by the user
  2026-12-03, down from 0.85), except where a photo's row keeps a higher
  quality because 0.75 smoothed fine texture that shows at 3x zoom, or
  keeps a lower one to stay under 300 KB, or its small copy under
  PageSpeed's per-pixel limit (decided by the user 2026-12-04; several of
  the user's storefront photos at 0.5 to 0.7, which show no difference at
  3x zoom; Pomme Haven's at 0.3, its gravel lot smoothed a touch, with its
  small copy at 0.45; and Latte-Da's at 0.25, with its small copy at 0.35,
  the bare branches behind its trailer smoothed a touch). The Rustic Spoon's full-width copy is the one over 300 KB, 458
  KB at 0.8, since the quality that would fit it smooths the texture its
  illustration is made of. Every logo is an SVG from
  the user (decided 2026-11-30), used as drawn without the script, its title
  dropped and its viewBox cropped to the badge, at both sizes; a new place
  whose logo is only a raster image waits for one. The exception (decided
  by the user 2026-12-01, with Pomme de Ritas) is a logo built on a
  photograph, which a vector can't draw: the script crops it to a square
  around its badge and renders it as WebP at five sizes, three for its page
  and two for its card, each up to three times the badge it fills (more
  sizes added 2026-12-10, so a phone gets one near its own). `ui/place-images.ts`
  maps a slug to its files.
- **A place with no logo or posted menu** (decided 2026-11-29, with
  Hermitage Coffee Shop, which has no site or Facebook page): the logo is
  simply left out of the hero, About, and the card, each logo carrying its
  own spacing so nothing shifts. Until a photo of the front comes, the
  hero's photo may be the dining room, with its own crop position in
  `ui/place-images.ts`.
  The Menu section keeps its name and its place in the bar, opens with the
  detail's own `menStr` line saying where its list came from, and holds
  what visitors' reviews mention plus anything read from a photo of a menu
  board, with prices left off when the photo isn't dated. The place's
  colors are drawn from its room when it has no brand of its own:
  Hermitage's are navy (its wainscot) with gold (its wood counter) as the
  accent, decided by the user 2026-11-30 after trying maroon (its stools)
  for the buttons, which stays in reserve as a third color. Its badge isn't
  the cafe's own logo: the user generated it, and an SVG of it sits in
  `src/assets/places/` as drawn, its margin cropped and its title dropped.
  Decided by the user 2026-11-30: it's shown as an illustration made for
  the guide, its alt text (the detail's `logStr`) saying so rather than
  calling it the cafe's logo, and the user will offer it to the owners
  when contacting them. Its first photos came
  from visitors' reviews, which the user accepted on 2026-11-29, and the
  user's own photo of its front replaced the hero on 2026-12-24.
- **A place with a website of its own** (decided by the user 2026-11-30,
  with Hickamo Country Store Cafe): the guide's page sends visitors to the
  place's site rather than competing with it, while still being worth a
  visit here.
  - **The page**: the hero leads with "Visit their website" (filled) beside
    an outlined call button, with no directions button, since the Visit
    section has one. The Menu section keeps its place in the bar but holds
    only a short list of what the place serves, with no prices, a line
    (`menStr`) saying the full menu is on their site, and a "See their full
    menu" button (`menUrlStr`). The hours carry a source line (`houStr`).
  - **The SEO**: the title and description aim at the guide's own searches
    (a place to eat near the lake), never at "menu", so a search for the
    place itself finds their site. The `Restaurant` data's `url` and
    `hasMenu` name their site, which tells search engines it's the official
    address. Every link to their site is a normal followed link, and our
    page keeps its own canonical link and stays indexed.
  - **Their details as they write them**: the address and the page linked
    use the place's own spelling and address (`18718 Highway 54`, its
    `/cafe` page over HTTPS), so the name, address, and phone match across
    the web. Every link to their site goes to its page for the food, not
    the business's home page (decided by the user 2026-12-01, with Nemo
    Lanes, whose links go to its `/menu` page).
  - A place with only a Facebook page keeps the full template, as 254 Cafe
    does.
- **Wide logos**: a logo wider than it's tall (Hickamo's sign) is set at
  its own shape with rounded corners rather than in a round badge, read
  from the logo's size in `ui/place-images.ts`. A hero with no photo stays
  a plain band in the place's main color.
- **Tile logos** (decided by the user 2026-11-30, with Memaw's Shake
  Shack): a square logo filled to its corners is marked `logTilBoo` and set
  as a square with rounded corners, so a round badge doesn't cut it off.
- **Pale photos** (most storefronts, with their pale skies and lots): an image entry marked
  `froLigBoo` gets a heavier shade above 960px wide, solid further across,
  since the usual shade washes out the words over a pale photo. Its far
  edge thins like the usual one's (changed 2026-12-19, from half), so the
  sign past the words shows. Narrower screens already use an even shade or
  a strip. A new photo's words are checked for contrast against it at
  desktop widths, not judged by eye.
- **A seasonal place** (decided by the user 2026-11-30, with Hickory Ridge
  Hwy 83 Resort and Marina, whose dock cafe opens from spring to early
  October): its hours are its in-season hours, with a source line
  (`houStr`) saying they apply in season and which come from its menu and
  which only from its posts, and a dated notice (`notObj`) gives the
  current season's last day and the closed months. A time no source gives
  (Hickory Ridge's Friday opening) is written in words ("afternoon to
  about 8 pm") with no `opeStr`, and the structured data leaves that day
  out. Each listing uses the place's own spelling of its name, so the
  slug follows it.
- **A place with no set hours** (decided by the user 2026-12-01, with
  Mike's Pomme BBQ, a food truck parked at one pickup address): its detail
  lists no hours, so the hero says "Hours vary, so call ahead", the Hours
  panel shows only its `houStr` line saying to call before heading out, and
  the structured data leaves the hours out. A food truck carries the "Food
  Truck" kind. A food truck that moves around one town (decided by the
  user 2026-12-05, with Mike's, whose posts show it at a few spots around
  Wheatland) gives only the town as its address, like a place with no
  street address below, its map position the town's center, and its hours
  line says to call for where it is. The street address Google gives Mike's
  looks like the owner's home.
- **A food truck based in a town it moves out from** (decided by the user
  2026-12-20, with Hickory Pit BBQ, which sets up around Hickory and
  Dallas counties): it's listed under the town its Facebook page names as
  its base, Urbana, which joins the guide's towns and starting points, with
  its address and map pin the town alone, as Mike's are, and its hours line
  says to check its page or call for where it's set up.
- **A place with no street address** (decided by the user 2026-12-05,
  with Latte-Da Coffee Co., a drinks-only coffee trailer whose Facebook page
  gives only Wheatland): its detail's address leaves out the street, so the
  page, the map, and directions name the town alone, and the structured data
  leaves out the street. Latte-Da itself gained the street Google gives,
  19040 4th Ave, the same day, which the user will confirm on a visit.
  Latte-Da's trailer stays in Wheatland while a
  second truck travels, so its hours line says to call for the closest stop,
  and its warning says it serves no food. Its menu lists flavors from its
  posts and the user's visits, without prices, until the user reads its
  menu in person. Its colors (decided by the user 2026-12-05): mint is its
  brand color, but white text can't sit on it and its hero would blend into
  the mint trailer, so the logo's forest green is the main color, mint the
  accent (its buttons a deep teal green that holds white text), and caramel
  and cream the light touches.
- **A place whose offerings change often** (decided by the user
  2026-12-02, with Rural Sips & Dips, a drive-thru drink and ice cream stop
  whose drinks change each season and day): its detail's `warStr` holds a
  warning to check its Facebook page or call before going, which the Menu
  section sets apart in a bold panel on the second accent's pale wash, under
  the line on where the menu came from. Its menu puts its everyday price
  list first, then a "Seasonal drinks" part with one section per season,
  listing each drink's ingredients without prices, since its seasonal menus
  give none.
- **A menu read from a menu site** (decided by the user 2026-12-03, with
  Turn 1 Bar & Grill, whose menu is partly from SelbyMenu): a site that
  collects restaurants' menus isn't the place's own, so it's never its
  `webStr`. The detail's `souObj` names it, and the menu notes link its
  name wherever they write it, in a new tab with `rel='nofollow'`, so it
  helps a visitor without passing it any search credit.
- **The user's own storefront photos** (started by the user 2026-12-19):
  every place's hero is to become the user's own photo of its front, taken
  on a visit, in place of a banner from its Facebook page. All but Hickory
  Pit BBQ, Mike's Pomme BBQ, and The Rustic Spoon have one so far
  (2026-12-24). The originals are named "Storefront" in the place's photo folder,
  and where a "Storefront Edited" sits beside one, with vehicles and such
  removed, the edited one is used. Each is cut to a band twice as wide as
  it's tall at 2,048px wide, which trims the gravel or sky, and its preview
  card is rendered again with it.
- **A photo shows no people** unless the place's owner has agreed to it.
- **An embedded Google map** (decided by the user 2026-11-29): the Visit
  section frames Google's map of the place, so the security policy's
  `frame-src` names `https://www.google.com`, the one other origin in it,
  and the security suite allows that source there alone. The suites answer
  every request to Google with an empty page, so their checks repeat.
- **Map links open the place's own listing** (fixed 2026-12-10, after the
  user found the links marking only a pin near each address): every map
  link and the Visit section's map search Google for the place's name and
  address together, through `mapQueFun` in `core/places.ts`. A place Google
  lists under another name carries it as `mapStr` (Hickamo, Marina Store,
  Harbor Marina, Preston Cafe, and a few shorter or longer forms), and a
  place Google doesn't list has an empty `mapStr`, so its links search the
  address alone (Cashew Express, Hot Jo’s & Cold Mo’s, and Mike’s Pomme
  BBQ). A place whose Google listing gives only its town, so a search with
  its street lands on the address instead, is marked `mapTowBoo`, and its
  links search its map name with the town alone (Harbor Marina, whose
  listing's address looks like a post office box, and Marina Store). A
  place's address is kept twice, as its listing's `addStr` (the card and the
  bar) and its detail's `adrObj` (its page and structured data), written as
  the place's own website or Facebook page writes it, and
  `tests/seo/addresses.spec.ts` fails if the two differ. Each
  place's coordinates are its pin on Google Maps, read from the
  share links the user sent that day, which moved six of them 120 to 310m;
  a new place's come from its share link the same way.

## Listings
Decided by the user 2026-11-25: the first listings come from research of
public sources (each place's own site or page, official listings), drafted
by Claude. Nothing is invented: a detail no source confirms is left out.
- **Curated** (closed out by the user 2026-12-04): every place the research
  found went into `src/core/places.ts` with a `cheStr` check level (`high`,
  `medium`, `low`, or `maybe-closed`), and the user then verified the list,
  removed the closed and unverified places, and searched for any the
  research missed. Every listing is now `high`, each with a page of its
  own, and a new place starts at the level its sources support. The home
  page's picks draw only from `high` and `medium`, and
  never from a seasonal place (`seaBoo`), decided by the user 2026-12-04.
- **Removed for now** (decided by the user 2026-11-30): Hickory House Bar &
  Grill and Lucky's Restaurant & Sports Bar have closed and are removed.
  Mule Lip Bar & Grill (removed 2026-12-01) seems open but has no official
  page or menu online, so it waits until the user can visit; its details
  are in `owner-questions.md`. Nemo Marina Wild Soda Bar and Ozark
  Mountain Gourmet (removed 2026-12-01) wait there the same way, and Our
  Kitchen Table and Pittsburg Pub & Patio have closed. Pittsburg Pub's
  address is now Pollo Loco Mexican Restaurant's, and pittsburgpub.com is
  no longer the pub's own site. Tipsy Mule FOB550, Tony's BBQ, Town Video
  & Pizza, and Vickie & Tim's have closed and are removed (2026-12-03).
- **Unlisted places** (decided by the user 2026-12-19, with The Rustic
  Spoon, too far out for now): a row marked `unlBoo` in `core/places.ts`
  keeps its page, photos, and preview at its address, with a `noindex` tag
  in place of its canonical link, while everything a visitor browses (the
  listing, search, filters, picks, counts, and town lists), the sitemap,
  `llms.txt`, and the monthly check leave it out, through `LIS_PLA_ARR`. A
  town with no listed place, such as Weaubleau, drops out with it. To list
  it again: remove the flag, put back its sitemap entry and the address in
  `tests/seo/head.spec.ts`, add the town's center to
  `scripts/place-drives.mts`, and run `npm run drives`.
- **Chain counters are listed** (decided by the user 2026-12-28, reversing
  2026-11-25's choice to leave them out): a chain's food counter inside a
  store or gas station still feeds a visitor, so it gets a page, starting
  with Godfather's Pizza Express in Hobo's Eagle Stop.
  - **Its name and logo are the chain's**, while its hero shows the store's
    front, so a visitor knows the building, and its tagline and
    description say which store it's in. Its map links search for the
    store (`mapStr`), the name Google lists.
  - **Its menu** follows the pattern for a place with a website of its own:
    a short list from the chain's own menu, without prices, which each
    store sets, a line that a counter may not carry every item, and a link
    to the chain's menu. The store's own site is the page's website.
  - **Its hours** are the counter's where they differ from the store's.
  - **It stays out of the home page's picks**, which show off local places:
    its row is marked `fraBoo`.
  - **One page per location** (decided by the user 2026-12-28, with Hunt
    Brothers Pizza in ALPS Foods, since another store nearby may serve it
    too): each counter or chain store gets its own page, since its address,
    hours, phone, and map are its own. Its card keeps the chain's name, and
    its address adds what tells the locations apart: the store it's inside
    (`hunt-brothers-pizza-alps-foods`), or the town where the chain is the
    store itself, as a Casey's would be. Godfather's keeps its first address.
- **Facebook is the source of record** (decided by the user 2026-11-30,
  with Home Town Diner): where sources disagree on a place's details (its
  address, name, or hours), its own Facebook page wins over directories
  such as TripAdvisor. Where two of its menus disagree on a price, the
  higher one is taken as the newer.
- **Descriptions are written for the guide**, never copied from a review or
  a place's own site.

## Monthly listing check
Decided by the user 2026-12-02. About once a month, when the user asks for
it, every listing is checked against its sources, hours first, since they
go stale soonest, then phone, address, and menu. Claude checks what it can
reach and logs the rest for the user, who checks those by hand.
- **Only on request**: the check runs when the user asks for the monthly
  listing check, never on its own or as part of other work.
- **Its own branch**: `listing-check-YYYY-MM`, from an up-to-date `main`,
  so every fix it makes is reviewed before it goes live.
- **The checklist**: `npm run listing-check` writes
  `listings-check-YYYY-MM.md` in the project root, kept out of git in
  `.git/info/exclude` like `owner-questions.md`. For each place with a page
  it lists the page's sources, its hours and any dated notice, its phone
  and address, and how long ago its menu was read, flagging a menu 6 months
  old or older for a new photo. Each listing without a page gets a line
  asking whether it's still open, the possibly closed first.
- **What Claude checks itself**:
  - A place's own website and menu page, read and compared with its page.
  - A dated notice whose dates have passed, which is removed or updated, and
    a seasonal place whose season has opened or closed since.
  - Signs a place has closed or changed hands, searched for by its name and
    address, which are flagged for the user rather than acted on.
  - Facebook needs a login, so a Facebook page is never counted as checked;
    Google, Yelp, menu sites, and other directories never confirm anything
    on their own, since Facebook is the source of record, though a
    disagreement they show is worth noting.
- **Each place's result** is one of three:
  - **Confirmed**, naming the source and the date it was read.
  - **Changed**, fixed on the check's branch, with what changed.
  - **Needs you**, with its Facebook link and exactly what to look at (its
    hours, its phone, a menu photo newer than the page's date).
- **Fixes follow the usual rules**: nothing is invented, a changed menu
  updates its `cheStr` month, a changed listing moves its rendering
  baselines, and the full suites run in all three engines before the commit.
- **The report** ends the run: a short summary of what was confirmed,
  changed, and left for the user, with the checklist's path.
- **The user's answers**: once the user has checked the "Needs you" places,
  each answer either confirms the page or becomes a fix on the same branch.

## Voice
Decided by the user 2026-11-26: the site's copy speaks as one person, the
builder, in the first person singular: "I", "me", and "my", never "we",
"us", or "our". The guide is one neighbor's project (About's "Who's behind
it" says so), so "Tell me about it", "I'll add it", "a place I missed".
- **Applies to** every piece of copy a visitor reads or hears: page text,
  headings, buttons, form messages, labels, descriptions, and the social
  preview.
- **A listed place's own page** speaks about the business, not as the
  guide, so this covers only the guide's own words there (its footer).
- **Curly marks** (decided by the user 2026-12-05): all of the site's
  copy, the listings' names and each place's detail file included, uses ’
  and “ ” and …, never straight marks, which Plus Jakarta Sans has. A new
  place's detail is written that way from the start.
- **Check**: a search of `src/` and `index.html` for "we", "us", and "our"
  as whole words should find none in copy (a place's name, such as Our
  Kitchen Table, is fine).

## Contact
Decided by the user 2026-11-25: Netlify Forms, as on the TechGeek sites, a
hidden copy of the form in `index.html` registering its fields and a
`bot-field` honeypot, with each submission emailed to
contact@pommedeterreeats.com, which the Contact page also shows. One form,
`contact`: name, email, reason (add, update, tip, or question, which a link
chooses with `?reason=`), place (which a card's owner link fills with
`?place=`), and message. The user sets up the email notification in
Netlify.

## Theme
Decided by the user 2026-11-25, from three directions shown on a design
canvas: mostly "Harbor", with parts of "Trail Map".
- **Harbor**: the lake navy (`#12355b`) with a sunset coral accent
  (`#f26a4b`, never text on white; its text shade is `#b13d22`), the cool
  page gray, white cards, the apple mark (`ui/brand-mark.tsx`, and
  `public/favicon.svg`; decided by the user 2026-11-27, replacing the wave
  mark: a navy disc holding the tilted, bitten apple over a pale blue lake,
  ringed in the same pale blue, the ring 1.5 units wide and drawn as a pale circle under a smaller navy disc so it stays even at the bar's size, and left off the favicon, where it
  would blur at 16 and 32px, and kept on larger icons), and Plus Jakarta Sans as the one font,
  self-hosted, headings extra bold.
- **The hero** (decided by the user 2026-12-04, replacing the map below):
  a sunrise over the lake (`pages/home/lake-sunrise.webp`, rendered by
  `npm run photos` from `design/photos/home/`, the full copy at 0.6
  quality to stay under 300 KB), with the words on a frosted panel, the
  hero's tint at about three quarters strength over a slight blur, as wide
  as the words need above 640px and across the column at 640px and below.
  Above 960px the image slides up so the sun peeks over the panel, zooming
  in slightly below about 1,311px wide so there's room to slide; the slide
  reads the sun's place in the photo (680px down its 2,294px width), so a
  new photo updates those numbers in `home.module.css`. Since 2026-12-24 it's
  the user's own photo of Lake Pomme de Terre, edited to add snow and the
  sunrise, in place of the AI-generated first one, and the user chose a
  single photo for now over a photo per season, hoping to replace it with
  one of real snow. Its alt text stays empty, since it's only a backdrop.
- **From Trail Map**: the map of the lake (`ui/lake-map.tsx`, the home
  hero's backdrop until its sunrise and the page headers' since 2026-12-04;
  decided by the user 2026-11-27: the lake is the real Lake Pomme de Terre,
  from the user's own tracing, with contour lines ringing its shore, a
  dotted coral trail following the highway down its east side and across
  the east arm at the bridge, and three pins along it on land), map pins
  instead of circles for how it works (`ui/map-pin.tsx`, also beside each
  card's town), and the "Worth the drive" heading for the picks. The picks are four
  places (decided by the user 2026-11-28): three across above 960px, where
  the fourth is left out, two by two from 960px down to 641px, and stacked
  at 640px and below.
- **Footer**: bigger and roomy, modeled on the TechGeek footer's layout:
  brand and tagline beside two link columns, then the copyright and "A
  project by techgeek.dev". The techgeek.dev link wears that site's own orange
  (`--bui-bra-col`, decided by the user 2026-11-27), white on hover. It reads only color tokens, so a place's own
  page can restyle it.
- **Flourishes** (decided by the user 2026-11-25, each motif kept to one
  place so none turns into wallpaper): a dotted coral trail links the How it works pins; the footer rises in a
  layered wave, with a small trail map beside its link columns (above
  960px) ending at a pin topped by an apple, a row of town links, and a
  sign-off on the name; faint contour fragments sit in the page's side
  margins at 1,440px and up. The How it works band keeps straight rules.
- **"Apple of the earth"** (decided by the user 2026-11-25): the site leans
  on the literal meaning of pomme de terre rather than "potato", but only in
  the footer, the phone menu's closing line, the 404 page ("This apple
  rolled off the map", a tipped apple in a pin), and About's note on the
  name. Decided by the user
  2026-11-27: the apple carries a bite, for "eats", wherever the shared
  apple is drawn (`ui/apple-shape.tsx`), with a pale coral stem on navy, and
  it's the mark too. The hero stays apple-free. Its leaf reads
  `--acc-lea-col`.
- **About's sidebar** (decided by the user 2026-11-26, to fill the empty
  space beside the prose): three panels beside the prose above 960px, and
  below it from there down, where the prose and the panels sit centered at
  their capped widths (decided by the user 2026-12-05, as on Privacy): the guide's figures (places, towns, and kinds,
  counted from `src/core/places.ts` so they never drift), the note on the
  name with the apple (`ui/apple-shape.tsx`, shared with the 404 pin and
  the mark), and
  the owners' two buttons.
- **Corners and the bar's links** (decided by the user 2026-11-27): corners
  are rounded just enough to notice, panels and cards at `--rad-bor-med`
  and buttons, fields, and chips at `--rad-bor-sma`, except a place card's
  buttons and its seasonal tag, which stay fully rounded. The bar's links
  are plain navy words with no pill, the current page's in the dark coral
  over a navy underline, a hovered link in the dark coral; in the phone
  menu the current and hovered rows take the pale tint instead of the
  underline.
- **Page headers** (decided by the user 2026-11-28, from three options
  mocked up on the Places page): Places, About, and Contact open with a
  shared navy band (`ui/page-header.tsx`) holding the page's eyebrow, its
  h1, its lead, and an optional note, over the map of the lake (decided by
  the user 2026-12-04, replacing faint contour rings and one pin), fitted
  to the band's height at its right and fading out toward the words, its
  lake a faint pale blue, its contours the raised navy, and its trail and
  pale blue pins, which drop in as the page opens, left out at 960px and
  below, since up to about 720px the words reach them,
  with the footer's two-layer wave as its bottom edge. Each page's own parts sit in a column
  div below it. The home page keeps its hero and the 404 page its apple
  pin.
- **Phone menu** (decided by the user 2026-11-25, following the sibling
  sites' fix for a bare drawer): the links become roomy rows with arrows,
  then the "Add your place" button, then a pale panel with a chip per town,
  the guide's email, and the name's note.
- **Breakpoints**: 440, 480, 640, and 960px, plus a 1,440px minimum for the
  page background's contour lines. The bar's links fold into the
  phone menu at 960px and below.

## Layout
Decided by the user 2026-11-25: horizontal sizes use the fluid horizontal
rhythm (the `--hor-rhy-*` viewport steps, with `clamp()` ends written as
vertical rhythm steps times `1rem`), as the-bernie-bears and the TechGeek
sites do.
- **Spacing tiers** (top value chosen by the user 2026-11-25: p07), each two
  rhythm steps below the one above:

  | Tier | Vertical | Horizontal | Separates |
  |---|---|---|---|
  | 1 | p07, ~104px | about 59px - 104px | the bar or footer and a page's content |
  | 2 | p05, ~59px | about 34px - 59px | a page's sections |
  | 3 | p03, ~34px | about 19px - 34px | a heading and its content, a grid's items |
  | 4 | p01, ~19px | about 11px - 19px | the parts of one item |
  | 5 | m01, 11px | about 6px - 11px | the pieces of one part |
- **Main content and skip link**: the main content is everything between
  the bar and the footer, the one `<main id='main'>` in `app.tsx`.

## SEO
Decided by the user 2026-11-28: the whole site is tailored for local search,
each place's own page most of all, so a search for somewhere to eat near the
lake finds the guide.
- **Live address**: https://pommedeterreeats.com/. Home, Places, About, and
  Contact are indexed, each with its own title, description, and canonical
  link rendered by its page; the 404 page carries `noindex`. `index.html`
  carries the home page's title and description for readers that never run
  the script.
- **The region is named where it reads naturally**: the home description
  says Missouri, and the footer's tagline, on every page, places the lake in
  southwest Missouri, beside the towns the copy already names.
- **Structured data describes the guide, not a business**: `index.html`'s
  JSON-LD is a `WebSite` about Lake Pomme de Terre (a `LakeBodyOfWater` in
  MO), published by an `Organization` with the email the Contact page shows.
  It names no place to eat: the listings are unverified, and the shared page
  shows none. Each place's `Restaurant` data (name, address, phone, hours,
  menu), matching exactly what its page shows, comes with its own page.
  - **Its image and price range** (decided by the user 2026-12-06, after
    the Rich Results Test flagged both as missing): `image` is the photo
    the place's hero shows, or its preview card where it has none, and
    `priceRange` is worked out from its menu by `priRanFun` in
    `core/place-details.ts`. It reads the items' own dollar prices, each
    size included, and leaves out add-ons, extras, and cents, then takes the
    prices a tenth of the way in from each end, so a single side or a family
    box doesn't stretch it, each rounded to the dollar ("$2–$17"). A menu
    with no prices gives none, and the test's warning for those stands.
- **Speed** (fixed 2026-12-06, after PageSpeed gave Latte-Da a 5.8s largest
  paint on a phone): a place page's largest paint is its hero photo, which
  the browser found only once the app's script had run, while Google's map
  scripts, over 1 MB, downloaded beside it, since Chrome's lazy loading
  starts a frame about 2,500px early on a slow connection. Each place's raw
  page now preloads its hero photo, offering both copies by width as the
  hero does, at high priority, from `preTagFun` in `vite.config.ts`, which
  finds the photos' built names by slug, and the map gets its address only
  once the page has finished loading. Since 2026-12-09 it also waits until
  it's within half a screen of view, after PageSpeed's test of Cashew
  Express, a short page, loaded about 418 KB of Google's map, and it joins
  the Tab order only once its map has loaded, since Tab could be held in a
  frame whose map was still arriving.
- **Page speed, one page a day** (started by the user 2026-12-09): the user
  runs PageSpeed on one page at a time and shares its report, and every
  finding is fixed or explained, scores over 90 included. The first round,
  on 254 Cafe, fixed what every page shares, on the `page-speed` branch:
  - **The script is split by page**: every page but Home loads its code as a
    file of its own (`PAG_LOD_OBJ` in `app.tsx`), and each place's detail is
    a file of its own (`detLodFun` in `core/place-details.ts`), while a
    cut-down copy of every detail, its colors and Facebook page, comes with
    the app through the `?slim` plugin in `vite.config.ts`. `main.tsx` waits
    for the first page's code before rendering, and the router changes
    pages in a transition, so the page before stays up while the next
    loads. A file that fails to load, most likely one a new deploy removed,
    reloads the site once (`utils/reload.ts`). The main script went from 145
    KB to about 100 KB compressed, and a place page adds about 10 KB of its
    own, which its raw page preloads.
  - **The font is preloaded** from the page itself, and `_headers` lets
    browsers keep `/assets/` for a year, without which WebKit fetched the
    preloaded font twice.
  - **llms.txt** is written by the build from the listings table, the SEO
    suite checking it links every indexed page, and every address in
    `/.well-known/` answers 404, since PageSpeed's agent audit also tries
    the older `ai-catalog.json` there. Source maps ship beside the scripts,
    since the source is public anyway.
  - **Left as is**: the stylesheet still blocks the first paint, since the
    security policy rules out inlining it.
- **The last reports** (2026-12-10, on the `page-speed-images` branch): the
  user sent the five pages that still had findings of their own, each
  reproduced and checked with Lighthouse run locally on the build.
  - **Every main page has a raw page**: `pages/about.html`, `contact.html`,
    `places.html`, and `privacy.html` (`MAI_PAG_ARR` in `vite.config.ts`)
    preload their own scripts and stylesheets, served through rewrite rules
    the build writes, and a place's raw page preloads its stylesheets too.
    `index.html`, which now serves only Home and unknown addresses, preloads
    Home's photo. A new main page joins `MAI_PAG_ARR` and the rows in
    `tests/seo/preloads.spec.ts`.
  - **Home's hero has a portrait copy** for screens 480px wide and below
    (`lake-sunrise-phone.webp`), cut where the hero's styles hold the image,
    so a phone sees the same view more sharply: before, it showed a 259px
    slice of the 800px copy. The page picks it in script, since a `<picture>`
    made WebKit fetch both copies.
  - **Phone copies can have a quality of their own** (`medNum` in the photo
    script): The Rustic Spoon's is 0.45 and Turn 1's 0.7, which show no
    difference at a phone's size, while the larger copies keep theirs.
    PageSpeed flags a WebP more than 4 KB over a sixth of a byte per pixel.
  - **Places runs slowest of the main pages**: as it opens it also fetches
    about a dozen cards' logos, SVGs of up to 290 KB (about 110 KB
    compressed). Lighter logo files would close the gap.
- **The hero's sizes** (fixed 2026-12-20, after PageSpeed's desktop test
  of Pomme Haven found its 2,048px copy drawn about 1,157px wide): a place
  hero said `sizes='100vw'`, though above 960px its photo fills only the
  band's right 60%, so desktop screens fetched the full copy. `froSizFun`
  in `src/hero-sizes.ts`, which the page and the raw page's preload share,
  now gives the width the photo is drawn at, 60vw or the band's height
  (about 579px, written as 600) times the photo's shape, whichever is
  wider. Pomme Haven's 1,280px copy is at 0.45 to stay under the per-pixel
  limit, which shows no difference from 0.5 at 3x zoom. Lighthouse still
  lists about 40 KB of it as a compression estimate, at a score of 100.
- **Social preview**: one card for every route (`public/og-image.png`, the
  ringed mark over contour lines on navy, the name, and "Where to eat around
  the lake"), rendered by `npm run og-image` from `design/og-image/`. The
  guide has no X account, so there's no `twitter:site`. A changed card gets
  a new filename.
- **A preview per place** (decided by the user 2026-12-05, built the way
  tech-geek-cards builds its cards): each place's page has its own link
  preview.
  - **The card**: `public/previews/<slug>.jpg`, a 1,200x630 JPEG rendered
    by `npm run previews` (`design/og-image/render-places.mts`, from
    `place.html` beside it), which the user settled on 254 Cafe's before the
    rest were made: the place's front photo, softened, under a shade of its
    main color; its logo in the shape its page gives it (round, wide, or a
    tile); its name, shrunk only when it would take three lines; its town;
    its kinds, joined by dots, in its light accent; and a band in its main
    color, under a stripe of its second accent, crediting the guide with
    its mark. Every card wears the place's own colors. `npm run previews
    <slug>` renders just one, for a new place or a changed look.
  - **The raw page**: `vite.config.ts`'s `plaPagFun` writes
    `places/<slug>.html` into the build, a copy of the built `index.html`
    with the place's title, description, address, and card swapped into
    its tags, and puts a rewrite rule for each place's address ahead of the
    catch-all in the built `_redirects`; the dev server serves the same
    tags. Its canonical link and `Restaurant` data stay rendered by the
    page itself, since the app adds them on load and a copy in the raw page
    would leave two of each.
- **Icons**: `npm run icons` renders the raster set from the mark, the plain
  disc (`public/favicon.svg`) at 16, 32, and 48px and the ringed mark
  (`design/icons/mark-ringed.svg`) at 180, 192, and 512px.
- **Business card** (designed 2026-12-05): front and back SVGs in
  `design/business-cards/`, kept out of git in `.git/info/exclude` since
  the back carries the user's address and phone, for the user to upload to
  Vistaprint. Every word is outlined from Plus Jakarta Sans, since custom
  fonts don't survive the upload, and the back's QR code opens the site.
  The back ends with techgeek.dev in that site's orange (`#f26419`, added
  by the user 2026-12-06), since owners won't be the only ones handed one,
  and the short line under the name wears the same orange.
  Each side is 3.75 by 2.25 inches, the card plus an eighth-inch bleed.
  `make.mjs` beside them redraws both from `details.json`, using the
  fontkit and qrcode packages installed in a scratch folder, never the
  project, with the font's variable TTF from Google Fonts.
- **For the user, off-site, after launch**: add the site to Google Search
  Console and Bing Webmaster Tools and submit the sitemap, and check the
  preview card through opengraph.xyz. A Google Business Profile belongs to
  each place, not to the guide, though an owner linking to their page here
  from their own profile helps both.

## Hosting and DNS
Set up with the user 2026-12-06, following TechGeek.dev's steps (see its
CLAUDE.md, "Putting a new TechGeek domain behind Cloudflare").
pommedeterreeats.com is registered at name.com and uses Cloudflare's
nameservers (corey and khloe), on the Free plan, in front of Netlify, where
the repository builds as `pomme-deterre-eats.netlify.app`.
- **Records**: `@` and `www` are proxied CNAMEs to
  `pomme-deterre-eats.netlify.app` (Cloudflare flattens the one on the bare
  domain). name.com's three parking A records (`@`, `www`, and a `*`
  wildcard) were deleted, with no wildcard in their place, so a mistyped
  subdomain doesn't resolve.
- **Email** (set up with the user 2026-12-06): contact@pommedeterreeats.com
  is a Titan mailbox, matching the user's other sites. Its records sit in
  Cloudflare, every one DNS only: MX `mx1.titan.email` (10) and
  `mx2.titan.email` (20), SPF `v=spf1 include:spf.titan.email ~all`, the
  DKIM key at `titan1._domainkey`, copied from Titan, and DMARC at `_dmarc`,
  `v=DMARC1; p=quarantine; rua=mailto:contact@pommedeterreeats.com`. A reply sent
  from the mailbox passed SPF, DKIM, and DMARC in Gmail. Netlify's form
  notification goes to the same address, which had to confirm itself before
  Netlify sent anything, and a real Contact form submission arrived. DMARC
  moved from `p=none` to `p=quarantine` on 2026-12-11, and the user plans to
  move it to `p=reject` about a month later if its reports show nothing
  failing. It judges only mail sent as the domain, and Netlify's form
  notifications come from Netlify's own address, so it never touches them.
- **Settings**: SSL/TLS Full (strict), Automatic HTTPS Rewrites on, Always
  Use HTTPS and HSTS off, and a minimum of TLS 1.2. Cloudflare Web Analytics
  should stay off, so no script is injected into the pages, which the
  Privacy page and the security policy both rely on; the zone's own traffic
  report comes from Cloudflare's request logs and can't be turned off. On
  2026-12-09 PageSpeed caught Cloudflare injecting its beacon anyway (the
  policy blocked it), though the site wasn't in the Web Analytics list:
  it came from the domain's real-user measurements (Speed, Real user
  monitoring), which the user set to "Disable completely", and a live page
  fetched as a browser no longer carries it. Netlify's "Powered by Netlify"
  badge, which new free-plan projects get, was turned off the same day.
- **The proxy's slow first response, kept for now** (decided by the user
  2026-12-09): PageSpeed's "Document request latency" audit flags it,
  since Cloudflare caches no page and forwards every request to Netlify,
  which waited about 100 to 850 ms against Netlify's steady 100 ms
  directly. Setting `@` and `www` to DNS only is the fix if it becomes a
  real problem, keeping DNSSEC and the email records.
- **Redirects and HSTS come from Netlify, not Cloudflare**: Netlify sends
  `http` to `https` and `www` to the bare domain, and `public/_headers` sends
  HSTS and every other security header. Cloudflare passes all of it through.
- **DNSSEC** (turned on with the user 2026-12-06): Cloudflare signs the
  zone, and its DS record (key tag 2371, algorithm 13, digest type 2) is
  entered at name.com, with Max Sig Life left blank. No old Netlify DNS zone
  existed to delete first. Before ever moving the domain off Cloudflare,
  turn DNSSEC off there and remove the DS record at name.com, then wait a
  day before changing nameservers.
- **Checked through Cloudflare** on the day: the redirects, the security
  headers and HSTS, a place's raw page and its preview tags, that TLS 1.0
  and 1.1 are refused, that no analytics script is injected, and that
  Google's and Cloudflare's resolvers both return verified answers.
- **Netlify's certificate**: Netlify still issues the site's own
  certificate, which Full (strict) requires, covering the bare domain and
  `www`; the current one runs to March 6, 2027, so check the project's
  Domain management, HTTPS section after its renewal (about early February
  2027). If renewal fails, set `@` and `www` to DNS only for a few minutes,
  renew, and proxy them again.



## Directory structure
The-bernie-bears' layout for a site with routes:
```
design/                  icons/, og-image/, and photos/, the scripts and
                         sources that render the favicon set, the preview
                         cards (the guide's and each place's), and the home
                         page's and each place's photos
scripts/                 listing-check.mts, which writes the monthly listing
                         check's checklist; place-drives.mts, which writes
                         the towns' road distances to each place; and
                         test-changed.mts, which runs the tests a branch's
                         changes can reach
src/
  main.tsx, app.tsx      entry point; the routes, bar, and footer
  assets/                fonts/ (Plus Jakarta Sans), images/ (the select
                         arrow, shared by two pages), places/ (each place's
                         rendered photos)
  core/                  places.ts, the listings table and its filter lists;
                         place-details.ts and details/, each place's page
                         content; drives.json and distances.ts, the road
                         distances and their lookup
  pages/                 home/, places/, place-detail/, about/, contact/,
                         privacy/, not-found/
  ui/                    the bar, the footer, the page header band and its
                         lake map, the mark, the map pin, the apple, the
                         place card,
                         the page description and scroll hooks, the section
                         link handler, the place theme helpers, and the place images
  styles/                fonts.css, styles.css
  utils/                 geo.ts (straight-line miles), links.ts (map and
                         phone addresses), motion.ts, promise.ts (a
                         promise React's use() reads without waiting),
                         reload.ts (one reload when a script has gone)
```

## Next steps
- **The road to launch** (planned by the user 2026-12-04), in this order:
  1. **Distance and sorting** (planned by the user 2026-12-05), on their
     own branch:
     - **Done**: coordinates for every listing (checked by the user against
       Google Maps), sorting, distance from a starting point, as the
       Listing entry under "## Pages" describes, and the privacy page.
  2. **A preview per place** (planned by the user 2026-12-05): done, as
     the preview entry under "## SEO" describes.
  3. **Go live, on a `go-live` branch** of steps for the user:
     - **The domain**: done 2026-12-06, as "## Hosting and DNS"
       describes.
     - **Email**: done 2026-12-06, as "## Hosting and DNS" describes.
     - **Checked live**: done 2026-12-06. A real Contact form submission
       arrived, a mistyped address (on the root and under `/places/`)
       shows the 404 page with its `noindex`, and `robots.txt` and
       `sitemap.xml` load.
     - **The README**: done 2026-12-06, its description covering the
       listing's filters, sorting, distance, the Privacy page, and each
       place's page and preview, its scripts list adding `npm run
       test:<suite>` and the content scripts, and its "live at" line
       checked against the live address.
  4. **Search and checks, once live**: done 2026-12-06. The site is
     verified in Google Search Console and Bing Webmaster Tools with its
     sitemap submitted, Mozilla's HTTP Observatory gives it an A+, and the
     previews, the Rich Results Test, PageSpeed Insights, and GitHub's
     Sponsorships are checked. The Rich Results Test's missing image and
     price range were fixed on the `launch-fixes` branch, and the place
     pages' slow largest paint improved there, as "## SEO" describes.
- **Page speed**: the user rechecks the five pages fixed on 2026-12-10 once
  they're live, as "## SEO" describes. Still open: lighter logo SVGs, which
  slow Places most (Memaw's is about 290 KB).
- **Places added later**: with Turn 1 Bar & Grill and Pollo Loco
  Mexican Restaurant (2026-12-03), every listed place has a page. A place
  added later (one waiting in `owner-questions.md`) gets its page on its
  own branch, verified by the user first.

## Test suites
Added 2026-11-28, adapted from tech-geek-dev: accessibility (the axe scan,
the scripted checks, and the form's announcement), interaction, rendering,
responsive, security, and SEO, each in Chromium, Firefox, and WebKit, at nine
workers (measured 2026-12-04: a full run took 28.5 minutes at six, 21.5 at
nine, and 18.4 at twelve, where load began timing tests out). `npm run test:full` runs all of them, and `npm run test:<suite>` one.
- **`npm test` runs only what a branch can reach** (decided by the user
  2026-12-04, keeping full coverage without retesting pages nothing
  touched): `scripts/test-changed.mts` reads every file the branch changes
  against `main`, committed or not.
  - **A change limited to listed places** (a detail file, a photo or logo,
    a row in `places.ts`, `place-images.ts`, `place-details.ts`, the
    sitemap, or a test's case row, and those places' baselines) runs every
    suite on those places' pages, Home, and Places, plus About when
    `places.ts` changed, and every test tied to no one page.
  - **A change to notes or scripts alone** (the Markdown files, `design/`,
    `scripts/`) runs nothing.
  - **Anything else** runs every suite, the same as `npm run test:full`, and
    the script names the file that made it full.
  - **Full runs on request**: the user asks for `npm run test:full` when they
    want one. Claude suggests one where a change could reach pages the
    script doesn't run, such as an upgrade of a dependency, a change to how
    the tests open or settle a page, or before a release.
- **Shared states** live in `tests/support/`: every page at phone and
  desktop widths, the listing measured from a town, and the open phone menu
  (`states.ts`), a filtered and a sorted listing (`places.ts`), and the Contact form's sent, failed, and refused results
  (`contact.ts`), the server's answer faked.
- **The feedback probe samples**: the listing repeats the same few kinds of
  control across its cards, so the probe reads the first two of each kind
  and the first two cards, while toggled states are flipped on every match.
- **The rendering baselines** fix the page's clock and `Math.random`, since
  the footer shows the year and Home picks its places at random.
- **A new place page** adds its rows to the shared states, the SEO suite's
  page table, and the sitemap in the same change, and renders its preview
  card with `npm run previews <slug>`.
- **For the user to check by hand**: axe can't judge the contrast of text
  over the hero's photo, the page header band's map, or a select's arrow
  image, and lists those as needing review in the accessibility run's log.

## Test server
The suites' dev server runs on port 5207 (the siblings use 5190 through
5206).
