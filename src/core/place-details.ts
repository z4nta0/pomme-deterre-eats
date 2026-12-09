


// #region Imports

import caeDetObj from './details/cashew-express.json' with { type : 'json' };                                   // What: Cashew-Express Detail Object. Why: Cashew Express's page content lives in its own data file. How: This reads its menu, hours, text, and colors.
import chbDetObj from './details/crappie-hole-bar-and-grill.json' with { type : 'json' };                       // What: Crappie-Hole Detail Object. Why: Crappie Hole Bar & Grill's page content lives in its own data file. How: This reads its menus, hours, text, and colors.
import hcsDetObj from './details/hermitage-coffee-shop.json' with { type : 'json' };                            // What: Hermitage-Coffee-Shop Detail Object. Why: Hermitage Coffee Shop's page content lives in its own data file. How: This reads its menu notes, hours, text, and colors.
import hicDetObj from './details/hickamo-country-store-cafe.json' with { type : 'json' };                       // What: Hickamo Detail Object. Why: Hickamo Country Store Cafe's page content lives in its own data file. How: This reads its menu highlights, hours, text, and colors.
import hirDetObj from './details/hickory-ridge-hwy-83-resort-and-marina.json' with { type : 'json' };           // What: Hickory-Ridge Detail Object. Why: Hickory Ridge Hwy 83 Resort and Marina's page content lives in its own data file. How: This reads its menus, hours, season, text, and colors.
import hjcDetObj from './details/hot-jos-and-cold-mos.json' with { type : 'json' };                             // What: Hot-Jos-Cold Detail Object. Why: Hot Jo's & Cold Mo's page content lives in its own data file. How: This reads its menu, hours, text, and colors.
import htdDetObj from './details/home-town-diner.json' with { type : 'json' };                                  // What: Home-Town-Diner Detail Object. Why: Home Town Diner's page content lives in its own data file. How: This reads its menus, hours, text, and colors.
import ldcDetObj from './details/latte-da-coffee-co.json' with { type : 'json' };                               // What: Latte-Da-Coffee Detail Object. Why: Latte-Da Coffee Co.'s page content lives in its own data file. How: This reads its drinks, text, and colors.
import mddDetObj from './details/marva-lous-day-donuts.json' with { type : 'json' };                            // What: Marva-Day-Donuts Detail Object. Why: Marva-Lous Day Donuts' page content lives in its own data file. How: This reads its menus, hours, text, and colors.
import mpbDetObj from './details/mikes-pomme-bbq.json' with { type : 'json' };                                  // What: Mikes-Pomme-BBQ Detail Object. Why: Mike's Pomme BBQ's page content lives in its own data file. How: This reads its menu, hours note, text, and colors.
import mssDetObj from './details/memaws-shake-shack.json' with { type : 'json' };                               // What: Memaws-Shake-Shack Detail Object. Why: Memaw's Shake Shack's page content lives in its own data file. How: This reads its menus, hours, text, and colors.
import nlsDetObj from './details/nemo-lanes-and-sports-bar-cafe.json' with { type : 'json' };                   // What: Nemo-Lanes-Sports Detail Object. Why: Nemo Lanes Sports Bar & Cafe's page content lives in its own data file. How: This reads its menu highlights, hours, text, and colors.
import pdpDetObj from './details/paulie-ds-pizza.json' with { type : 'json' };                                  // What: Paulie-Ds-Pizza Detail Object. Why: Paulie D's Pizza's page content lives in its own data file. How: This reads its menu highlights, hours, text, and colors.
import pdrDetObj from './details/pomme-de-ritas.json' with { type : 'json' };                                   // What: Pomme-de-Ritas Detail Object. Why: Pomme de Ritas' page content lives in its own data file. How: This reads its menus, hours, text, and colors.
import pepDetObj from './details/petes-paradise.json' with { type : 'json' };                                   // What: Petes-Paradise Detail Object. Why: Pete's Paradise's page content lives in its own data file. How: This reads its menu, hours, text, and colors.
import plmDetObj from './details/pollo-loco-mexican-restaurant.json' with { type : 'json' };                    // What: Pollo-Loco-Mexican Detail Object. Why: Pollo Loco Mexican Restaurant's page content lives in its own data file. How: This reads its menu, hours, text, and colors.
import rsdDetObj from './details/rural-sips-and-dips.json' with { type : 'json' };                              // What: Rural-Sips-Dips Detail Object. Why: Rural Sips & Dips' page content lives in its own data file. How: This reads its menus, warning, hours, text, and colors.
import spmDetObj from './details/pomme-de-terre-state-park-marina-store-and-grill.json' with { type : 'json' }; // What: State-Park-Marina Detail Object. Why: Pomme de Terre State Park Marina Store & Grill's page content lives in its own data file. How: This reads its menus, hours, text, and colors.
import tbgDetObj from './details/turn-1-bar-and-grill.json' with { type : 'json' };                             // What: Turn-Bar-Grill Detail Object. Why: Turn 1 Bar & Grill's page content lives in its own data file. How: This reads its menu, hours, text, and colors.
import tffDetObj from './details/254-cafe.json' with { type : 'json' };                                         // What: Two-Five-Four Detail Object. Why: 254 Cafe's page content lives in its own data file. How: This reads its menu, hours, text, and colors.
import thhDetObj from './details/the-harbor.json' with { type : 'json' };                                       // What: The-Harbor Detail Object. Why: The Harbor's page content lives in its own data file. How: This reads its menu highlights, hours, season notice, text, and colors.
import tpcDetObj from './details/the-preston-cafe.json' with { type : 'json' };                                 // What: The-Preston-Cafe Detail Object. Why: The Preston Cafe's page content lives in its own data file. How: This reads its menus, hours, text, and colors.
import trsDetObj from './details/the-rustic-spoon.json' with { type : 'json' };                                 // What: The-Rustic-Spoon Detail Object. Why: The Rustic Spoon's page content lives in its own data file. How: This reads its menu highlights, hours, text, and colors.

// #endregion Imports



/**
 * place-details.ts = Place Details
 *
 * @summary
 * The content of each place's own page, beyond what its listing record holds:
 * its menu, hours, address parts, text, and the colors its page wears. Each
 * place with a page has one JSON file in details/, named for its slug, and
 * this file types that content and looks a place's up by slug. A place
 * without a file has no page yet.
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

type HouRowTyp = { cloStr : string, dayArr : string[], labStr : string, opeStr? : string, timStr : string }; // What: Hours Row Type. Why: A place's regular hours are one or more runs of days that share opening times. How: This types one run: its days by name, its opening time where it's known and its closing time on a 24-hour clock, and the day and time labels the page shows.
type MenExtTyp = { namStr : string, priStr? : string };                                                      // What: Menu Extra Type. Why: An item or a section can carry extras, such as a half order or an add-on. How: This types one extra's name and its price, left out where the menu's price couldn't be read.
type NotRowTyp = { labStr : string, texStr : string };                                                       // What: Notice Row Type. Why: A notice lists dated changes to a place's hours. How: This types one row: the date or dates and what happens then.
type PlaAdrTyp = { locStr : string, posStr : string, regStr : string, strStr? : string };                    // What: Place Address Type. Why: Search engines read an address in parts, and the page shows the same parts. How: This types the town, the ZIP code, the state, and the street address, left out for a place that gives only its town.
type PlaSouTyp = { namStr : string, urlStr : string };                                                       // What: Place Source Type. Why: A menu may be read in part from a site that collects menus, which visitors may find useful. How: This types the site's name, as the menu notes write it, and the address its name links to.

type MenIteTyp = { // What: Menu Item Type. Why: A menu is a list of items, each with what the menu says about it. How: This types one item, whose optional parts are left out where the menu has none.


	desStr? : string,      // What: Description String. Why: Some items say what they come with. How: This holds the menu's line about the item.
	extArr? : MenExtTyp[], // What: Extra Array. Why: Some items list sizes or add-ons under them. How: This holds each as a name and a price.
	namStr  : string,      // What: Name String. Why: Every item is listed by its name. How: This holds the name as the menu writes it.
	priStr? : string       // What: Price String. Why: A visitor wants to know what an item costs. How: This holds the price as the menu shows it, left out where it couldn't be read.


};

type MenSecTyp = { addArr? : MenExtTyp[], iteArr : MenIteTyp[], namStr : string, notStr? : string }; // What: Menu Section Type. Why: A menu groups its items under headings. How: This types one section: its name, its items, an optional note, and optional add-ons that apply to the whole section.

type MenGroTyp = { namStr : string, notStr? : string, secArr : MenSecTyp[] }; // What: Menu Group Type. Why: A menu's sections fall under a few larger parts, such as breakfast. How: This types one part: its name, an optional note, and its sections.

type PlaNotTyp = { rowArr : NotRowTyp[], souStr : string, titStr : string }; // What: Place Notice Type. Why: A place may post temporary changes to its hours. How: This types the notice: its title, its rows, and a line on where it came from.

type PlaDetTyp = { // What: Place Detail Type. Why: A place's page reads everything beyond its listing record from one object. How: This types that object, whose optional parts are left out where a place has none.


	aboArr     : string[],                 // What: About Array. Why: The page's About section tells the place's story. How: This holds its paragraphs, written for the guide.
	adrObj     : PlaAdrTyp,                // What: Address Object. Why: The page and its structured data give the address in parts. How: This holds them.
	cheStr     : string,                   // What: Checked String. Why: Menus and prices change, so the page says when its copy was read. How: This holds the month and year.
	facStr?    : string,                   // What: Facebook String. Why: Many places keep a Facebook page. How: This holds its address.
	froStr?    : string,                   // What: Front String. Why: A place's hero may show a photo of the place, which needs describing for anyone who can't see it. How: This holds the photo's alt text.
	houArr     : HouRowTyp[],              // What: Hours Array. Why: A visitor needs to know when the place is open. How: This holds its regular hours.
	houStr?    : string,                   // What: Hours String. Why: Hours copied from a place's own site should say where they came from. How: This holds the line shown under the week's hours.
	logStr?    : string,                   // What: Logo String. Why: A place's logo may be one made for the guide rather than the place's own, which its description has to say. How: This holds the logo's alt text, used in place of the usual name and the word logo.
	menArr     : MenGroTyp[],              // What: Menu Array. Why: The menu is the heart of the page. How: This holds its parts in the order the menu gives them.
	menStr?    : string,                   // What: Menu String. Why: A place that posts no menu needs its own line on where the page's list came from. How: This holds that line, which replaces the usual note on when the menu was read.
	menUrlStr? : string,                   // What: Menu URL String. Why: A place with a site of its own keeps its full menu there, which the page sends visitors to rather than copying. How: This holds that menu page's address.
	notObj?    : PlaNotTyp,                // What: Notice Object. Why: Temporary hours have to show beside the regular ones. How: This holds the notice.
	seoStr     : string,                   // What: SEO String. Why: The page has its own search description. How: This holds it, 120 to 125 characters long.
	souObj?    : PlaSouTyp,                // What: Source Object. Why: A menu read in part from a site that collects menus credits it, and that site may help a visitor. How: This holds the site's name and address, and the menu notes link the name wherever they write it.
	tagStr     : string,                   // What: Tagline String. Why: The hero says in a sentence what the place is. How: This holds that sentence, written for the guide.
	theObj     : Record< string, string >, // What: Theme Object. Why: The page wears the place's own colors. How: This maps each color token the page overrides to its value.
	titStr     : string,                   // What: Title String. Why: The page has its own title. How: This holds it, 60 characters at most.
	warStr?    : string,                   // What: Warning String. Why: A place whose offerings change often needs visitors told plainly to check before they go. How: This holds that warning, which the Menu section sets apart in a panel.
	webStr?    : string                    // What: Website String. Why: Some places have a site of their own. How: This holds its address.


};

// #endregion Types



// #region Constants

const PLA_DET_OBJ : Record< string, PlaDetTyp > = { '254-cafe' : tffDetObj, 'cashew-express' : caeDetObj, 'crappie-hole-bar-and-grill' : chbDetObj, 'hermitage-coffee-shop' : hcsDetObj, 'hickamo-country-store-cafe' : hicDetObj, 'hickory-ridge-hwy-83-resort-and-marina' : hirDetObj, 'home-town-diner' : htdDetObj, 'hot-jos-and-cold-mos' : hjcDetObj, 'latte-da-coffee-co' : ldcDetObj, 'marva-lous-day-donuts' : mddDetObj, 'memaws-shake-shack' : mssDetObj, 'mikes-pomme-bbq' : mpbDetObj, 'nemo-lanes-and-sports-bar-cafe' : nlsDetObj, 'paulie-ds-pizza' : pdpDetObj, 'petes-paradise' : pepDetObj, 'pollo-loco-mexican-restaurant' : plmDetObj, 'pomme-de-ritas' : pdrDetObj, 'pomme-de-terre-state-park-marina-store-and-grill' : spmDetObj, 'rural-sips-and-dips' : rsdDetObj, 'the-harbor' : thhDetObj, 'the-preston-cafe' : tpcDetObj, 'the-rustic-spoon' : trsDetObj, 'turn-1-bar-and-grill' : tbgDetObj }; // What: Place Detail Object. Why: A place's page finds its content by the slug in its address. How: This maps each slug with a page to that place's detail.

// #endregion Constants



// #region Helpers

// #region detLooFun

/**
 * detLooFun = Detail Lookup Function
 *
 * @summary
 * Finds the detail for a place's slug. A slug with no page yet, or no slug at
 * all, gives undefined, which callers read as "this place has no page".
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param sluKeyStr - Slug Key String: The place's slug, or undefined where
 *                    the address names none.
 *
 * @returns The place's detail, or undefined.
 *
 * @example
 * ```ts
 * detLooFun('254-cafe') // => 254 Cafe's detail
 * ```
 *
*/

function detLooFun ( sluKeyStr : string | undefined ) : PlaDetTyp | undefined {


	const hasOwnBoo = sluKeyStr !== undefined && Object.hasOwn( PLA_DET_OBJ, sluKeyStr ); // What: Has Own Boolean. Why: A slug such as "constructor" would otherwise find something on every object. How: This checks the slug is one of the table's own keys.



	return hasOwnBoo ? PLA_DET_OBJ[ sluKeyStr ] : undefined; // What: Detail Return. Why: A caller needs the detail or to know there's none. How: This hands back the slug's detail, or undefined.


}

// #endregion detLooFun



// #region priRanFun

/**
 * priRanFun = Price Range Function
 *
 * @summary
 * Works out a place's typical price range from its menu, for its structured
 * data. It reads every price the menu's items show, each size of an item
 * included, and leaves out add-ons, extras, and prices in cents. A few
 * outliers, such as a single side or a family box, would stretch a plain
 * lowest-to-highest range, so it takes the prices a tenth of the way in from
 * each end and rounds each to the nearest dollar. A menu with no prices gives
 * undefined, so the data leaves the range out rather than guess.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param menGroArr - Menu Group Array: The place's menu, by its parts.
 *
 * @returns The range, such as "$5–$14", or undefined.
 *
 * @example
 * ```ts
 * priRanFun(plaDetObj.menArr) // => '$2–$17'
 * ```
 *
*/

function priRanFun ( menGroArr : MenGroTyp[] ) : string | undefined {


	const priNumArr = menGroArr.flatMap( ( menGroObj ) => menGroObj.secArr.flatMap( ( menSecObj ) => menSecObj.iteArr.flatMap( ( menIteObj ) => menIteObj.priStr?.startsWith( '$' ) ? ( menIteObj.priStr.match( /\d+(?:\.\d+)?/g ) ?? [] ).map( Number ) : [] ) ) ).sort( ( priOneNum, priTwoNum ) => priOneNum - priTwoNum ); // What: Price Number Array. Why: The range is read from the menu's own prices. How: This gathers every dollar price on the items, each size of an item as its own price, lowest first.



	if ( priNumArr.length === 0 ) return undefined; // What: No Prices Guard. Why: A menu read without prices has no range to give. How: This returns undefined.



	const higValNum = Math.round( priNumArr[ Math.ceil( ( priNumArr.length - 1 ) * 9 / 10 ) ] ); // What: High Value Number. Why: The dearest few items, such as a family box, would overstate a meal. How: This takes the price a tenth of the way down, rounded to the dollar.
	const lowValNum = Math.round( priNumArr[ Math.floor( ( priNumArr.length - 1 ) / 10 ) ] );    // What: Low Value Number. Why: The cheapest few items, such as a single side, would understate a meal. How: This takes the price a tenth of the way up, rounded to the dollar.



	return `$${ lowValNum }–$${ higValNum }`; // What: Range Return. Why: The data gives the range as text. How: This joins both ends with an en dash.


}

// #endregion priRanFun

// #endregion Helpers



// #region Exports

export { detLooFun, priRanFun, type MenGroTyp, type PlaDetTyp, type PlaSouTyp }; // What: Named Exports. Why: The pages and the bar look a place's detail up and read its parts, and a place's page gives its price range. How: This exports the lookup, the range, and the types they use.

// #endregion Exports


