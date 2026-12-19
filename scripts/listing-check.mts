


// #region Imports

import { LIS_PLA_ARR   } from '../src/core/places.ts'; // What: Listed Place Array. Why: The check covers every listed place, page or not. How: This reads the listings table's listed rows.
import { readdirSync   } from 'node:fs';               // What: Read Directory Sync. Why: Each place with a page has one detail file. How: This lists the details folder.
import { readFileSync  } from 'node:fs';               // What: Read File Sync. Why: A detail file's hours, notice, and menu date are what the check covers. How: This reads each one.
import { writeFileSync } from 'node:fs';               // What: Write File Sync. Why: The checklist is a file the user works through. How: This writes it to the project root.


import type { PlaRecTyp } from '../src/core/places.ts'; // What: Place Record Type. Why: The helpers take one listing at a time. How: This types it.

// #endregion Imports



/**
 * listing-check.mts = Monthly Listing Check Builder
 *
 * @summary
 * Writes listings-check-YYYY-MM.md in the project root, the checklist the
 * monthly listing check works from. For each place with a page it gathers
 * what the page claims and where it came from: its sources, its hours and
 * any dated notice, its phone and address, and how long ago its menu was
 * read, flagging a menu six months old or older. Each listing without a page
 * gets a line asking whether it's still open, the possibly closed first. The
 * script only gathers; checking each place and marking it is the check's own
 * work, as CLAUDE.md's "Monthly listing check" describes. Run it with
 * npm run listing-check.
 *
 * Sections:
 *  - Types
 *  - Constants
 *  - Module State
 *  - Helpers
 *  - Module Init
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Types

type HouRowTyp = { labStr : string, timStr : string };                       // What: Hours Row Type. Why: The checklist repeats the page's hours in words. How: This types the two parts of a run of days it reads.
type NotRowTyp = { labStr : string, texStr : string };                       // What: Notice Row Type. Why: A notice's dates are what go stale. How: This types one row's date and what happens then.
type NotObjTyp = { rowArr : NotRowTyp[], souStr : string, titStr : string }; // What: Notice Object Type. Why: A dated notice has to be checked for passed dates. How: This types its title, rows, and source.
type SouObjTyp = { namStr : string, urlStr : string };                       // What: Source Object Type. Why: A menu read from a menu site is checked there again. How: This types the site's name and address.

type DetObjTyp = { // What: Detail Object Type. Why: The checklist reads only part of a place's detail file. How: This types the parts it reads, the optional ones left out where a place has none.


	cheStr     : string,      // What: Checked String. Why: A menu's age is counted from when it was read. How: This holds the month and year.
	facStr?    : string,      // What: Facebook String. Why: Facebook is the source of record. How: This holds the page's address.
	houArr     : HouRowTyp[], // What: Hours Array. Why: Hours go stale first. How: This holds the page's regular hours.
	houStr?    : string,      // What: Hours String. Why: The checklist says where the hours came from. How: This holds the page's source line.
	menUrlStr? : string,      // What: Menu URL String. Why: A place's own menu page can be read directly. How: This holds its address.
	notObj?    : NotObjTyp,   // What: Notice Object. Why: A notice's dates may have passed. How: This holds the notice.
	souObj?    : SouObjTyp,   // What: Source Object. Why: A menu site the page credits is a source to read again. How: This holds the site's name and address.
	webStr?    : string       // What: Website String. Why: A place's own site can be read directly. How: This holds its address.


};

// #endregion Types



// #region Constants

const DET_DIR_URL = new URL( '../src/core/details/', import.meta.url ); // What: Details Directory URL. Why: Each page's detail file lives there. How: This resolves the folder from this script's own address.
const MON_NAM_ARR = [ 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December' ]; // What: Month Name Array. Why: A detail's menu date and the checklist's title name months in words. How: This lists them in calendar order.
const STA_MON_NUM = 6;                                                  // What: Stale Months Number. Why: Prices move slower than hours, so a menu is flagged for a new photo only once it's half a year old. How: This is the age in months that flags it.

// #endregion Constants



// #region Module State

const NOW_DAT_OBJ = new Date();                                                                                    // What: Now Date Object. Why: The checklist is dated, and a menu's age is counted to today. How: This reads the clock once.
const MON_KEY_STR = `${ NOW_DAT_OBJ.getFullYear() }-${ String( NOW_DAT_OBJ.getMonth() + 1 ).padStart( 2, '0' ) }`; // What: Month Key String. Why: Each month's checklist gets its own file. How: This builds the year and month, such as 2026-12.
const OUT_URL_OBJ = new URL( `../listings-check-${ MON_KEY_STR }.md`, import.meta.url );                           // What: Output URL Object. Why: The checklist sits in the project root beside owner-questions.md. How: This resolves its path from this script's own address.



const DET_MAP_OBJ = new Map< string, DetObjTyp >( readdirSync( DET_DIR_URL ).map( ( filNamStr ) => [ filNamStr.replace( /\.json$/, '' ), JSON.parse( readFileSync( new URL( filNamStr, DET_DIR_URL ), 'utf8' ) ) as DetObjTyp ] ) ); // What: Detail Map Object. Why: A listing has a page when a detail file carries its slug. How: This reads every detail file, keyed by its slug. // What: Type Assertion Note. Why: JSON.parse gives no type. How: Each file follows the shape place-details.ts types, which the build checks.

// #endregion Module State



// #region Helpers

// #region monAgeFun

/**
 * monAgeFun = Month Age Function
 *
 * @summary
 * Counts how many whole calendar months ago a detail's "Month Year" date
 * was, against today, so "November 2026" read in December 2026 is one. A
 * date it can't read gives null, which the checklist reports as unknown.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param cheValStr - Checked Value String: The month and year, such as
 *                    "November 2026".
 *
 * @returns The age in months, or null.
 *
 * @example
 * ```ts
 * monAgeFun('November 2026') // => 1, in December 2026
 * ```
 *
*/

function monAgeFun ( cheValStr : string ) : number | null {


	const [ monNamStr, yeaValStr ] = cheValStr.split( ' ' ); // What: Month Name String. Why: The month and the year are read apart. How: This splits the date at its space. // What: Year Value String. Why: The year counts twelve months each. How: This is the date's second word.

	const monIndNum = MON_NAM_ARR.indexOf( monNamStr ); // What: Month Index Number. Why: A month counts by its place in the year. How: This finds the month's index, or -1 for an unknown word.



	if ( monIndNum === -1 || yeaValStr === undefined ) return null; // What: Unreadable Date Guard. Why: A date with an unknown month or no year has no age to count. How: This returns null, which the checklist reports as unknown.



	return ( NOW_DAT_OBJ.getFullYear() - Number( yeaValStr ) ) * 12 + NOW_DAT_OBJ.getMonth() - monIndNum; // What: Month Age Return. Why: A caller needs the age in months. How: This counts the years between in months, plus the months between within the year.


}

// #endregion monAgeFun



// #region pagSecFun

/**
 * pagSecFun = Page Section Function
 *
 * @summary
 * Writes one place's block of the checklist: a heading, its sources, what
 * its page says about its hours, notice, phone, address, and menu, and the
 * boxes the check marks, with a line for the result.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param plaRecObj - Place Record Object: The place's listing row.
 * @param detObj    - Detail Object: The place's detail.
 *
 * @returns The block as Markdown.
 *
 * @example
 * ```ts
 * pagSecFun(plaRecObj, detObj) // => '### 254 Cafe ...'
 * ```
 *
*/

function pagSecFun ( plaRecObj : PlaRecTyp, detObj : DetObjTyp ) : string {


	const ageValNum = monAgeFun( detObj.cheStr ); // What: Age Value Number. Why: A menu's age decides whether it's due for a new photo. How: This counts it in months, or null where the date can't be read.
	const linLisArr : string[] = [];             // What: Line List Array. Why: A block is built line by line, skipping what the place lacks. How: This starts empty.


	linLisArr.push( `### ${ plaRecObj.namStr }`, '', `Page: /places/${ plaRecObj.sluStr }` ); // What: Heading Push Call. Why: Each place's block opens with its name and page. How: This adds the heading and the page's path.

	if ( detObj.facStr ) linLisArr.push( `- Facebook: ${ detObj.facStr }` ); // What: Facebook Line Check. Why: Facebook is the source of record, so the check starts there. How: This adds the page's address when the place has one.



	if ( detObj.webStr ) linLisArr.push( `- Website: ${ detObj.webStr }` ); // What: Website Line Check. Why: A place's own site can be read directly. How: This adds its address when the place has one.



	if ( detObj.menUrlStr && detObj.menUrlStr !== detObj.webStr ) linLisArr.push( `- Menu page: ${ detObj.menUrlStr }` ); // What: Menu Page Line Check. Why: A place's own menu page can be read directly. How: This adds its address when it differs from the website's.



	if ( detObj.souObj ) linLisArr.push( `- Menu source: ${ detObj.souObj.namStr }, ${ detObj.souObj.urlStr }` ); // What: Menu Source Line Check. Why: A menu read from a menu site can be compared there again, though it never confirms the menu on its own. How: This adds the site's name and address when the page credits one.



	linLisArr.push( `- Hours on the page: ${ detObj.houArr.length ? detObj.houArr.map( ( houRowObj ) => `${ houRowObj.labStr }, ${ houRowObj.timStr }` ).join( '; ' ) : 'none set' }` ); // What: Hours Push Call. Why: The check compares the page's hours with the place's own. How: This adds each run of days and its times, or says the place has no set hours.

	if ( detObj.houStr ) linLisArr.push( `- Hours source: ${ detObj.houStr }` ); // What: Hours Source Line Check. Why: The page's hours say where they came from, which is where to look again. How: This adds the source line when the place has one.



	if ( detObj.notObj ) { // What: Notice Check. Why: A dated notice goes stale once its dates pass. How: This adds the notice's title and each of its rows when the place has one.


		linLisArr.push( `- Notice, "${ detObj.notObj.titStr }" (check whether its dates have passed):` ); // What: Notice Push Call. Why: A notice is removed or updated once its dates pass. How: This adds its title and a reminder.

		for ( const notRowObj of detObj.notObj.rowArr ) linLisArr.push( `  - ${ notRowObj.labStr }: ${ notRowObj.texStr }` ); // What: Notice Row Loop. Why: Each row's date is checked on its own. How: This adds each row as an indented line.


	}



	linLisArr.push( `- Phone: ${ plaRecObj.phoStr ?? 'none' }`, `- Address: ${ plaRecObj.addStr ?? 'none' }` ); // What: Contact Push Call. Why: A phone or address can change too. How: This adds both, or says none.
	linLisArr.push( `- Menu read: ${ detObj.cheStr }${ ageValNum === null ? ' (age unknown)' : ` (${ ageValNum } ${ ageValNum === 1 ? 'month' : 'months' } ago)` }${ ageValNum !== null && ageValNum >= STA_MON_NUM ? ', due for a new menu photo' : '' }` ); // What: Menu Age Push Call. Why: An old menu is due for a new photo. How: This adds when it was read and its age, flagging one six months old or older.
	linLisArr.push( '', '- [ ] Hours', '- [ ] Phone and address', '- [ ] Menu', '', 'Result: ', '' );           // What: Boxes Push Call. Why: The check marks each part and records what it found. How: This adds a box per part and an empty result line.



	return linLisArr.join( '\n' ); // What: Block Return. Why: The caller joins the blocks into the file. How: This hands back the lines as one string.


}

// #endregion pagSecFun

// #endregion Helpers



// #region Module Init


const pagRecArr = LIS_PLA_ARR.filter( ( plaRecObj ) => DET_MAP_OBJ.has( plaRecObj.sluStr ) );                                                               // What: Page Record Array. Why: Places with pages get the full check. How: This keeps the listings with a detail file, in the listing's order.
const palRecArr = LIS_PLA_ARR.filter( ( plaRecObj ) => !DET_MAP_OBJ.has( plaRecObj.sluStr ) ).sort( ( recOneObj, recTwoObj ) => Number( recTwoObj.cheStr === 'maybe-closed' ) - Number( recOneObj.cheStr === 'maybe-closed' ) ); // What: Page-Less Record Array. Why: Listings without pages only need checking that they're still open, the possibly closed first. How: This keeps the rest and moves the possibly closed to the front, keeping the listing's order otherwise.


const filTexStr = [ // What: File Text String. Why: The checklist is one Markdown file. How: This joins its title, its notes, each place's block, and the page-less lines.


	`# Listing check, ${ MON_NAM_ARR[ NOW_DAT_OBJ.getMonth() ] } ${ NOW_DAT_OBJ.getFullYear() }\n`,    // What: Title Entry. Why: The checklist names the month it covers. How: This is its heading, followed by a blank line.
	`Built ${ MON_KEY_STR }-${ String( NOW_DAT_OBJ.getDate() ).padStart( 2, '0' ) } by npm run listing-check. Each result reads Confirmed (with the source and date), Changed (fixed on the check's branch), or Needs you (with what to look at).\n`, // What: Notes Entry. Why: Whoever works through the file needs to know when it was built and how results are written. How: This gives the date and the three results.
	`## Places with pages (${ pagRecArr.length })\n`,                                                  // What: Pages Heading Entry. Why: Places with pages get the full check. How: This heads their blocks with their count.
	...pagRecArr.map( ( plaRecObj ) => pagSecFun( plaRecObj, DET_MAP_OBJ.get( plaRecObj.sluStr )! ) ), // What: Page Blocks Spread. Why: Each place with a page gets its own block. How: This writes one per place, in the listing's order. // What: Non-Null Note. Why: The filter above kept only slugs the map holds. How: Each lookup finds its detail.
	`## Listings without pages (${ palRecArr.length })\n`,                                             // What: Page-Less Heading Entry. Why: Listings without pages only need checking that they're still open. How: This heads their lines with their count.
	...palRecArr.map( ( plaRecObj ) => `- [ ] ${ plaRecObj.namStr }, ${ plaRecObj.towStr } (${ plaRecObj.cheStr }): still open?${ plaRecObj.webStr ? ` ${ plaRecObj.webStr }` : '' }` ), // What: Page-Less Lines Spread. Why: Each listing without a page gets a box. How: This writes its name, town, check level, and address where it has one.
	''                                                                                                 // What: Final Entry. Why: A file ends with a newline. How: This empty entry adds one when the entries are joined.


].join( '\n' );


writeFileSync( OUT_URL_OBJ, filTexStr ); // What: Checklist Write Call. Why: The check works through the file. How: This writes it to the project root.

console.log( `Wrote listings-check-${ MON_KEY_STR }.md: ${ pagRecArr.length } pages and ${ palRecArr.length } listings without pages.` ); // What: Result Log Call. Why: The person running it sees what was written. How: This prints the file's name and its counts.

// #endregion Module Init


