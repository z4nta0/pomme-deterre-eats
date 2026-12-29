


// #region Imports

import type { Page } from '@playwright/test'; // What: Page. Why: Opening a state drives a Playwright page. How: This types opeStaFun's page parameter.

// #endregion Imports



/**
 * states.ts = States
 *
 * @summary
 * The page states the suites visit, and the helper that opens one. A state
 * is a page at a width, sometimes with something opened on it, such as the
 * phone menu.
 * opeStaFun sizes the viewport, loads the page, waits for the fonts, starts
 * any lazily loaded image loading, waits for every image to decode, runs
 * the state's own action, such as opening the menu, and then waits for the
 * page to stay still so a check doesn't start mid-fade.
 *
 * Sections:
 *  - Types
 *  - Constants
 *  - Helpers
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Types

type StaRecTyp = { // What: State Record Type. Why: Every check reads the same description of a state. How: This names a state, its path, its viewport, and an optional action that opens something on it.


	actFun? : ( curPagObj : Page ) => Promise< void >, // What: Action Function. Why: Some states need something opened after the page loads. How: This runs against the loaded page, e.g. clicking the menu toggle.
	heiNum  : number,                                  // What: Height Number. Why: The viewport's height decides what's on screen. How: This is the viewport height in CSS pixels.
	ideStr  : string,                                  // What: Identifier String. Why: Each test names the state it checks. How: This becomes part of the test title.
	patStr  : string,                                  // What: Path String. Why: Each state opens one route. How: This is the path loaded from the suite's server.
	widNum  : number                                   // What: Width Number. Why: Layouts and menus change with width. How: This is the viewport width in CSS pixels.


};

// #endregion Types



// #region Constants

const MEN_STA_OBJ : StaRecTyp = { // What: Menu State Object. Why: The open menu is where the phone shows the bar's links, and each open menu state opens it the same way. How: This loads the home page at 390px and opens the menu through its toggle button.


	heiNum : 844,
	ideStr : 'menu-phone',
	patStr : '/',
	widNum : 390,

	actFun : async ( curPagObj ) => { // What: Menu Open Action. Why: The state shows the menu as a visitor sees it once it's open. How: This taps the toggle, then moves the pointer off it.


		await curPagObj.getByRole( 'button', { name : 'Toggle menu' } ).click(); // What: Toggle Click Call. Why: The menu opens only through its toggle. How: This clicks the button.

		await curPagObj.mouse.move( 0, 0 ); // What: Pointer Move Call. Why: A finger lifts after a tap, but Playwright's mouse stays put and would hold the toggle's hover color in every check of this state. How: This parks the pointer on the bar's empty top-left corner.


	}


};



// #region STA_REC_ARR

/**
 * STA_REC_ARR = State Record Array
 *
 * @summary
 * The states the state-based checks visit: the guide's pages, a place's own
 * page, and the 404 page at a phone width (390px) and a desktop width
 * (1,440px), plus the phone menu open on the home page and on a place's page,
 * whose menu holds its own links, at the phone width, since the menu is only
 * reachable there. Every row shares the {@link StaRecTyp} shape, so its fields
 * carry no comments of their own:
 *
 * - `actFun` (Function): Action Function, run after the page loads to open
 *   something on it, such as the menu. Only the menu rows have one.
 *
 * - `heiNum` (Number): Height Number, the viewport height in CSS pixels.
 *
 * - `ideStr` (String): Identifier String, the state's name in test titles.
 *
 * - `patStr` (String): Path String, the route loaded from the suite's server.
 *
 * - `widNum` (Number): Width Number, the viewport width in CSS pixels.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const STA_REC_ARR : StaRecTyp[] = [ // What: State Record Array. Why: The state-based checks walk the same list of states, so a new state is added in one place. How: Each row names a state, its path, and its viewport, and the menu rows carry the action that opens the menu.


	{ heiNum : 900, ideStr : 'home-desktop',                      patStr : '/',                                                        widNum : 1440 }, // What: Home Desktop State. Why: The home page opens the site with its hero, steps, picks, and owners band. How: This loads the root path at 1,440px.
	{ heiNum : 844, ideStr : 'home-phone',                        patStr : '/',                                                        widNum : 390  }, // What: Home Phone State. Why: The phone layout stacks the page into one column and hides the bar links behind the menu. How: This loads the root path at 390px.
	{ heiNum : 900, ideStr : 'places-desktop',                    patStr : '/places',                                                  widNum : 1440 }, // What: Places Desktop State. Why: The listing holds the filter panel and every place card. How: This loads the listing at 1,440px.
	{ heiNum : 844, ideStr : 'places-phone',                      patStr : '/places',                                                  widNum : 390  }, // What: Places Phone State. Why: The phone layout stacks the filters and the cards into one column. How: This loads the listing at 390px.
	{ heiNum : 900, ideStr : 'places-empty-desktop',              patStr : '/places?q=zzzz',                                           widNum : 1440 }, // What: Places Empty Desktop State. Why: A search that matches nothing swaps the cards for the empty note. How: This loads the listing with a query no place matches at 1,440px.
	{ heiNum : 900, ideStr : 'places-distance-desktop',           patStr : '/places?from=Wheatland&within=10&sort=distance',           widNum : 1440 }, // What: Places Distance Desktop State. Why: A starting point adds each card's distance, the distance row's status line, the limit, and the distance sort. How: This opens the listing measured from Wheatland, within 10 miles, nearest first.
	{ heiNum : 844, ideStr : 'places-distance-phone',             patStr : '/places?from=Wheatland&within=10&sort=distance',           widNum : 390  }, // What: Places Distance Phone State. Why: The same listing stacks its distance row and cards on a phone. How: This opens it at the phone size.
	{ heiNum : 900, ideStr : 'about-desktop',                     patStr : '/about',                                                   widNum : 1440 }, // What: About Desktop State. Why: The About page holds the guide's headed prose. How: This loads the About page at 1,440px.
	{ heiNum : 844, ideStr : 'about-phone',                       patStr : '/about',                                                   widNum : 390  }, // What: About Phone State. Why: The phone layout narrows the prose column. How: This loads the About page at 390px.
	{ heiNum : 900, ideStr : 'privacy-desktop',                   patStr : '/privacy',                                                 widNum : 1440 }, // What: Privacy Desktop State. Why: The Privacy page holds the guide's headed prose under the shared band. How: This opens it at a desktop width.
	{ heiNum : 844, ideStr : 'privacy-phone',                     patStr : '/privacy',                                                 widNum : 390  }, // What: Privacy Phone State. Why: The phone layout narrows the prose. How: This opens the page at a phone width.
	{ heiNum : 900, ideStr : 'contact-desktop',                   patStr : '/contact',                                                 widNum : 1440 }, // What: Contact Desktop State. Why: The Contact page holds the form beside its notes. How: This loads the Contact page at 1,440px.
	{ heiNum : 844, ideStr : 'contact-phone',                     patStr : '/contact',                                                 widNum : 390  }, // What: Contact Phone State. Why: The phone layout stacks the notes below the form. How: This loads the Contact page at 390px.
	{ heiNum : 900, ideStr : 'not-found-desktop',                 patStr : '/missing',                                                 widNum : 1440 }, // What: Not Found Desktop State. Why: Every unknown address lands on the 404 page. How: This loads an address the site doesn't have at 1,440px.
	{ heiNum : 844, ideStr : 'not-found-phone',                   patStr : '/missing',                                                 widNum : 390  }, // What: Not Found Phone State. Why: The phone bar hides its links behind the menu on the 404 page too. How: This loads an address the site doesn't have at 390px.

	{ heiNum : 900, ideStr : 'place-254-cafe-desktop',            patStr : '/places/254-cafe',                                         widNum : 1440 }, // What: Place 254 Cafe Desktop State. Why: A place's own page wears the place's colors and holds its hero, menu, hours, and story. How: This loads 254 Cafe's page at 1,440px.
	{ heiNum : 844, ideStr : 'place-254-cafe-phone',              patStr : '/places/254-cafe',                                         widNum : 390  }, // What: Place 254 Cafe Phone State. Why: The phone layout stacks a place's page into one column and hides its section links behind the menu. How: This loads 254 Cafe's page at 390px.
	{ heiNum : 900, ideStr : 'place-caseys-hermitage-desktop',    patStr : '/places/caseys-at-hermitage',                              widNum : 1440 }, // What: Place Caseys Hermitage Desktop State. Why: A chain store's own kitchen gets a page per location, here with its stone front. How: This opens Casey's page in Hermitage at the desktop size.
	{ heiNum : 844, ideStr : 'place-caseys-hermitage-phone',      patStr : '/places/caseys-at-hermitage',                              widNum : 390  }, // What: Place Caseys Hermitage Phone State. Why: The same page stacks its photo strip and buttons on a phone. How: This opens Casey's page in Hermitage at the phone size.
	{ heiNum : 900, ideStr : 'place-caseys-wheatland-desktop',    patStr : '/places/caseys-at-wheatland',                              widNum : 1440 }, // What: Place Caseys Wheatland Desktop State. Why: The chain's second store near the lake has its own hours and photo. How: This opens Casey's page in Wheatland at the desktop size.
	{ heiNum : 844, ideStr : 'place-caseys-wheatland-phone',      patStr : '/places/caseys-at-wheatland',                              widNum : 390  }, // What: Place Caseys Wheatland Phone State. Why: The same page stacks its photo strip and buttons on a phone. How: This opens Casey's page in Wheatland at the phone size.
	{ heiNum : 900, ideStr : 'place-cashew-desktop',              patStr : '/places/cashew-express',                                   widNum : 1440 }, // What: Place Cashew Desktop State. Why: A food truck with no phone number swaps the bar's call button for directions, beside a badge made for the guide. How: This opens Cashew Express's page at a desktop width.
	{ heiNum : 844, ideStr : 'place-cashew-phone',                patStr : '/places/cashew-express',                                   widNum : 390  }, // What: Place Cashew Phone State. Why: The same page stacks its hero, menu, and Visit panels on a phone. How: This opens it at a phone width.
	{ heiNum : 900, ideStr : 'place-crappie-hole-desktop',        patStr : '/places/crappie-hole-bar-and-grill',                       widNum : 1440 }, // What: Place Crappie Hole Desktop State. Why: A bar and grill with a square logo tile and three menus shows them on a wide screen. How: This opens Crappie Hole Bar & Grill's page at the desktop size.
	{ heiNum : 844, ideStr : 'place-crappie-hole-phone',          patStr : '/places/crappie-hole-bar-and-grill',                       widNum : 390  }, // What: Place Crappie Hole Phone State. Why: The same page stacks its three menus on a phone. How: This opens Crappie Hole Bar & Grill's page at the phone size.
	{ heiNum : 900, ideStr : 'place-godfathers-desktop',          patStr : '/places/godfathers-pizza-express',                         widNum : 1440 }, // What: Place Godfather's Desktop State. Why: A chain's pizza counter inside a store links out to its menu beside a wide logo. How: This opens Godfather's Pizza Express's page at the desktop size.
	{ heiNum : 844, ideStr : 'place-godfathers-phone',            patStr : '/places/godfathers-pizza-express',                         widNum : 390  }, // What: Place Godfather's Phone State. Why: The same page stacks its photo strip and buttons on a phone. How: This opens Godfather's Pizza Express's page at the phone size.
	{ heiNum : 900, ideStr : 'place-hermitage-desktop',           patStr : '/places/hermitage-coffee-shop',                            widNum : 1440 }, // What: Place Hermitage Desktop State. Why: A place with no logo and no posted menu lays its page out without them. How: This loads Hermitage Coffee Shop's page at 1,440px.
	{ heiNum : 844, ideStr : 'place-hermitage-phone',             patStr : '/places/hermitage-coffee-shop',                            widNum : 390  }, // What: Place Hermitage Phone State. Why: With no logo, a phone's hero sets the words straight under the photo's strip. How: This loads Hermitage Coffee Shop's page at 390px.
	{ heiNum : 900, ideStr : 'place-hickamo-desktop',             patStr : '/places/hickamo-country-store-cafe',                       widNum : 1440 }, // What: Place Hickamo Desktop State. Why: A place with a site of its own shows a shorter page that sends visitors there, with no photo and a wide logo. How: This loads Hickamo Country Store Cafe's page at 1,440px.
	{ heiNum : 844, ideStr : 'place-hickamo-phone',               patStr : '/places/hickamo-country-store-cafe',                       widNum : 390  }, // What: Place Hickamo Phone State. Why: A place with a site of its own leads its hero with that site and links to its menu, and its wide logo sits over the words. How: This loads Hickamo Country Store Cafe's page at 390px.
	{ heiNum : 900, ideStr : 'place-hickory-pit-bbq-desktop',     patStr : '/places/hickory-pit-bbq',                                  widNum : 1440 }, // What: Place Hickory Pit BBQ Desktop State. Why: A food truck that moves between towns shows only its town and a catering menu. How: This opens Hickory Pit BBQ's page at the desktop size.
	{ heiNum : 844, ideStr : 'place-hickory-pit-bbq-phone',       patStr : '/places/hickory-pit-bbq',                                  widNum : 390  }, // What: Place Hickory Pit BBQ Phone State. Why: The same page stacks its three menus on a phone. How: This opens Hickory Pit BBQ's page at the phone size.
	{ heiNum : 900, ideStr : 'place-hickory-ridge-desktop',       patStr : '/places/hickory-ridge-hwy-83-resort-and-marina',           widNum : 1440 }, // What: Place Hickory Ridge Desktop State. Why: A seasonal place shows two menus, a season notice, and hours with an unknown opening time. How: This opens Hickory Ridge's page at the desktop size.
	{ heiNum : 844, ideStr : 'place-hickory-ridge-phone',         patStr : '/places/hickory-ridge-hwy-83-resort-and-marina',           widNum : 390  }, // What: Place Hickory Ridge Phone State. Why: The same page stacks its menus and Visit panels on a phone. How: This opens Hickory Ridge's page at the phone size.
	{ heiNum : 900, ideStr : 'place-home-town-diner-desktop',     patStr : '/places/home-town-diner',                                  widNum : 1440 }, // What: Place Home Town Diner Desktop State. Why: A place with long menus of many small sections shows them in columns. How: This opens Home Town Diner's page at the desktop size.
	{ heiNum : 844, ideStr : 'place-home-town-diner-phone',       patStr : '/places/home-town-diner',                                  widNum : 390  }, // What: Place Home Town Diner Phone State. Why: The same page stacks its long menus on a phone. How: This opens Home Town Diner's page at the phone size.
	{ heiNum : 900, ideStr : 'place-hot-jos-desktop',             patStr : '/places/hot-jos-and-cold-mos',                             widNum : 1440 }, // What: Place Hot Jos Desktop State. Why: A coffee shop with a short menu and a neon banner shows them on a wide screen. How: This opens Hot Jo's & Cold Mo's page at the desktop size.
	{ heiNum : 844, ideStr : 'place-hot-jos-phone',               patStr : '/places/hot-jos-and-cold-mos',                             widNum : 390  }, // What: Place Hot Jos Phone State. Why: The same page stacks its hero, menu, and Visit panels on a phone. How: This opens Hot Jo's & Cold Mo's page at the phone size.
	{ heiNum : 900, ideStr : 'place-hunt-alps-desktop',           patStr : '/places/hunt-brothers-pizza-at-alps',                      widNum : 1440 }, // What: Place Hunt Alps Desktop State. Why: A chain counter inside a store shows its wide logo on a dusk photo of the store. How: This opens Hunt Brothers Pizza's page at ALPS Foods at the desktop size.
	{ heiNum : 844, ideStr : 'place-hunt-alps-phone',             patStr : '/places/hunt-brothers-pizza-at-alps',                      widNum : 390  }, // What: Place Hunt Alps Phone State. Why: The same page stacks its photo strip and buttons on a phone. How: This opens Hunt Brothers Pizza's page at ALPS Foods at the phone size.
	{ heiNum : 900, ideStr : 'place-hunt-bullseye-desktop',       patStr : '/places/hunt-brothers-pizza-at-bullseye',                  widNum : 1440 }, // What: Place Hunt Bullseye Desktop State. Why: A second counter of the same chain has its own page with its own hours. How: This opens Hunt Brothers Pizza's page at Bullseye at the desktop size.
	{ heiNum : 844, ideStr : 'place-hunt-bullseye-phone',         patStr : '/places/hunt-brothers-pizza-at-bullseye',                  widNum : 390  }, // What: Place Hunt Bullseye Phone State. Why: The same page stacks its photo strip and buttons on a phone. How: This opens Hunt Brothers Pizza's page at Bullseye at the phone size.
	{ heiNum : 900, ideStr : 'place-latte-da-desktop',            patStr : '/places/latte-da-coffee-co',                               widNum : 1440 }, // What: Place Latte-Da Desktop State. Why: A drinks-only trailer with no set hours and no street address shows its warning, its flavors, and its hours note on a wide screen. How: This opens Latte-Da Coffee Co.'s page at the desktop size.
	{ heiNum : 844, ideStr : 'place-latte-da-phone',              patStr : '/places/latte-da-coffee-co',                               widNum : 390  }, // What: Place Latte-Da Phone State. Why: The same page stacks its hero, menu, and Visit panels on a phone. How: This opens Latte-Da Coffee Co.'s page at the phone size.
	{ heiNum : 900, ideStr : 'place-marva-lous-desktop',          patStr : '/places/marva-lous-day-donuts',                            widNum : 1440 }, // What: Place Marva-Lous Desktop State. Why: A place with drinks priced by size shows a slash between its two prices. How: This opens Marva-Lous Day Donuts' page at the desktop size.
	{ heiNum : 844, ideStr : 'place-marva-lous-phone',            patStr : '/places/marva-lous-day-donuts',                            widNum : 390  }, // What: Place Marva-Lous Phone State. Why: The same page stacks its three menus on a phone. How: This opens Marva-Lous Day Donuts' page at the phone size.
	{ heiNum : 900, ideStr : 'place-memaws-desktop',              patStr : '/places/memaws-shake-shack',                               widNum : 1440 }, // What: Place Memaw's Desktop State. Why: A place whose logo is a square tile sets it with rounded corners. How: This opens Memaw's Shake Shack's page at the desktop size.
	{ heiNum : 844, ideStr : 'place-memaws-phone',                patStr : '/places/memaws-shake-shack',                               widNum : 390  }, // What: Place Memaw's Phone State. Why: The same page stacks its three long menus on a phone. How: This opens Memaw's Shake Shack's page at the phone size.
	{ heiNum : 900, ideStr : 'place-mikes-desktop',               patStr : '/places/mikes-pomme-bbq',                                  widNum : 1440 }, // What: Place Mike's Desktop State. Why: A place with no set hours says to call ahead in place of its week of hours. How: This opens Mike's Pomme BBQ's page at the desktop size.
	{ heiNum : 844, ideStr : 'place-mikes-phone',                 patStr : '/places/mikes-pomme-bbq',                                  widNum : 390  }, // What: Place Mike's Phone State. Why: The same page stacks its menu and Visit panels on a phone. How: This opens Mike's Pomme BBQ's page at the phone size.
	{ heiNum : 900, ideStr : 'place-mr-eds-desktop',              patStr : '/places/mr-eds-drive-in',                                  widNum : 1440 }, // What: Place Mr. Ed's Desktop State. Why: A third place with a website of its own sends visitors to its full menu, beside a badge made for the guide. How: This opens Mr. Ed's Drive In's page at the desktop size.
	{ heiNum : 844, ideStr : 'place-mr-eds-phone',                patStr : '/places/mr-eds-drive-in',                                  widNum : 390  }, // What: Place Mr. Ed's Phone State. Why: The same page stacks its photo strip and buttons on a phone. How: This opens Mr. Ed's Drive In's page at the phone size.
	{ heiNum : 900, ideStr : 'place-nemo-lanes-desktop',          patStr : '/places/nemo-lanes-and-sports-bar-cafe',                   widNum : 1440 }, // What: Place Nemo Lanes Desktop State. Why: A second place with a website of its own sends visitors to its full menu. How: This opens Nemo Lanes' page at the desktop size.
	{ heiNum : 844, ideStr : 'place-nemo-lanes-phone',            patStr : '/places/nemo-lanes-and-sports-bar-cafe',                   widNum : 390  }, // What: Place Nemo Lanes Phone State. Why: The same page stacks its banner strip and buttons on a phone. How: This opens Nemo Lanes' page at the phone size.
	{ heiNum : 900, ideStr : 'place-paulie-ds-desktop',           patStr : '/places/paulie-ds-pizza',                                  widNum : 1440 }, // What: Place Paulie D's Desktop State. Why: A place with a website of its own and a town of its own name sends visitors to its full menu. How: This opens Paulie D's Pizza's page at the desktop size.
	{ heiNum : 844, ideStr : 'place-paulie-ds-phone',             patStr : '/places/paulie-ds-pizza',                                  widNum : 390  }, // What: Place Paulie D's Phone State. Why: The same page stacks its photo strip and buttons on a phone. How: This opens Paulie D's Pizza's page at the phone size.
	{ heiNum : 900, ideStr : 'place-petes-desktop',               patStr : '/places/petes-paradise',                                   widNum : 1440 }, // What: Place Pete's Desktop State. Why: A bar and grill with a dark band and red accents shows its full menu and its late weekend hours. How: This opens Pete's Paradise's page at the desktop size.
	{ heiNum : 844, ideStr : 'place-petes-phone',                 patStr : '/places/petes-paradise',                                   widNum : 390  }, // What: Place Pete's Phone State. Why: The same page stacks its food and drink menus on a phone. How: This opens Pete's Paradise's page at the phone size.
	{ heiNum : 900, ideStr : 'place-pollo-loco-desktop',          patStr : '/places/pollo-loco-mexican-restaurant',                    widNum : 1440 }, // What: Place Pollo Loco Desktop State. Why: A Mexican restaurant with a long menu and a square tile logo shows them on a wide screen. How: This opens Pollo Loco Mexican Restaurant's page at the desktop size.
	{ heiNum : 844, ideStr : 'place-pollo-loco-phone',            patStr : '/places/pollo-loco-mexican-restaurant',                    widNum : 390  }, // What: Place Pollo Loco Phone State. Why: The same page stacks its hero, menu, and Visit panels on a phone. How: This opens Pollo Loco Mexican Restaurant's page at the phone size.
	{ heiNum : 900, ideStr : 'place-pomme-de-ritas-desktop',      patStr : '/places/pomme-de-ritas',                                   widNum : 1440 }, // What: Place Pomme de Ritas Desktop State. Why: A place whose round logo is a photo shows it as an image rather than a drawing. How: This opens Pomme de Ritas' page at the desktop size.
	{ heiNum : 844, ideStr : 'place-pomme-de-ritas-phone',        patStr : '/places/pomme-de-ritas',                                   widNum : 390  }, // What: Place Pomme de Ritas Phone State. Why: The same page stacks its three menus on a phone. How: This opens Pomme de Ritas' page at the phone size.
	{ heiNum : 900, ideStr : 'place-state-park-marina-desktop',   patStr : '/places/pomme-de-terre-state-park-marina-store-and-grill', widNum : 1440 }, // What: Place State Park Marina Desktop State. Why: A seasonal place whose logo is wider than it's tall shows it as a sign. How: This opens the State Park Marina's page at the desktop size.
	{ heiNum : 844, ideStr : 'place-state-park-marina-phone',     patStr : '/places/pomme-de-terre-state-park-marina-store-and-grill', widNum : 390  }, // What: Place State Park Marina Phone State. Why: The same page stacks its two menus on a phone. How: This opens the State Park Marina's page at the phone size.
	{ heiNum : 900, ideStr : 'place-pomme-haven-desktop',         patStr : '/places/pomme-haven',                                      widNum : 1440 }, // What: Place Pomme Haven Desktop State. Why: A place whose square logo is a picture, set as a tile, shows it as an image at several sizes. How: This opens Pomme Haven's page at the desktop size.
	{ heiNum : 844, ideStr : 'place-pomme-haven-phone',           patStr : '/places/pomme-haven',                                      widNum : 390  }, // What: Place Pomme Haven Phone State. Why: The same page stacks its three menus on a phone. How: This opens Pomme Haven's page at the phone size.
	{ heiNum : 900, ideStr : 'place-pretty-caffeinated-desktop',  patStr : '/places/pretty-caffeinated-coffee-co',                     widNum : 1440 }, // What: Place Pretty Caffeinated Desktop State. Why: A drinks-only coffee truck shows split hours with a mid-morning break beside a pale photo of its own. How: This opens Pretty Caffeinated Coffee Co.'s page at the desktop size.
	{ heiNum : 844, ideStr : 'place-pretty-caffeinated-phone',    patStr : '/places/pretty-caffeinated-coffee-co',                     widNum : 390  }, // What: Place Pretty Caffeinated Phone State. Why: The same page stacks its long drink menu on a phone. How: This opens Pretty Caffeinated Coffee Co.'s page at the phone size.
	{ heiNum : 900, ideStr : 'place-rural-sips-and-dips-desktop', patStr : '/places/rural-sips-and-dips',                              widNum : 1440 }, // What: Place Rural Sips And Dips Desktop State. Why: A drink stop with four seasonal menus and a warning to check before going shows them on a wide screen. How: This opens Rural Sips & Dips' page at the desktop size.
	{ heiNum : 844, ideStr : 'place-rural-sips-and-dips-phone',   patStr : '/places/rural-sips-and-dips',                              widNum : 390  }, // What: Place Rural Sips And Dips Phone State. Why: The same page stacks its seasonal menus on a phone. How: This opens Rural Sips & Dips' page at the phone size.
	{ heiNum : 900, ideStr : 'place-the-harbor-desktop',          patStr : '/places/the-harbor',                                       widNum : 1440 }, // What: Place The Harbor Desktop State. Why: A seasonal place with a site of its own shows a short menu, a season notice, and a wide logo on a wide screen. How: This opens The Harbor's page at the desktop size.
	{ heiNum : 844, ideStr : 'place-the-harbor-phone',            patStr : '/places/the-harbor',                                       widNum : 390  }, // What: Place The Harbor Phone State. Why: The same page leads its hero with The Harbor's own site and sets its wide logo over the words on a phone. How: This opens The Harbor's page at the phone size.
	{ heiNum : 900, ideStr : 'place-the-preston-cafe-desktop',    patStr : '/places/the-preston-cafe',                                 widNum : 1440 }, // What: Place The Preston Cafe Desktop State. Why: A diner with four menus and a badge made for the guide shows them on a wide screen. How: This opens The Preston Cafe's page at the desktop size.
	{ heiNum : 844, ideStr : 'place-the-preston-cafe-phone',      patStr : '/places/the-preston-cafe',                                 widNum : 390  }, // What: Place The Preston Cafe Phone State. Why: The same page stacks its four menus on a phone. How: This opens The Preston Cafe's page at the phone size.
	{ heiNum : 900, ideStr : 'place-the-rustic-spoon-desktop',    patStr : '/places/the-rustic-spoon',                                 widNum : 1440 }, // What: Place The Rustic Spoon Desktop State. Why: An unlisted place's page still opens, here a family restaurant's with a site of its own, its short menu, and its round logo on a wide screen. How: This opens The Rustic Spoon's page at the desktop size.
	{ heiNum : 844, ideStr : 'place-the-rustic-spoon-phone',      patStr : '/places/the-rustic-spoon',                                 widNum : 390  }, // What: Place The Rustic Spoon Phone State. Why: The same page leads its hero with The Rustic Spoon's own site and sets its logo over the words on a phone. How: This opens The Rustic Spoon's page at the phone size.
	{ heiNum : 900, ideStr : 'place-turn-1-desktop',             patStr : '/places/turn-1-bar-and-grill',                             widNum : 1440 }, // What: Place Turn 1 Desktop State. Why: A bar and grill with a wide logo and a menu read from a printed page shows them on a wide screen. How: This opens Turn 1 Bar & Grill's page at the desktop size.
	{ heiNum : 844, ideStr : 'place-turn-1-phone',               patStr : '/places/turn-1-bar-and-grill',                             widNum : 390  }, // What: Place Turn 1 Phone State. Why: The same page stacks its hero, menu, and Visit panels on a phone. How: This opens Turn 1 Bar & Grill's page at the phone size.

	MEN_STA_OBJ, // What: Menu Phone State. Why: The open menu is where the phone shows the bar's page links. How: This is the home page's open menu state.

	{ ...MEN_STA_OBJ, ideStr : 'place-254-cafe-menu-phone',  patStr : '/places/254-cafe'              }, // What: Place 254 Cafe Menu Phone State. Why: On a place's page the open menu holds the place's section links and its call button, in the place's colors. How: This copies the open menu state onto 254 Cafe's page.
	{ ...MEN_STA_OBJ, ideStr : 'place-hermitage-menu-phone', patStr : '/places/hermitage-coffee-shop' }  // What: Place Hermitage Menu Phone State. Why: The open menu wears each place's own colors. How: This copies the open menu state onto Hermitage Coffee Shop's page.


];

// #endregion STA_REC_ARR

// #endregion Constants



// #region Helpers

// #region loaLazFun

/**
 * loaLazFun = Load Lazy Function
 *
 * @summary
 * Starts every lazily loaded image and frame on the page loading at once. An
 * element set to load lazily only loads once it nears the screen, so a page
 * that's never scrolled would keep it blank, and a full-page screenshot or an
 * axe scan would miss it. Switching each one to eager loading starts it
 * without moving the page, so the check still begins at the top, where a
 * visitor arrives.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param curPagObj - Current Page Object: The page whose lazy elements load.
 *
 * @returns A promise that settles once every lazy element is set to load,
 *          with no value.
 *
 * @example
 * ```ts
 * loaLazFun(page) // => Promise<void>
 * ```
 *
*/

async function loaLazFun ( curPagObj : Page ) : Promise< void > {


	await curPagObj.evaluate( () => { // What: Eager Loading Pass. Why: Lazy images and frames have to load before they're checked. How: This switches each one to eager loading, which starts it at once.


		for ( const lazCurEle of document.querySelectorAll( '[loading="lazy"]' ) ) lazCurEle.setAttribute( 'loading', 'eager' ); // What: Lazy Element Loop. Why: Every lazy element has to load, wherever it sits on the page. How: This sets each one's loading attribute to eager.


	} );


}

// #endregion loaLazFun



// #region waiSetFun

/**
 * waiSetFun = Wait Settled Function
 *
 * @summary
 * Waits until the page has stayed still for half a second: no animation or
 * transition running except ones that repeat forever (such as the hero's
 * morphing blob), which never finish and so are skipped (the reduced motion
 * check is what catches one that shouldn't be playing). A single still moment
 * isn't enough, since a fade can start just after the last one ends, so the
 * page has to read as still on five checks in a row, 100ms apart. It fails
 * after 5 seconds rather than hanging, which leaves plenty of room for each
 * page's entrance fade.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param curPagObj - Current Page Object: The page to wait on.
 *
 * @returns A promise that settles once the page has stopped moving, with no
 *          value.
 *
 * @example
 * ```ts
 * waiSetFun(page) // => Promise<void>
 * ```
 *
*/

async function waiSetFun ( curPagObj : Page ) : Promise< void > {


	const deaTimNum = Date.now() + 5000; // What: Deadline Time Number. Why: A page that never settles should fail rather than hang the run. How: This marks 5 seconds from now.

	let quiCouNum = 0; // What: Quiet Count Number. Why: The page has to stay still across several checks in a row. How: This counts consecutive still checks, starting from none.


	while ( quiCouNum < 5 ) { // What: Settle Check Loop. Why: The page counts as settled only after five still checks in a row. How: This keeps checking until the count reaches five.


		if ( Date.now() > deaTimNum ) throw new Error( 'The page was still animating after 5 seconds.' ); // What: Deadline Guard. Why: A page that keeps moving would otherwise loop forever. How: This fails the check once the deadline passes.



		const stiPagBoo = await curPagObj.evaluate( () => document.getAnimations().every( ( aniCurObj ) => aniCurObj.playState !== 'running' || aniCurObj.effect?.getComputedTiming().iterations === Infinity ) ); // What: Still Page Boolean. Why: Each check asks whether anything that ends is still moving. How: This is true when every running animation or transition is one that repeats forever.


		quiCouNum = stiPagBoo ? quiCouNum + 1 : 0; // What: Quiet Count Update. Why: Any movement restarts the count, so the page has to stay still the whole half second. How: This adds one for a still check and resets to zero otherwise.


		await curPagObj.waitForTimeout( 100 ); // What: Check Pause Wait. Why: The checks have to span time to prove the page stays still. How: This waits 100ms before the next one.


	}


}

// #endregion waiSetFun



// #region opeStaFun

/**
 * opeStaFun = Open State Function
 *
 * @summary
 * Opens one state on a page and waits until it's settled: sizes the
 * viewport, loads the path, waits for the web fonts, starts the lazily
 * loaded images and frames loading ({@link loaLazFun}), waits for every
 * image to decode, runs the state's action if it has one, then waits until
 * the page stays still ({@link waiSetFun}), so a check doesn't measure a
 * heading halfway through its entrance fade or a menu halfway open.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param curPagObj - Current Page Object: The page to open the state on.
 * @param staRecObj - State Record Object: {@link StaRecTyp}
 *
 * @returns A promise that settles once the state is open and settled, with no
 *          value.
 *
 * @example
 * ```ts
 * opeStaFun(page, staRecObj) // => Promise<void>
 * ```
 *
*/

async function opeStaFun ( curPagObj : Page, staRecObj : StaRecTyp ) : Promise< void > {


	await curPagObj.setViewportSize( { height : staRecObj.heiNum, width : staRecObj.widNum } ); // What: Viewport Size Call. Why: The state's layout depends on its width. How: This sizes the page before it loads, so breakpoints apply from the first paint.

	await curPagObj.route( 'https://www.google.com/**', ( rouCurObj ) => rouCurObj.fulfill( { body : "<!doctype html><html lang='en'><title>Map</title><body></body></html>", contentType : 'text/html' } ) ); // What: Map Stub Route. Why: A place's page frames a Google map, whose tiles change and need a connection, so a check of it couldn't repeat. How: This answers every request to Google's origin with an empty titled page.

	await curPagObj.goto( staRecObj.patStr ); // What: Page Load Call. Why: Each state starts from a fresh load of its route. How: This opens the path on the suite's server.

	await curPagObj.locator( '#main > *' ).first().waitFor(); // What: Page Render Wait. Why: The site renders once its page's code has loaded, which can be after the browser's load event, and a lazy image the next steps miss would never load. How: This waits until the main landmark holds the page.

	await curPagObj.evaluate( () => document.fonts.ready ); // What: Fonts Ready Wait. Why: Text measured before its web font loads would have the wrong size and wrapping. How: This waits until the fonts the page uses have loaded.

	await loaLazFun( curPagObj ); // What: Lazy Loading Call. Why: Lazy images stay blank until scrolled near. How: This starts them loading without scrolling.

	await curPagObj.evaluate( () => Promise.all( Array.from( document.images ).filter( ( imaCurEle ) => imaCurEle.getClientRects().length > 0 ).map( ( imaCurEle ) => imaCurEle.decode() ) ) ); // What: Images Decoded Wait. Why: A check shouldn't measure or capture the page before its images are drawn, while a lazy image inside a hidden part never loads, so waiting on it would never end. How: This waits until every image the page draws has finished decoding.



	if ( staRecObj.actFun ) await staRecObj.actFun( curPagObj ); // What: State Action Call. Why: Some states need something opened first. How: This runs the state's action, if it has one.



	await waiSetFun( curPagObj ); // What: Settled Page Wait. Why: A check should see the page at rest, not mid-fade. How: This waits until the page stays still for half a second.


}

// #endregion opeStaFun

// #endregion Helpers



// #region Exports

export { opeStaFun, STA_REC_ARR, type StaRecTyp }; // What: Named Exports. Why: The specs that open a page state share these states and their opener. How: This exports the state list, its type, and the helper that opens one.

// #endregion Exports


