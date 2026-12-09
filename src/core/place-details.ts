


// #region Imports

import { relErrFun } from '../utils/reload.ts';  // What: Reload Error Function. Why: A detail's file may be gone once a new version of the site is live. How: The detail loader passes a failed load to it, which reloads the site.
import { traProFun } from '../utils/promise.ts'; // What: Track Promise Function. Why: A place's page reads its detail through React's use(), which shouldn't wait on a detail already loaded. How: This marks each detail's promise with its outcome once it settles.

// #endregion Imports



/**
 * place-details.ts = Place Details
 *
 * @summary
 * The content of each place's own page, beyond what its listing record holds:
 * its menu, hours, address parts, text, and the colors its page wears. Each
 * place with a page has one JSON file in details/, named for its slug, and
 * this file types that content and finds a place's by slug. A place without
 * a file has no page yet. Each file loads on its own, only when its place's
 * page needs it, while a cut-down copy of every file, holding just the
 * colors and the Facebook page the bar, the footer, and the cards read,
 * loads with the app.
 *
 * Sections:
 *  - Types
 *  - Constants
 *  - Module State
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

type PlaSliTyp = Pick< PlaDetTyp, 'facStr' | 'theObj' >; // What: Place Slim Type. Why: The bar, the footer, and the cards need only a place's colors and Facebook page, not its whole detail. How: This picks those two parts of the detail's type.

// #endregion Types



// #region Constants

const DET_LOD_OBJ = import.meta.glob< PlaDetTyp >( './details/*.json', { import : 'default' } );                                  // What: Detail Load Object. Why: A place's page needs its whole detail, which no other page does. How: This maps each detail file's path to a function that loads it as a file of its own.
const DET_SLI_OBJ = import.meta.glob< PlaSliTyp >( './details/*.json', { eager : true, import : 'default', query : '?slim' } ); // What: Detail Slim Object. Why: Every page's bar, footer, and cards need each place's colors and Facebook page, and whether it has a page at all. How: This maps each detail file's path to its cut-down copy, which the build's slim plugin makes, loaded with the app.

// #endregion Constants



// #region Module State

const DET_PRO_MAP = new Map< string, Promise< PlaDetTyp > >(); // What: Detail Promise Map. Why: React's use() needs the same promise each time a page asks for the same detail. How: This keeps each slug's loading promise once it's asked for.

// #endregion Module State



// #region Helpers

const detKeyFun = ( sluKeyStr : string ) : string => `./details/${ sluKeyStr }.json`; // What: Detail Key Function. Why: Both detail tables are keyed by each file's path. How: This builds the path for a slug.



// #region detLodFun

/**
 * detLodFun = Detail Load Function
 *
 * @summary
 * Loads the whole detail for a place with a page, as a file of its own, the
 * first time it's asked for, reloading the site if the file has gone, and
 * hands back the same promise every time after, marked with its outcome once
 * it settles, so React's use() reads a detail already loaded without
 * waiting. It expects a slug that sliLooFun finds.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param sluKeyStr - Slug Key String: The slug of a place with a page.
 *
 * @returns A promise that resolves with the place's detail.
 *
 * @example
 * ```ts
 * detLodFun('254-cafe') // => 254 Cafe's detail
 * ```
 *
*/

function detLodFun ( sluKeyStr : string ) : Promise< PlaDetTyp > {


	const oldProObj = DET_PRO_MAP.get( sluKeyStr ); // What: Old Promise Object. Why: A detail asked for before shouldn't load again. How: This reads the slug's promise, if there is one.


	if ( oldProObj ) return oldProObj; // What: Loaded Guard. Why: React needs the same promise each time. How: This hands back the one already made.



	const newProObj = traProFun( DET_LOD_OBJ[ detKeyFun( sluKeyStr ) ]().catch( relErrFun ) ); // What: New Promise Object. Why: The detail loads the first time it's asked for. How: This starts loading its file, reloading the site if the file has gone, and tracks the promise.


	DET_PRO_MAP.set( sluKeyStr, newProObj ); // What: Promise Store Call. Why: The next request for the slug should find it. How: This keeps the promise under the slug.



	return newProObj; // What: Promise Return. Why: The caller reads the detail from it. How: This hands back the new promise.


}

// #endregion detLodFun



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



// #region sliLooFun

/**
 * sliLooFun = Slim Lookup Function
 *
 * @summary
 * Finds the cut-down detail for a place's slug: its colors and its Facebook
 * page. A slug with no page yet, or no slug at all, gives undefined, which
 * callers read as "this place has no page".
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param sluKeyStr - Slug Key String: The place's slug, or undefined where
 *                    the address names none.
 *
 * @returns The place's colors and Facebook page, or undefined.
 *
 * @example
 * ```ts
 * sliLooFun('254-cafe') // => { facStr, theObj }
 * ```
 *
*/

function sliLooFun ( sluKeyStr : string | undefined ) : PlaSliTyp | undefined {


	const hasOwnBoo = sluKeyStr !== undefined && Object.hasOwn( DET_SLI_OBJ, detKeyFun( sluKeyStr ) ); // What: Has Own Boolean. Why: A slug such as "constructor" would otherwise find something on every object. How: This checks the slug's path is one of the table's own keys.



	return hasOwnBoo ? DET_SLI_OBJ[ detKeyFun( sluKeyStr ) ] : undefined; // What: Slim Return. Why: A caller needs the cut-down detail or to know there's none. How: This hands back the slug's, or undefined.


}

// #endregion sliLooFun

// #endregion Helpers



// #region Exports

export { detLodFun, priRanFun, sliLooFun, type MenGroTyp, type PlaDetTyp, type PlaSliTyp, type PlaSouTyp }; // What: Named Exports. Why: A place's page loads its detail and gives its price range, and the bar, the footer, and the cards look up a place's colors. How: This exports the loader, the range, the lookup, and the types they use.

// #endregion Exports


