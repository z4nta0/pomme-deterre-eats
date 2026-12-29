


// #region Imports

import { expect      } from '@playwright/test';         // What: Expect. Why: Each check passes only when the page says what it should. How: This asserts on what each check reads, such as the page's head.
import { LIS_PLA_ARR } from '../../src/core/places.ts'; // What: Listed Place Array. Why: The listing should count the listed places alone. How: The unlisted place test reads its length.
import { PLA_REC_ARR } from '../../src/core/places.ts'; // What: Place Record Array. Why: The table marks which places are unlisted. How: The unlisted place test finds them in it.
import { test        } from '@playwright/test';         // What: Test. Why: Each page and each file is its own test. How: This declares them.


import type { Page } from '@playwright/test'; // What: Page. Why: The head helper reads a Playwright page. How: This types its page parameter.

// #endregion Imports



/**
 * head.spec.ts = Head Spec
 *
 * @summary
 * Checks the site's SEO setup in whichever engine the project runs. Home,
 * Places, About, Contact, and a place's own page are all indexed: each has its
 * own title, a description of 120 to 125 characters, and one canonical address
 * on this domain, while the 404 page, which also answers a place's address
 * with no page behind it, carries noindex and no canonical link, as does an
 * unlisted place's page, which nothing else on the site leads to. Every page
 * has exactly one description, index.html's, which each indexed page but Home
 * swaps for its own, names techgeek.dev as its author, and has one h1, and
 * moving between pages swaps the tags rather than piling them up, giving Home
 * back index.html's own. The raw page, read from the build without running the
 * site's script the way link checkers read it, carries the home page's full
 * title and description. The structured data describes the guide as a WebSite
 * about Lake Pomme de Terre in Missouri, published by an Organization with the
 * email the Contact page offers, and names no place to eat, while a place's
 * own page adds Restaurant data that matches the name, address, phone number,
 * hours, and Facebook page it shows. The raw page's required social preview
 * tags all carry content, name a website and the large image card, use
 * absolute addresses, and match the home page's title and description, and the
 * theme color tag carries the lake navy; the card they point at is a 1,200x630
 * PNG under 300 KB; each place's own raw page swaps in its own title,
 * description, address, and card, a 1,200x630 JPEG under 300 KB; and every
 * icon the head links to is served, the PNGs at the size their links promise.
 * robots.txt lets every crawler in and names the sitemap, which lists the
 * indexed pages. Adapted from tech-geek-dev.
 *
 * Sections:
 *  - Constants
 *  - Helpers
 *  - Module Init
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const HOM_DES_STR = 'Every place to eat around Lake Pomme de Terre, Missouri, in one guide: diners, marina grills, pizza, barbecue, and sweets.'; // What: Home Description String. Why: The raw page and the social tags carry the home page's description. How: This is the exact text they should hold.
const LIV_URL_STR = 'https://pommedeterreeats.com/';                                                                                              // What: Live URL String. Why: The pages' tags and files name the live site, such as the sitemap's addresses. How: This is its address.
const PRE_URL_STR = 'http://localhost:5208';                                                                                                      // What: Preview URL String. Why: Link scrapers read the shipped page, which the build minifies, so the raw page is read from the build rather than the dev server. How: This is the address the preview server answers on.



// #region PAG_HEA_ARR

/**
 * PAG_HEA_ARR = Page Head Array
 *
 * @summary
 * What each page's head should say. Every row shares one shape, so its fields
 * carry no comments of their own:
 *
 * - `canStr` (String or null): Canonical String, the page's canonical
 *   address, or null for a page that carries noindex and no canonical link.
 *
 * - `linStr` (String or null): Link String, the words of the footer link
 *   that leads to the page, or null for a page the footer doesn't link to.
 *
 * - `patStr` (String): Path String, the address the page is loaded from.
 *
 * - `titStr` (String): Title String, the page's exact title.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const PAG_HEA_ARR = [ // What: Page Head Array. Why: Every page's head is checked against what it should say. How: Each row names one page, its title, its footer link, and its canonical address or null.


	{ // What: Home Head Row. Why: Home is the indexed entry page. How: This pairs its path with its title, its footer link, and its canonical address.


		canStr : LIV_URL_STR,
		linStr : 'Home',
		patStr : '/',
		titStr : 'Lake Pomme de Terre Eats | Where to Eat Around the Lake'


	},

	{ // What: Places Head Row. Why: The listing is indexed on its own. How: This pairs its path with its title, its footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places`,
		linStr : 'Every place',
		patStr : '/places',
		titStr : 'Places to Eat Around Lake Pomme de Terre'


	},

	{ // What: Place 254 Cafe Head Row. Why: A place's own page is indexed on its own. How: This pairs its path with its title, no footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places/254-cafe`,
		linStr : null,
		patStr : '/places/254-cafe',
		titStr : '254 Cafe in Wheatland, MO | Menu, Hours & Directions'


	},

	{ // What: Place Caseys Hermitage Head Row. Why: Each Casey's store is indexed on its own, named for its town, since the chain has more than one near the lake. How: This pairs its path with its title, no footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places/caseys-at-hermitage`,
		linStr : null,
		patStr : '/places/caseys-at-hermitage',
		titStr : 'Casey’s in Hermitage, MO, near Lake Pomme de Terre'


	},

	{ // What: Place Caseys Wheatland Head Row. Why: Each Casey's store is indexed on its own, named for its town, since the chain has more than one near the lake. How: This pairs its path with its title, no footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places/caseys-at-wheatland`,
		linStr : null,
		patStr : '/places/caseys-at-wheatland',
		titStr : 'Casey’s in Wheatland, MO, near Lake Pomme de Terre'


	},

	{ // What: Place Cashew Head Row. Why: Cashew Express's page is indexed on its own, as a food truck near the lake. How: This pairs its path with its title, no footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places/cashew-express`,
		linStr : null,
		patStr : '/places/cashew-express',
		titStr : 'Cashew Express in Hermitage, MO | Menu & Hours'


	},

	{ // What: Place Crappie Hole Head Row. Why: Crappie Hole Bar & Grill's page is indexed on its own, as a bar and grill near the lake. How: This pairs its path with its title, no footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places/crappie-hole-bar-and-grill`,
		linStr : null,
		patStr : '/places/crappie-hole-bar-and-grill',
		titStr : 'Crappie Hole Bar & Grill in Hermitage, MO | Hours, Menu'


	},

	{ // What: Place Godfather's Head Row. Why: A chain's counter is still indexed here, as a guide entry rather than its menu. How: This pairs its path with its title, no footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places/godfathers-pizza-express`,
		linStr : null,
		patStr : '/places/godfathers-pizza-express',
		titStr : 'Godfather’s Pizza Express near Lake Pomme de Terre'


	},

	{ // What: Place Hermitage Coffee Shop Head Row. Why: Each place's own page is indexed on its own. How: This pairs its path with its title, no footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places/hermitage-coffee-shop`,
		linStr : null,
		patStr : '/places/hermitage-coffee-shop',
		titStr : 'Hermitage Coffee Shop in Hermitage, MO | Hours, Directions'


	},

	{ // What: Place Hickamo Head Row. Why: A place with a site of its own is still indexed here, as a guide entry rather than its menu. How: This pairs its path with its title, no footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places/hickamo-country-store-cafe`,
		linStr : null,
		patStr : '/places/hickamo-country-store-cafe',
		titStr : 'Hickamo Country Store Cafe near Lake Pomme de Terre'


	},

	{ // What: Place Hickory Pit BBQ Head Row. Why: Hickory Pit BBQ's page is indexed on its own, as a barbecue food truck near the lake. How: This pairs its path with its title, no footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places/hickory-pit-bbq`,
		linStr : null,
		patStr : '/places/hickory-pit-bbq',
		titStr : 'Hickory Pit BBQ, Urbana, MO | Barbecue Food Truck & Menu'


	},

	{ // What: Place Hickory Ridge Head Row. Why: A seasonal place's page is indexed with its own title. How: This pairs its path with its title, no footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places/hickory-ridge-hwy-83-resort-and-marina`,
		linStr : null,
		patStr : '/places/hickory-ridge-hwy-83-resort-and-marina',
		titStr : 'Hickory Ridge Hwy 83 Resort and Marina, Flemington, MO'


	},

	{ // What: Place Home Town Diner Head Row. Why: Each place's page is indexed with its own title. How: This pairs its path with its title, no footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places/home-town-diner`,
		linStr : null,
		patStr : '/places/home-town-diner',
		titStr : 'Home Town Diner in Hermitage, MO | Hours & Menu'


	},

	{ // What: Place Hot Jos Head Row. Why: Hot Jo's & Cold Mo's page is indexed on its own, as a coffee shop near the lake. How: This pairs its path with its title, no footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places/hot-jos-and-cold-mos`,
		linStr : null,
		patStr : '/places/hot-jos-and-cold-mos',
		titStr : 'Hot Jo’s & Cold Mo’s in Hermitage, MO | Menu & Hours'


	},

	{ // What: Place Hunt Alps Head Row. Why: A chain's counter is still indexed here, named for the store it's inside, since another counter may serve the same chain. How: This pairs its path with its title, no footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places/hunt-brothers-pizza-at-alps`,
		linStr : null,
		patStr : '/places/hunt-brothers-pizza-at-alps',
		titStr : 'Hunt Brothers Pizza at ALPS Foods near Pittsburg, MO'


	},

	{ // What: Place Hunt Bullseye Head Row. Why: The chain's second counter is indexed on its own, named for the gas station it's inside. How: This pairs its path with its title, no footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places/hunt-brothers-pizza-at-bullseye`,
		linStr : null,
		patStr : '/places/hunt-brothers-pizza-at-bullseye',
		titStr : 'Hunt Brothers Pizza at Bullseye in Pittsburg, MO'


	},

	{ // What: Place Latte-Da Head Row. Why: Latte-Da Coffee Co.'s page is indexed on its own, as a coffee trailer near the lake. How: This pairs its path with its title, no footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places/latte-da-coffee-co`,
		linStr : null,
		patStr : '/places/latte-da-coffee-co',
		titStr : 'Latte-Da Coffee Co. in Wheatland, MO | Coffee & Drinks'


	},

	{ // What: Place Marva-Lous Head Row. Why: Each place's page is indexed with its own title. How: This pairs its path with its title, no footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places/marva-lous-day-donuts`,
		linStr : null,
		patStr : '/places/marva-lous-day-donuts',
		titStr : 'Marva-Lous Day Donuts in Hermitage, MO | Hours & Menu'


	},

	{ // What: Place Memaw's Head Row. Why: Each place's page is indexed with its own title. How: This pairs its path with its title, no footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places/memaws-shake-shack`,
		linStr : null,
		patStr : '/places/memaws-shake-shack',
		titStr : 'Memaw’s Shake Shack in Hermitage, MO | Hours & Menu'


	},

	{ // What: Place Mike's Head Row. Why: Each place's page is indexed with its own title. How: This pairs its path with its title, no footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places/mikes-pomme-bbq`,
		linStr : null,
		patStr : '/places/mikes-pomme-bbq',
		titStr : 'Mike’s Pomme BBQ in Wheatland, MO | Menu & Directions'


	},

	{ // What: Place Mr. Ed's Head Row. Why: A place with a site of its own is still indexed here, as a guide entry rather than its menu. How: This pairs its path with its title, no footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places/mr-eds-drive-in`,
		linStr : null,
		patStr : '/places/mr-eds-drive-in',
		titStr : 'Mr. Ed’s Drive In, Urbana, MO, near Lake Pomme de Terre'


	},

	{ // What: Place Nemo Lanes Head Row. Why: A place with a site of its own is still indexed here, as a guide entry rather than its menu. How: This pairs its path with its title, no footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places/nemo-lanes-and-sports-bar-cafe`,
		linStr : null,
		patStr : '/places/nemo-lanes-and-sports-bar-cafe',
		titStr : 'Nemo Lanes Sports Bar & Cafe near Lake Pomme de Terre'


	},

	{ // What: Place Paulie D's Head Row. Why: A place with a site of its own is still indexed here, as a guide entry rather than its menu. How: This pairs its path with its title, no footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places/paulie-ds-pizza`,
		linStr : null,
		patStr : '/places/paulie-ds-pizza',
		titStr : 'Paulie D’s Pizza near Lake Pomme de Terre'


	},

	{ // What: Place Pete's Paradise Head Row. Why: Pete's Paradise's page is indexed on its own, as a bar and grill near the lake. How: This pairs its path with its title, no footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places/petes-paradise`,
		linStr : null,
		patStr : '/places/petes-paradise',
		titStr : 'Pete’s Paradise in Wheatland, MO | Hours & Menu'


	},

	{ // What: Place Pollo Loco Head Row. Why: Pollo Loco Mexican Restaurant's page is indexed on its own, as a Mexican restaurant near the lake. How: This pairs its path with its title, no footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places/pollo-loco-mexican-restaurant`,
		linStr : null,
		patStr : '/places/pollo-loco-mexican-restaurant',
		titStr : 'Pollo Loco Mexican Restaurant in Pittsburg, MO | Menu'


	},

	{ // What: Place Pomme de Ritas Head Row. Why: Pomme de Ritas' page is indexed on its own, as a Tex-Mex and barbecue place near the lake. How: This pairs its path with its title, no footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places/pomme-de-ritas`,
		linStr : null,
		patStr : '/places/pomme-de-ritas',
		titStr : 'Pomme de Ritas in Hermitage, MO | Hours & Menu'


	},

	{ // What: Place State Park Marina Head Row. Why: The State Park Marina's page is indexed on its own, as a seasonal grill on the lake. How: This pairs its path with its title, no footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places/pomme-de-terre-state-park-marina-store-and-grill`,
		linStr : null,
		patStr : '/places/pomme-de-terre-state-park-marina-store-and-grill',
		titStr : 'Pomme de Terre State Park Marina Grill | Pittsburg, MO'


	},

	{ // What: Place Pomme Haven Head Row. Why: Pomme Haven's page is indexed on its own, as a pizza and soft serve stop near the lake. How: This pairs its path with its title, no footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places/pomme-haven`,
		linStr : null,
		patStr : '/places/pomme-haven',
		titStr : 'Pomme Haven in Pittsburg, MO | Pizza, Wings & Soft Serve'


	},

	{ // What: Place Pretty Caffeinated Head Row. Why: Pretty Caffeinated Coffee Co.'s page is indexed on its own, as a coffee truck near the lake. How: This pairs its path with its title, no footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places/pretty-caffeinated-coffee-co`,
		linStr : null,
		patStr : '/places/pretty-caffeinated-coffee-co',
		titStr : 'Pretty Caffeinated Coffee Co. in Hermitage, MO | Coffee'


	},

	{ // What: Place Rural Sips And Dips Head Row. Why: Rural Sips & Dips' page is indexed on its own, as a drink and ice cream stop near the lake. How: This pairs its path with its title, no footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places/rural-sips-and-dips`,
		linStr : null,
		patStr : '/places/rural-sips-and-dips',
		titStr : 'Rural Sips & Dips in Preston, MO | Hours & Menu'


	},

	{ // What: Place The Harbor Head Row. Why: The Harbor's page is indexed on its own, as a restaurant and bar on the lake, while its own site keeps its menu. How: This pairs its path with its title, no footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places/the-harbor`,
		linStr : null,
		patStr : '/places/the-harbor',
		titStr : 'The Harbor on Lake Pomme de Terre near Hermitage, MO'


	},

	{ // What: Place The Preston Cafe Head Row. Why: The Preston Cafe's page is indexed on its own, as a diner near the lake. How: This pairs its path with its title, no footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places/the-preston-cafe`,
		linStr : null,
		patStr : '/places/the-preston-cafe',
		titStr : 'The Preston Cafe in Preston, MO | Hours & Menu'


	},

	{ // What: Place The Rustic Spoon Head Row. Why: The Rustic Spoon is unlisted, so its page still opens but stays out of search results. How: This pairs its path with its title, no footer link, and no canonical address.


		canStr : null,
		linStr : null,
		patStr : '/places/the-rustic-spoon',
		titStr : 'The Rustic Spoon in Weaubleau, MO, near Lake Pomme de Terre'


	},

	{ // What: Place Turn 1 Head Row. Why: Turn 1 Bar & Grill's page is indexed on its own, as a bar and grill near the lake. How: This pairs its path with its title, no footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }places/turn-1-bar-and-grill`,
		linStr : null,
		patStr : '/places/turn-1-bar-and-grill',
		titStr : 'Turn 1 Bar & Grill in Wheatland, MO | Hours & Menu'


	},

	{ // What: About Head Row. Why: The About page is indexed on its own. How: This pairs its path with its title, its footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }about`,
		linStr : 'About',
		patStr : '/about',
		titStr : 'About Lake Pomme de Terre Eats'


	},

	{ // What: Contact Head Row. Why: The Contact page is indexed on its own. How: This pairs its path with its title, its footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }contact`,
		linStr : 'Contact',
		patStr : '/contact',
		titStr : 'Contact Lake Pomme de Terre Eats'


	},

	{ // What: Privacy Head Row. Why: The Privacy page is indexed on its own. How: This pairs its path with its title, its footer link, and its canonical address.


		canStr : `${ LIV_URL_STR }privacy`,
		linStr : 'Privacy',
		patStr : '/privacy',
		titStr : 'Privacy | Lake Pomme de Terre Eats'


	},

	{ // What: Not Found Head Row. Why: Every unknown address shows the 404 page, which stays out of search. How: This pairs a missing path with its title, no footer link, and no canonical address.


		canStr : null,
		linStr : null,
		patStr : '/no-such-page',
		titStr : 'Page Not Found | Lake Pomme de Terre Eats'


	},

	{ // What: Unknown Place Head Row. Why: A place address whose slug has no page shows the 404 page, which stays out of search. How: This pairs a made-up place address with the 404 page's title, no footer link, and no canonical address.


		canStr : null,
		linStr : null,
		patStr : '/places/no-such-place',
		titStr : 'Page Not Found | Lake Pomme de Terre Eats'


	}


];

// #endregion PAG_HEA_ARR



// #region SOC_KEY_ARR

/**
 * SOC_KEY_ARR = Social Key Array
 *
 * @summary
 * Every Open Graph and Twitter tag key a complete social preview card needs,
 * per the social preview rule; twitter:site is left out, since the site has
 * no X account. Every row is one tag key the home page must carry, so no row
 * needs a comment of its own.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const SOC_KEY_ARR = [ // What: Social Key Array. Why: The social preview rule lists every tag a complete card needs. How: Each entry names one Open Graph or Twitter tag the page must carry.


	'og:description',
	'og:image',
	'og:image:alt',
	'og:image:height',
	'og:image:type',
	'og:image:width',
	'og:locale',
	'og:site_name',
	'og:title',
	'og:type',
	'og:url',
	'twitter:card',
	'twitter:description',
	'twitter:image',
	'twitter:image:alt',
	'twitter:title'


];

// #endregion SOC_KEY_ARR

// #endregion Constants



// #region Helpers

// #region heaCheFun

/**
 * heaCheFun = Head Check Function
 *
 * @summary
 * Checks that the page showing now has the head its row describes: its exact
 * title, no longer than 60 characters as the raw page writes it, exactly one
 * description, techgeek.dev as author, and one h1. A page with a canonical
 * address has that one canonical link, a description of 120 to 125
 * characters, and no robots tag; a page without one has a noindex robots tag
 * and no canonical link. Counting
 * the tags also catches a navigation that left the previous page's tags
 * behind.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param curPagObj - Current Page Object: The page to check.
 * @param heaRowObj - Head Row Object: The page's row from PAG_HEA_ARR.
 *
 * @returns A promise that settles once every check has passed, with no
 *          value.
 *
 * @example
 * ```ts
 * heaCheFun(page, PAG_HEA_ARR[0]) // => Promise<void>
 * ```
 *
*/

async function heaCheFun ( curPagObj : Page, heaRowObj : typeof PAG_HEA_ARR[ number ] ) : Promise< void > {


	await expect( curPagObj ).toHaveTitle( heaRowObj.titStr );                                               // What: Title Assertion. Why: Search listings and tabs name the page by its title. How: This waits for the page's own title.
	await expect( curPagObj.locator( 'meta[name="author"]' ) ).toHaveAttribute( 'content', 'techgeek.dev' ); // What: Author Assertion. Why: The site names techgeek.dev, which builds and runs the guide, as its author. How: This checks the author tag.
	await expect( curPagObj.locator( 'meta[name="description"]' ) ).toHaveCount( 1 );                        // What: Single Description Assertion. Why: Two descriptions leave search engines to guess. How: This checks there's exactly one, index.html's, on every page.
	await expect( curPagObj.getByRole( 'heading', { level : 1 } ) ).toHaveCount( 1 );                        // What: Single Heading Assertion. Why: One h1 tells search engines and screen readers what the page is about. How: This checks there's exactly one.

	expect( heaRowObj.titStr.replace( /&/g, '&amp;' ).replace( /'/g, '&#39;' ).length ).toBeLessThanOrEqual( 60 ); // What: Title Length Assertion. Why: Search listings and link cards cut long titles off, and a preview checker counts the title as the raw page writes it, where an ampersand takes five characters. How: This keeps it to 60 characters once escaped the way the build escapes it.



	if ( heaRowObj.canStr === null ) { // What: Noindex Page Branch. Why: The 404 page must stay out of search results. How: This checks for the noindex tag and the absence of the indexed pages' tags.


		await expect( curPagObj.locator( 'meta[name="robots"]' ) ).toHaveAttribute( 'content', 'noindex' ); // What: Noindex Assertion. Why: Search engines must leave the page out. How: This checks the one robots tag says noindex.
		await expect( curPagObj.locator( 'link[rel="canonical"]' ) ).toHaveCount( 0 );                      // What: No Canonical Assertion. Why: A page kept out of search has no use for a canonical address, and one left over from the previous page would contradict it. How: This checks there's none.


	}

	else { // What: Indexed Page Branch. Why: Home, Places, About, and Contact have to be findable and described. How: This checks their one description and canonical link, and that nothing keeps them out.


		const desConStr = await curPagObj.locator( 'meta[name="description"]' ).getAttribute( 'content' ) ?? ''; // What: Description Content String. Why: The description's length is checked against what listings show. How: This reads the one description's text.


		expect( desConStr.length ).toBeGreaterThanOrEqual( 120 ); // What: Description Minimum Assertion. Why: A summary that's too short wastes the space a listing gives it, and link preview checkers flag one under 120 characters. How: This checks it runs at least 120 characters.
		expect( desConStr.length ).toBeLessThanOrEqual( 125 );    // What: Description Maximum Assertion. Why: Phones cut a summary off around 125 characters. How: This checks it stays within that.

		await expect( curPagObj.locator( 'link[rel="canonical"]' ) ).toHaveCount( 1 );                            // What: Single Canonical Assertion. Why: Two canonical links leave search engines to guess. How: This checks there's exactly one.
		await expect( curPagObj.locator( 'link[rel="canonical"]' ) ).toHaveAttribute( 'href', heaRowObj.canStr ); // What: Canonical Assertion. Why: Every address Netlify serves the page at should count as its live one. How: This checks the canonical link names it.
		await expect( curPagObj.locator( 'meta[name="robots"]' ) ).toHaveCount( 0 );                              // What: Indexable Assertion. Why: The page has to stay findable. How: This checks it carries no robots tag that could keep it out.


	}


}

// #endregion heaCheFun

// #endregion Helpers



// #region Module Init

for ( const heaRowObj of PAG_HEA_ARR ) { // What: Page Head Loop. Why: Every page's head is checked when it's loaded directly, as a search engine loads it. How: This declares one test per page.


	test( `${ heaRowObj.patStr } has the right head`, async ( { page : curPagObj } ) => { // What: Page Head Test. Why: Each page should say what it is and whether it belongs in search results. How: This loads the page and checks its head.


		await curPagObj.goto( heaRowObj.patStr ); // What: Page Open Call. Why: The check starts on its page. How: This loads it.

		await heaCheFun( curPagObj, heaRowObj ); // What: Head Check Call. Why: The page's head is checked against its row. How: This runs every head check.


	} );


}



test( 'moving between pages swaps their head tags', async ( { page : curPagObj } ) => { // What: Navigation Head Test. Why: React adds and removes each page's tags as visitors move around, and a leftover description or canonical link would mislabel the next page. How: This walks from Home through Places and About to Contact and back to Home by the footer's links, checking each head and that the three pages' descriptions differ.


	await curPagObj.goto( '/' ); // What: Home Open Call. Why: The walk starts on the home page. How: This loads the root path.

	await heaCheFun( curPagObj, PAG_HEA_ARR[ 0 ] ); // What: Home Head Check. Why: The walk starts from a known head. How: This checks Home's.



	const desTexArr : string[] = []; // What: Description Text Array. Why: The pages' own descriptions are compared once the walk ends. How: This starts empty and gains each page's description.


	for ( const heaRowObj of PAG_HEA_ARR.filter( ( heaFilObj ) => heaFilObj.linStr !== null ).slice( 1 ) ) { // What: Footer Walk Loop. Why: Each page should take over the head from the one before. How: This follows the footer's link to each page after Home whose row names one, Places, About, and Contact, in turn.


		await curPagObj.getByRole( 'navigation', { name : 'Footer' } ).getByRole( 'link', { exact : true, name : heaRowObj.linStr! } ).click(); // What: Footer Link Click. Why: Visitors move between pages without reloading. How: This clicks the footer link the page's row names. // What: Non-Null Note. Why: A row can carry null for a page the footer doesn't link to. How: The loop walks only the rows that name a footer link.

		await expect( curPagObj ).toHaveURL( heaRowObj.patStr ); // What: Destination Assertion. Why: The head is only checked once the new page shows. How: This waits for the address to change.

		await heaCheFun( curPagObj, heaRowObj ); // What: Page Head Check. Why: The previous page's tags must be gone and this page's in place. How: This checks its head.

		await expect( curPagObj.locator( 'meta[name="description"]' ) ).not.toHaveAttribute( 'content', HOM_DES_STR ); // What: Own Description Assertion. Why: Each page should describe itself, not repeat the home page. How: This checks the description changed.

		desTexArr.push( await curPagObj.locator( 'meta[name="description"]' ).getAttribute( 'content' ) ?? '' ); // What: Description Text Push. Why: The pages' descriptions are compared once the walk ends. How: This records this page's description.


	}



	expect( new Set( desTexArr ).size ).toBe( desTexArr.length ); // What: Distinct Descriptions Assertion. Why: Two pages sharing a description would compete for the same search listing. How: This checks every page the walk reached had a description of its own.

	await curPagObj.getByRole( 'navigation', { name : 'Footer' } ).getByRole( 'link', { exact : true, name : 'Home' } ).click(); // What: Home Link Click. Why: Leaving a page with its own description has to put index.html's title and description back. How: This clicks the footer's "Home" link from Contact.

	await expect( curPagObj ).toHaveURL( '/' ); // What: Home Destination Assertion. Why: The head is only checked once Home shows. How: This waits for the address to change.

	await heaCheFun( curPagObj, PAG_HEA_ARR[ 0 ] ); // What: Home Return Head Check. Why: A page that failed to restore index.html's tags would leave Home labelled as Contact. How: This checks Home's head again.

	await expect( curPagObj.locator( 'meta[name="description"]' ) ).toHaveAttribute( 'content', HOM_DES_STR ); // What: Home Description Assertion. Why: Home's description is index.html's own, which Contact's swap has to hand back. How: This checks the description is the home page's again.


} );



test( 'the structured data describes the guide and matches the pages', async ( { page : curPagObj } ) => { // What: Structured Data Test. Why: Search engines may show the guide's details from the JSON-LD, so its name, address, and email have to match what the pages show, and it mustn't claim anything about a place to eat. How: This reads the data and checks the organization, the site, the lake, and the kinds of node it holds, then finds its email on the Contact page.


	await curPagObj.goto( '/' ); // What: Home Open Call. Why: The data ships in the page every route shares. How: This loads the home page.


	const ldjTexStr = await curPagObj.locator( 'script[type="application/ld+json"]' ).textContent() ?? '{}'; // What: Linked-Data-JSON Text String. Why: The data is checked as the page serves it. How: This reads the script's text.

	type LdjNodTyp = { '@id'? : string, '@type'? : string, about? : { '@id' : string }, address? : { addressRegion? : string }, areaServed? : { '@id' : string }, description? : string, email? : string, name? : string, publisher? : { '@id' : string }, url? : string }; // What: Linked-Data-JSON Node Type. Why: The checks read a handful of each node's fields. How: This types the fields they use.

	const ldjGraArr : LdjNodTyp[] = JSON.parse( ldjTexStr )[ '@graph' ] ?? []; // What: Linked-Data-JSON Graph Array. Why: The organization, the site, and the lake are separate nodes, each checked on its own. How: This parses the text and reads its graph.

	const lakNodObj = ldjGraArr.find( ( graNodObj ) => graNodObj[ '@type' ] === 'LakeBodyOfWater' ) ?? {}; // What: Lake Node Object. Why: The lake's details are checked together. How: This finds its node, or an empty object.
	const orgNodObj = ldjGraArr.find( ( graNodObj ) => graNodObj[ '@type' ] === 'Organization' ) ?? {};    // What: Organization Node Object. Why: The guide's details are checked together. How: This finds its node, or an empty object.
	const webNodObj = ldjGraArr.find( ( graNodObj ) => graNodObj[ '@type' ] === 'WebSite' ) ?? {};         // What: WebSite Node Object. Why: This site's details are checked together. How: This finds its node, or an empty object.


	expect( ldjGraArr.map( ( graNodObj ) => graNodObj[ '@type' ] ).sort() ).toEqual( [ 'LakeBodyOfWater', 'Organization', 'WebSite' ] );                                                 // What: Node Kinds Assertion. Why: The data mustn't describe a place to eat, since the listings are unverified and the shared page shows none. How: This checks the graph holds the three nodes and nothing else.
	expect( [ orgNodObj.name, orgNodObj.url, webNodObj.name, webNodObj.url ] ).toEqual( [ 'Lake Pomme de Terre Eats', LIV_URL_STR, 'Lake Pomme de Terre Eats', LIV_URL_STR ] );          // What: Organization And Site Assertion. Why: Both nodes describe the guide at its live address. How: This checks both nodes' names and addresses.
	expect( [ webNodObj.publisher?.[ '@id' ], webNodObj.about?.[ '@id' ], orgNodObj.areaServed?.[ '@id' ] ] ).toEqual( [ orgNodObj[ '@id' ], lakNodObj[ '@id' ], lakNodObj[ '@id' ] ] ); // What: Node Links Assertion. Why: Search engines join the nodes by their IDs. How: This checks the site names the organization as its publisher and the lake as its subject, and the organization serves the lake.
	expect( [ lakNodObj.name, lakNodObj.address?.addressRegion ] ).toEqual( [ 'Lake Pomme de Terre', 'MO' ] );                                                                           // What: Lake Assertion. Why: The lake and its state are what tie the guide to searches nearby. How: This checks the lake's name and region.
	expect( webNodObj.description ).toBe( HOM_DES_STR ); // What: Site Description Assertion. Why: The data should sum the site up the way its search listing does. How: This checks it matches the home page's description.

	await expect( curPagObj.getByRole( 'contentinfo' ) ).toContainText( 'Lake Pomme de Terre in southwest Missouri' ); // What: Region Shown Assertion. Why: The data may only say what the page shows, and it places the lake in Missouri. How: This checks the footer's tagline names the lake and its state.

	await curPagObj.goto( '/contact' ); // What: Contact Open Call. Why: The data's email has to be the one the Contact page offers. How: This loads it.

	await expect( curPagObj.locator( `a[href="mailto:${ orgNodObj.email }"]` ).first() ).toBeAttached(); // What: Email Shown Assertion. Why: The email in the data has to be one the site offers. How: This checks the Contact page links to it.


} );



test( "a place's page takes over the head from the listing and hands it back to Home", async ( { page : curPagObj } ) => { // What: Place Navigation Head Test. Why: A place's page is reached by its card's link rather than the footer, and a leftover title, description, or canonical link would mislabel it or the page after it. How: This opens 254 Cafe's page from its card on the listing, checks its head, then follows the bar's brand link home and checks Home's head is back.


	await curPagObj.goto( '/places' ); // What: Listing Open Call. Why: The walk starts where a place's card links to its page. How: This loads the listing.

	await curPagObj.evaluate( () => document.fonts.ready ); // What: Fonts Ready Wait. Why: A click can miss a link that a late web font moves. How: This waits until the fonts the page uses have loaded.

	await curPagObj.getByRole( 'link', { exact : true, name : 'Menu and hours for 254 Cafe' } ).click(); // What: Card Link Click. Why: Visitors reach a place's page from its card without reloading. How: This clicks the card's "Menu and hours" link.

	await expect( curPagObj ).toHaveURL( '/places/254-cafe' ); // What: Place Destination Assertion. Why: The head is only checked once the place's page shows. How: This waits for the address to change.

	await heaCheFun( curPagObj, PAG_HEA_ARR[ 2 ] ); // What: Place Head Check. Why: The listing's tags must be gone and the place's in place. How: This checks the head against 254 Cafe's row.

	await curPagObj.getByRole( 'banner' ).getByRole( 'link', { exact : true, name : 'Lake Pomme de Terre Eats' } ).click(); // What: Brand Link Click. Why: Leaving a place's page has to put index.html's title and description back. How: This clicks the bar's brand link, which leads home.

	await expect( curPagObj ).toHaveURL( '/' ); // What: Home Destination Assertion. Why: The head is only checked once Home shows. How: This waits for the address to change.

	await heaCheFun( curPagObj, PAG_HEA_ARR[ 0 ] ); // What: Home Head Check. Why: A page that failed to restore index.html's tags would leave Home labelled as the place. How: This checks Home's head.

	await expect( curPagObj.locator( 'meta[name="description"]' ) ).toHaveAttribute( 'content', HOM_DES_STR );  // What: Home Description Assertion. Why: Home's description is index.html's own, which the place's swap has to hand back. How: This checks the description is the home page's again.
	await expect( curPagObj.locator( 'script[type="application/ld+json"]' ) ).toHaveCount( 1 );                 // What: Single Data Script Assertion. Why: The place's Restaurant data mustn't follow the visitor onto another page. How: This checks only index.html's data script is left.


} );



test( "a place's structured data describes it as a restaurant and matches its page", async ( { page : curPagObj } ) => { // What: Place Structured Data Test. Why: Search engines may show a place's name, address, phone number, and hours from its JSON-LD, so each has to match what its page shows. How: This reads the Restaurant data on 254 Cafe's page and finds its name, address, phone number, hours, and Facebook page on the page.


	await curPagObj.goto( '/places/254-cafe' ); // What: Place Open Call. Why: A place's data ships with its own page. How: This loads 254 Cafe's page.

	await expect( curPagObj.locator( 'script[type="application/ld+json"]' ) ).toHaveCount( 2 ); // What: Data Scripts Assertion. Why: The place's page carries index.html's data about the guide and its own about the place. How: This waits for both scripts.


	type HouSpeTyp = { closes : string, dayOfWeek : string[], opens : string }; // What: Hours Specification Type. Why: The check reads each run of opening hours. How: This types a run's days and its opening and closing times.
	type ResNodTyp = { '@type'? : string, address? : { addressLocality : string, addressRegion : string, postalCode : string, streetAddress : string }, hasMenu? : string, name? : string, openingHoursSpecification? : HouSpeTyp[], sameAs? : string[], telephone? : string, url? : string }; // What: Restaurant Node Type. Why: The checks read a handful of the place's fields. How: This types the fields they use.

	const ldjTexArr = await curPagObj.locator( 'script[type="application/ld+json"]' ).allTextContents();                                                          // What: Linked-Data-JSON Text Array. Why: The page holds two data scripts, and the place's has to be told from the guide's. How: This reads every data script's text.
	const resNodObj = ldjTexArr.map( ( ldjTexStr ) : ResNodTyp => JSON.parse( ldjTexStr ) ).find( ( ldjNodObj ) => ldjNodObj[ '@type' ] === 'Restaurant' ) ?? {}; // What: Restaurant Node Object. Why: The place's details are checked together. How: This parses each script and finds the one whose type is Restaurant, or an empty object.



	const timLabFun = ( timValStr : string ) => `${ Number( timValStr.slice( 0, 2 ) ) % 12 || 12 }${ timValStr.endsWith( ':00' ) ? '' : timValStr.slice( 2 ) } ${ Number( timValStr.slice( 0, 2 ) ) < 12 ? 'am' : 'pm' }`; // What: Time Label Function. Why: The data gives its times on the 24-hour clock, while the page shows them on the 12-hour one. How: This turns a time such as 15:00 into "3 pm", keeping any minutes.


	const houRowArr = ( resNodObj.openingHoursSpecification ?? [] ).map( ( houSpeObj ) => [ [ ...new Set( [ houSpeObj.dayOfWeek[ 0 ], houSpeObj.dayOfWeek[ houSpeObj.dayOfWeek.length - 1 ] ] ) ].join( ' to ' ), `${ timLabFun( houSpeObj.opens ) } to ${ timLabFun( houSpeObj.closes ) }` ] ); // What: Hours Row Array. Why: The page shows each run of hours as its first and last day beside its opening and closing times. How: This words each run of the data the way the page does.
	const adrNodObj = resNodObj.address; // What: Address Node Object. Why: The address's parts are checked against the line the page shows. How: This reads the data's postal address.


	expect( [ resNodObj.url, resNodObj.hasMenu ] ).toEqual( [ PAG_HEA_ARR[ 2 ].canStr, `${ PAG_HEA_ARR[ 2 ].canStr }#menu` ] ); // What: Address And Menu Assertion. Why: The data should name the page's canonical address and the menu on it. How: This checks its URL against 254 Cafe's row and its menu against that page's Menu section.
	expect( houRowArr.length ).toBeGreaterThan( 0 );                                                                            // What: Hours Present Assertion. Why: Data with no hours would pass the row checks below without checking anything. How: This checks the data holds at least one run of hours.

	await expect( curPagObj.getByRole( 'heading', { level : 1 } ) ).toHaveText( resNodObj.name ?? '' );                                                                                        // What: Name Shown Assertion. Why: The data's name has to be the one the page shows. How: This checks the page's h1 against it.
	await expect( curPagObj.getByRole( 'main' ) ).toContainText( `${ adrNodObj?.streetAddress }, ${ adrNodObj?.addressLocality }, ${ adrNodObj?.addressRegion } ${ adrNodObj?.postalCode }` ); // What: Address Shown Assertion. Why: The data's street address, town, state, and ZIP code have to be the ones the page shows. How: This finds the address line built from the four in the page's content.
	await expect( curPagObj.locator( `main a[href="tel:${ resNodObj.telephone?.replace( /-/g, '' ) }"]` ).first() ).toContainText( resNodObj.telephone?.replace( '+1-', '' ) ?? '' );          // What: Telephone Shown Assertion. Why: The data's phone number has to be the one the page shows and calls. How: This finds the page's first link that calls the number and checks its words show the number without the country code.
	await expect( curPagObj.locator( `main a[href="${ resNodObj.sameAs?.[ 0 ] }"]` ).first() ).toBeVisible();                                                                                  // What: Facebook Shown Assertion. Why: The data's sameAs has to be a page the place's page links to. How: This finds a link in the page's content that leads to its first entry.


	for ( const [ dayLabStr, timLabStr ] of houRowArr ) { // What: Hours Row Loop. Why: Each run of hours in the data has to be on the page. How: This looks for each run's days and times on the page.


		await expect( curPagObj.getByRole( 'main' ) ).toContainText( dayLabStr ); // What: Days Shown Assertion. Why: The data's days have to be ones the page shows. How: This finds the run's days in the page's content.
		await expect( curPagObj.getByRole( 'main' ) ).toContainText( timLabStr ); // What: Times Shown Assertion. Why: The data's times have to be ones the page shows. How: This finds the run's times in the page's content.


	}


} );



test( 'a place with a site of its own names that site as its official address and sends visitors there', async ( { page : curPagObj } ) => { // What: Own Site Data Test. Why: The guide shouldn't compete with a place's own site in search, so its data has to point at that site and its page has to send visitors there. How: This reads the place's Restaurant data and checks its address and menu are the place's own pages, which the page's buttons open.


	await curPagObj.goto( '/places/hickamo-country-store-cafe' ); // What: Place Open Call. Why: A place's data ships with its own page. How: This loads Hickamo Country Store Cafe's page.

	await expect( curPagObj.locator( 'script[type="application/ld+json"]' ) ).toHaveCount( 2 ); // What: Data Scripts Assertion. Why: The place's data is checked once it's in the page. How: This waits for the guide's script and the place's.


	type ResNodTyp = { '@type'? : string, hasMenu? : string, url? : string }; // What: Restaurant Node Type. Why: The check reads the data's address and menu. How: This types those two fields.

	const ldjTexArr = await curPagObj.locator( 'script[type="application/ld+json"]' ).allTextContents();                                                          // What: Linked-Data-JSON Text Array. Why: The place's data is one of two scripts. How: This reads both scripts' text.
	const resNodObj = ldjTexArr.map( ( ldjTexStr ) : ResNodTyp => JSON.parse( ldjTexStr ) ).find( ( ldjNodObj ) => ldjNodObj[ '@type' ] === 'Restaurant' ) ?? {}; // What: Restaurant Node Object. Why: The place's address and menu are checked together. How: This parses each script and keeps the restaurant.


	expect( [ resNodObj.url, resNodObj.hasMenu ] ).toEqual( [ 'https://www.hickamo.com/cafe', 'https://www.hickamo.com/cafe' ] ); // What: Own Site Assertion. Why: The data should send search engines to the place's own cafe page, not to this guide. How: This checks the address and menu both name it.


	await expect( curPagObj.getByRole( 'link', { name : /^Visit their website/ } ) ).toHaveAttribute( 'href', resNodObj.url ?? '' );  // What: Website Button Assertion. Why: The hero's main action should open the place's own site. How: This checks the button's address is the data's.
	await expect( curPagObj.getByRole( 'link', { name : /^See their full menu/ } ) ).toHaveAttribute( 'href', resNodObj.hasMenu ?? '' ); // What: Menu Link Assertion. Why: The page sends visitors to the full menu rather than copying it. How: This checks the link's address is the data's menu.


} );



test( 'the raw page carries the home title and description for script-free readers', async ( { request : reqConObj } ) => { // What: Raw Head Test. Why: Link checkers and many crawlers read the page without running the site's script, so the title and description have to be in index.html itself. How: This fetches the built root as raw HTML and checks both.


	const rawHtmStr = await ( await reqConObj.get( `${ PRE_URL_STR }/` ) ).text();                        // What: Raw HTML String. Why: The page is read the way a script-free reader reads what ships. How: This fetches the built root's HTML without a browser.
	const titTexStr = rawHtmStr.match( /<title>([^<]*)<\/title>/ )?.[ 1 ].replace( /&amp;/g, '&' ) ?? ''; // What: Title Text String. Why: The raw title is checked as written. How: This reads the title element's text and decodes its ampersand.


	expect( titTexStr ).toBe( PAG_HEA_ARR[ 0 ].titStr );                                       // What: Raw Title Assertion. Why: The raw page should name the home page in full, not the bare site name. How: This checks it matches the home page's title.
	expect( titTexStr.length ).toBeGreaterThanOrEqual( 50 );                                   // What: Raw Title Length Assertion. Why: The raw page should carry a full title, not a short fragment such as the bare site name. How: This checks it runs at least 50 characters.
	expect( rawHtmStr ).toContain( `<meta name='description' content='${ HOM_DES_STR }' />` ); // What: Raw Description Assertion. Why: Checkers and crawlers without the script need a description to show. How: This checks the raw page carries the home page's.


} );



test( 'robots.txt welcomes crawlers and names the sitemap', async ( { request : reqConObj } ) => { // What: Robots File Test. Why: Crawlers read robots.txt before anything else. How: This fetches it and checks its rules and sitemap line.


	const robTexStr = await ( await reqConObj.get( '/robots.txt' ) ).text(); // What: Robots Text String. Why: The file's rules are checked as served. How: This fetches and reads it.


	expect( robTexStr ).toContain( 'User-agent: *\nAllow: /' );              // What: Allow All Assertion. Why: Every crawler may read the site, since the unwanted pages keep themselves out with noindex. How: This checks the one rule group.
	expect( robTexStr ).toContain( `Sitemap: ${ LIV_URL_STR }sitemap.xml` ); // What: Sitemap Line Assertion. Why: Crawlers find the sitemap from this line. How: This checks it names the live sitemap.


} );



test( 'the sitemap lists every indexed page', async ( { request : reqConObj } ) => { // What: Sitemap Test. Why: The sitemap should list exactly the indexed pages, by their canonical addresses. How: This fetches it and compares its addresses with the indexed rows.


	const sitXmlStr = await ( await reqConObj.get( '/sitemap.xml' ) ).text(); // What: Sitemap XML String. Why: The file's addresses are checked as served. How: This fetches and reads it.


	expect( [ ...sitXmlStr.matchAll( /<loc>([^<]+)<\/loc>/g ) ].map( ( locMatArr ) => locMatArr[ 1 ] ) ).toEqual( PAG_HEA_ARR.filter( ( heaRowObj ) => heaRowObj.canStr !== null ).map( ( heaRowObj ) => heaRowObj.canStr ) ); // What: Indexed Pages Assertion. Why: Listing a noindex page would contradict it, and missing an indexed page slows its discovery. How: This checks the sitemap's addresses equal the indexed pages' canonical addresses, in order.


} );



test( 'an unlisted place keeps its page but shows nowhere a visitor browses', async ( { page : curPagObj, request : reqConObj } ) => { // What: Unlisted Place Test. Why: A place outside the guide's area for now should keep a working page without the guide sending anyone to it. How: This opens the listing and the raw page for each unlisted place and checks what each one holds.


	const unlPlaArr = PLA_REC_ARR.filter( ( plaRecObj ) => plaRecObj.unlBoo ); // What: Unlisted Place Array. Why: The table says which places are unlisted. How: This keeps its marked rows.


	await curPagObj.goto( '/places' ); // What: Listing Navigation. Why: The listing holds every listed place's card, and the footer every town. How: This opens it with nothing chosen.

	await expect( curPagObj.getByRole( 'status' ) ).toHaveText( `Showing all ${ LIS_PLA_ARR.length } places` ); // What: Listed Count Assertion. Why: The count should leave unlisted places out. How: This checks the status region's words.



	for ( const plaRecObj of unlPlaArr ) { // What: Unlisted Place Loop. Why: Every unlisted place has to stay out of the listing and keep its page. How: This checks them in turn.


		const isaTowBoo = LIS_PLA_ARR.some( ( lisRecObj ) => lisRecObj.towStr === plaRecObj.towStr ); // What: Is-A Town Boolean. Why: A town stays in the guide while another listed place is in it. How: This is true when one is.
		const rawPagStr = await ( await reqConObj.get( `/places/${ plaRecObj.sluStr }` ) ).text();    // What: Raw Page String. Why: A shared link to the place should still show its own preview. How: This fetches its page without running the site's script.


		await expect( curPagObj.locator( `a[href="/places/${ plaRecObj.sluStr }"]` ) ).toHaveCount( 0 );                // What: No Card Assertion. Why: The listing shouldn't lead to an unlisted place. How: This checks nothing on the page links to it.
		await expect( curPagObj.locator( 'option', { hasText : plaRecObj.towStr } ) ).toHaveCount( isaTowBoo ? 2 : 0 ); // What: Town Option Assertion. Why: A town with only unlisted places isn't one the guide covers. How: This checks the two town menus name it only when a listed place is there.

		expect( rawPagStr ).toContain( `/previews/${ plaRecObj.sluStr }.jpg` ); // What: Raw Preview Assertion. Why: The page still works on its own. How: This checks its raw tags name its own card.


	}


} );



test( 'llms.txt sums up the guide and links every indexed page', async ( { request : reqConObj } ) => { // What: AI Summary Test. Why: AI assistants read llms.txt to learn what the guide holds, and a page it leaves out goes unread. How: This fetches the built file and checks its title line and that it links every indexed page by its canonical address.


	const llmTexStr = await ( await reqConObj.get( `${ PRE_URL_STR }/llms.txt` ) ).text(); // What: Large Language Model Text String. Why: The file is written by the build, so it's read from what ships. How: This fetches it from the preview server.


	expect( llmTexStr.startsWith( '# Lake Pomme de Terre Eats\n' ) ).toBe( true ); // What: Title Line Assertion. Why: The file's format asks for one top heading naming the site. How: This checks the file opens with it.
	expect( [ ...llmTexStr.matchAll( /\]\(([^)]+)\)/g ) ].map( ( linMatArr ) => linMatArr[ 1 ] ).sort() ).toEqual( PAG_HEA_ARR.flatMap( ( heaRowObj ) => heaRowObj.canStr ?? [] ).sort() ); // What: Linked Pages Assertion. Why: Every indexed page should be listed, and nothing else. How: This checks the file's links equal the indexed pages' canonical addresses, sorted, since the file groups its pages differently from the table.


} );



test( 'the social preview tags are complete in the raw page', async ( { page : curPagObj, request : reqConObj } ) => { // What: Social Tags Test. Why: A link shared anywhere should show a full card that matches the page, and link scrapers read the raw page without running the site's script. How: This fetches the built root as raw HTML and checks every required social tag carries content, its card kinds, its absolute URLs, its image's type and size, and its copy against the loaded home page's title and description, then the theme color.


	await curPagObj.goto( '/' ); // What: Home Load Call. Why: The cards' copy is compared with the title and description the home page shows. How: This opens the home page.


	const rawHtmStr = await ( await reqConObj.get( `${ PRE_URL_STR }/` ) ).text(); // What: Raw HTML String. Why: The tags are read the way a link scraper reads what ships. How: This fetches the built root's HTML without a browser.
	const socTagArr = [ ...rawHtmStr.matchAll( /<meta\s+(?:property|name)=(['"])((?:og|twitter):[^'"]+)\1\s+content=(['"])(.*?)\3/g ) ].map( ( tagMatArr ) => [ tagMatArr[ 2 ], tagMatArr[ 4 ] ] ); // What: Social Tag Array. Why: The social tags are read by key and value. How: This reads each raw Open Graph and Twitter meta tag as a key and content pair, whichever quotes its attributes use.
	const socTagObj = Object.fromEntries( socTagArr );                             // What: Social Tag Object. Why: Tags are easier to check by key. How: This turns the pairs into an object.


	expect( SOC_KEY_ARR.filter( ( socKeyStr ) => !socTagObj[ socKeyStr ] ) ).toEqual( [] ); // What: Complete Tags Assertion. Why: A missing or empty tag leaves part of the card blank. How: This lists every required key that's absent or has empty content, allowing optional extras, so a failure names each one.
	expect( [ socTagObj[ 'og:type' ], socTagObj[ 'twitter:card' ] ] ).toEqual( [ 'website', 'summary_large_image' ] );                                                                             // What: Card Kinds Assertion. Why: The social preview rule names a website and the large image card. How: This checks og:type and twitter:card carry those values.
	expect( [ socTagObj[ 'og:image' ], socTagObj[ 'og:url' ], socTagObj[ 'twitter:image' ] ] ).toEqual( [ `${ LIV_URL_STR }og-image.png`, LIV_URL_STR, `${ LIV_URL_STR }og-image.png` ] );         // What: Absolute URLs Assertion. Why: Scrapers can't resolve a relative address. How: This checks each URL tag names the live https address.
	expect( [ socTagObj[ 'og:image:type' ], socTagObj[ 'og:image:width' ], socTagObj[ 'og:image:height' ] ] ).toEqual( [ 'image/png', '1200', '630' ] );                                           // What: Image Facts Assertion. Why: The tags have to describe the file they point at. How: This checks the type and size they give.
	expect( [ socTagObj[ 'og:title' ], socTagObj[ 'twitter:title' ] ] ).toEqual( [ await curPagObj.title(), await curPagObj.title() ] );                                                           // What: Title Match Assertion. Why: A card should name the page the way its tab does. How: This checks both card titles match the page title.
	expect( [ socTagObj[ 'og:description' ], socTagObj[ 'twitter:description' ] ] ).toEqual( Array( 2 ).fill( await curPagObj.locator( 'meta[name="description"]' ).getAttribute( 'content' ) ) ); // What: Description Match Assertion. Why: A card should sum the page up the way its search listing does. How: This checks both card descriptions match the page's description.

	await expect( curPagObj.locator( 'meta[name="theme-color"]' ) ).toHaveAttribute( 'content', '#12355b' ); // What: Theme Color Assertion. Why: Discord edges its link previews in the theme color, and mobile browsers tint around the page with it. How: This checks the tag index.html sets carries the lake navy.


} );



test( 'the social preview image is a 1,200x630 PNG under 300 KB', async ( { request : reqConObj } ) => { // What: Preview Image Test. Why: The social tags promise a 1,200x630 card small enough for WhatsApp. How: This fetches the image, checks its byte count, and reads its size from the PNG's header.


	const imaResObj = await reqConObj.get( '/og-image.png' ); // What: Image Response Object. Why: The image has to exist where the tags point. How: This fetches it from the site.
	const pngBufObj = await imaResObj.body();                 // What: PNG Buffer Object. Why: The image's size is written in its header. How: This reads the response bytes.


	expect( imaResObj.headers()[ 'content-type' ] ).toBe( 'image/png' );                               // What: PNG Type Assertion. Why: The tags promise a PNG. How: This checks the served type.
	expect( pngBufObj.length ).toBeLessThan( 300 * 1024 );                                             // What: PNG Bytes Assertion. Why: Site owners widely report WhatsApp dropping a preview image of 300 KB or more, so the social preview rule keeps it under that. How: This checks the file's byte count.
	expect( [ pngBufObj.readUInt32BE( 16 ), pngBufObj.readUInt32BE( 20 ) ] ).toEqual( [ 1200, 630 ] ); // What: PNG Size Assertion. Why: The tags promise 1,200 by 630 pixels. How: This reads the width and height the PNG's header chunk stores.


} );



for ( const pagHeaObj of PAG_HEA_ARR.filter( ( pagCurObj ) => pagCurObj.patStr.startsWith( '/places/' ) && pagCurObj.canStr ) ) { // What: Place Preview Loop. Why: Every place's page needs its own link preview, read from its raw page, while an address with no place behind it shows the 404 page. How: This declares one test per indexed place page in the table, those with a canonical address.


	const sluKeyStr = pagHeaObj.patStr.slice( '/places/'.length ); // What: Slug Key String. Why: The place's card is named for its slug. How: This reads the slug from the page's path.


	test( `${ pagHeaObj.patStr } raw page carries its own link preview`, async ( { page : curPagObj, request : reqConObj } ) => { // What: Place Preview Test. Why: Link scrapers never run the site's script, so the raw page alone decides the card a shared place shows. How: This fetches the place's built page without a browser and checks its title, its summary against the loaded page's description, its address, and its image tags, then checks the image itself.


		await curPagObj.goto( pagHeaObj.patStr ); // What: Place Load Call. Why: The raw page's summary is compared with the description the page itself sets. How: This opens the place's page.


		const rawHtmStr = await ( await reqConObj.get( `${ PRE_URL_STR }${ pagHeaObj.patStr }` ) ).text();                                                                                                   // What: Raw HTML String. Why: The tags are read the way a link scraper reads what ships. How: This fetches the place's built page without a browser.
		const decTexFun = ( rawTexStr : string ) : string => rawTexStr.replace( /&#39;/g, "'" ).replace( /&amp;/g, '&' );                                                                                    // What: Decode Text Function. Why: The raw tags escape the characters that would break them. How: This turns the escapes back into text.
		const socTagObj = Object.fromEntries( [ ...rawHtmStr.matchAll( /<meta\s+(?:property|name)='([^']+)'\s+content='([^']*)'/g ) ].map( ( tagMatArr ) => [ tagMatArr[ 1 ], decTexFun( tagMatArr[ 2 ] ) ] ) ); // What: Social Tag Object. Why: The tags are checked by key. How: This reads each raw meta tag as a key and its decoded content.
		const titTexStr = decTexFun( rawHtmStr.match( /<title>([^<]*)<\/title>/ )?.[ 1 ] ?? '' );                                                                                                          // What: Title Text String. Why: The raw title names the place for scrapers. How: This reads and decodes it.
		const desTexStr = await curPagObj.locator( 'meta[name="description"]' ).getAttribute( 'content' );                                                                                                  // What: Description Text String. Why: The preview's summary should match the place's search description. How: This reads the description the loaded page sets.
		const imaUrlStr = `${ LIV_URL_STR }previews/${ sluKeyStr }.jpg`;                                                                                                                                     // What: Image URL String. Why: Each place shows its own card. How: This is its card's absolute address.


		expect( SOC_KEY_ARR.filter( ( socKeyStr ) => !socTagObj[ socKeyStr ] ) ).toEqual( [] );                                                                                                      // What: Complete Tags Assertion. Why: A missing or empty tag leaves part of the card blank. How: This lists every required key that's absent or empty.
		expect( [ titTexStr, socTagObj[ 'og:title' ], socTagObj[ 'twitter:title' ] ] ).toEqual( Array( 3 ).fill( pagHeaObj.titStr ) );                                                               // What: Title Assertion. Why: The raw title and both card titles should name the place as its tab does. How: This checks all three against the page's title.
		expect( [ socTagObj.description, socTagObj[ 'og:description' ], socTagObj[ 'twitter:description' ] ] ).toEqual( Array( 3 ).fill( desTexStr ) );                                              // What: Description Assertion. Why: The raw summaries should match the place's search description. How: This checks all three against the loaded page's.
		expect( [ socTagObj[ 'og:url' ], socTagObj[ 'og:image' ], socTagObj[ 'twitter:image' ] ] ).toEqual( [ pagHeaObj.canStr, imaUrlStr, imaUrlStr ] );                                           // What: Address Assertion. Why: The preview has to point at the place's page and its own card. How: This checks the page address and both image addresses.
		expect( [ socTagObj[ 'og:image:type' ], socTagObj[ 'og:image:width' ], socTagObj[ 'og:image:height' ], socTagObj[ 'twitter:card' ] ] ).toEqual( [ 'image/jpeg', '1200', '630', 'summary_large_image' ] ); // What: Image Facts Assertion. Why: Apps lay a large preview out from the image's stated type and size. How: This checks them and the card kind.


		const imaResObj = await reqConObj.get( `/previews/${ sluKeyStr }.jpg` ); // What: Image Response Object. Why: The card has to exist where the tags point. How: This fetches it from the site.
		const jpgBufObj = await imaResObj.body();                                  // What: JPEG Buffer Object. Why: The card's size is written in its frame header. How: This reads the response bytes.
		const sofIndNum = jpgBufObj.indexOf( Buffer.from( [ 0xff, 0xc0 ] ) );      // What: Start Of Frame Index Number. Why: A baseline JPEG stores its size in its start of frame marker. How: This finds the marker.


		expect( imaResObj.headers()[ 'content-type' ] ).toBe( 'image/jpeg' );                                                // What: JPEG Type Assertion. Why: The tags promise a JPEG. How: This checks the served type.
		expect( jpgBufObj.length ).toBeLessThan( 300 * 1024 );                                                               // What: JPEG Bytes Assertion. Why: The social preview rule keeps a card under 300 KB for WhatsApp. How: This checks the file's byte count.
		expect( [ jpgBufObj.readUInt16BE( sofIndNum + 7 ), jpgBufObj.readUInt16BE( sofIndNum + 5 ) ] ).toEqual( [ 1200, 630 ] ); // What: JPEG Size Assertion. Why: The tags promise 1,200 by 630 pixels. How: This reads the width and height after the start of frame marker.


	} );


}



test( 'every icon the head links to is served at its size', async ( { page : curPagObj, request : reqConObj } ) => { // What: Icons Test. Why: Browsers and apps fetch the icons the head names, and a missing or wrong-sized one shows a blank or blurry mark. How: This reads every icon link and checks each file exists and, for PNGs, has the size its link promises.


	await curPagObj.goto( '/' ); // What: Home Load Call. Why: The icon links live in the page's head. How: This opens the home page.


	const icoLinArr = await curPagObj.locator( 'link[rel="icon"], link[rel="apple-touch-icon"]' ).evaluateAll( ( linEleArr ) => linEleArr.map( ( linCurEle ) => [ linCurEle.getAttribute( 'href' ) || '', linCurEle.getAttribute( 'sizes' ) || '' ] ) ); // What: Icon Link Array. Why: Each icon is checked against its own link. How: This reads every icon link's address and size.


	expect( icoLinArr.length ).toBe( 7 ); // What: Icon Count Assertion. Why: The set is the SVG, the ICO, four PNG sizes, and the Apple touch icon. How: This checks all seven are linked.


	for ( const [ icoHreStr, icoSizStr ] of icoLinArr ) { // What: Icon Check Loop. Why: Every linked icon has to be real. How: This fetches each one in turn.


		const icoResObj = await reqConObj.get( icoHreStr ); // What: Icon Response Object. Why: The icon has to exist where its link points. How: This fetches it.
		const icoBufObj = await icoResObj.body();           // What: Icon Buffer Object. Why: A PNG's size is written in its header. How: This reads the bytes.


		expect( icoResObj.ok() ).toBe( true ); // What: Icon Served Assertion. Why: An icon link has to answer without an error. How: This checks the response is ok, while the type and size checks below catch the app's HTML standing in for a missing file.



		if ( icoHreStr.endsWith( '.svg' ) ) { // What: SVG Icon Guard. Why: The SVG mark has no fixed size to check. How: This checks it's served as an SVG and moves on.


			expect( icoResObj.headers()[ 'content-type' ] ).toContain( 'image/svg+xml' ); // What: SVG Type Assertion. Why: Browsers only draw an SVG favicon served as one. How: This checks the served type.



			continue; // What: SVG Skip. Why: The size checks below don't apply to it. How: This moves on to the next icon.


		}



		if ( icoSizStr === 'any' ) { // What: ICO Header Guard. Why: favicon.ico isn't a PNG and has no single size. How: This checks its header marks it an icon file and moves on.


			expect( icoBufObj.readUInt16LE( 2 ) ).toBe( 1 ); // What: ICO Type Assertion. Why: The file has to be a real icon file. How: This checks its header's type field reads 1.



			continue; // What: ICO Skip. Why: The PNG size check below doesn't apply to it. How: This moves on to the next icon.


		}



		expect( `${ icoBufObj.readUInt32BE( 16 ) }x${ icoBufObj.readUInt32BE( 20 ) }` ).toBe( icoSizStr ); // What: PNG Icon Size Assertion. Why: Each PNG should be the size its link promises. How: This reads the width and height from its header.


	}


} );

// #endregion Module Init


