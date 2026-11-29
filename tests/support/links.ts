


// #region Imports

import type { Locator } from '@playwright/test'; // What: Locator. Why: The click kinds pass Playwright's own click options. How: This types the options each row holds.
import type { Page    } from '@playwright/test'; // What: Page. Why: Counting a page's hash changes drives a Playwright page. How: This types hasCouFun's page parameter.

// #endregion Imports



/**
 * links.ts = Links
 *
 * @summary
 * What the interaction specs that click links share: the two kinds of click
 * that ask for a new tab, and the hashchange counter, for checks that a plain
 * click never puts a hash in the address, not even one the page clears again.
 *
 * Sections:
 *  - Constants
 *  - Helpers
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const CLI_KIN_ARR : Array< [ string, Parameters< Locator[ 'click' ] >[ 0 ] ] > = [ [ 'Ctrl or Cmd', { modifiers : [ 'ControlOrMeta' ] } ], [ 'middle', { button : 'middle' } ] ]; // What: Click Kind Array. Why: Both ways of asking for a new tab have to keep working. How: Each row pairs a name for the test title with the click options that make that kind of click.

// #endregion Constants



// #region Helpers

// #region hasCouFun

/**
 * hasCouFun = Hash Count Function
 *
 * @summary
 * Readies a page to count hashchange events, before any of its own script
 * runs, on the window's __hasChaNum, where a check reads it back. A plain
 * click on a link the site handles itself, such as the skip link, should
 * never let the browser jump to the link's hash, which would fire one, even
 * if the address were cleared again afterwards.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param curPagObj - Current Page Object: The page to ready.
 *
 * @returns A promise that settles once the counter is in place, with no
 *          value.
 *
 * @example
 * ```ts
 * hasCouFun(page) // => Promise<void>
 * ```
 *
*/

async function hasCouFun ( curPagObj : Page ) : Promise< void > {


	await curPagObj.addInitScript( () => { // What: Hash Counter Script. Why: The count has to start before the page could change its hash. How: This sets the count to 0 and adds 1 on every hashchange.


		const winCouObj = window as unknown as { __hasChaNum : number }; // What: Window Count Object. Why: The count is kept where the test can read it back. How: This views the window with its count. // What: Type Assertion Note. Why: The window has no such field in its type. How: The as names the one this script adds.


		winCouObj.__hasChaNum = 0; // What: Count Reset. Why: Each page starts with no hash changes. How: This sets the count to 0.


		window.addEventListener( 'hashchange', () => { winCouObj.__hasChaNum += 1; } ); // What: Hash Change Listener. Why: A jump to a hash fires hashchange. How: This adds 1 to the count each time.


	} );


}

// #endregion hasCouFun

// #endregion Helpers



// #region Exports

export { CLI_KIN_ARR, hasCouFun }; // What: Named Exports. Why: The specs that click links share the click kinds and the counter. How: This exports the click kind list and the function that readies a page to count.

// #endregion Exports


