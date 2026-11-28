


// #region Imports

import { expect      } from '@playwright/test'; // What: Expect. Why: The filtered state is ready only once the filter has applied. How: This waits until the address names the chosen town.
import { STA_REC_ARR } from './states.ts';      // What: State Record Array. Why: The filtered states reuse the Places page's phone and desktop states. How: This lists every state, from which the Places ones are picked.


import type { Page      } from '@playwright/test'; // What: Page. Why: Choosing a filter drives a Playwright page. How: This types the filter action's page parameter.
import type { StaRecTyp } from './states.ts';      // What: State Record Type. Why: The filtered states are opened like any other state. How: This types the filtered state list.

// #endregion Imports



/**
 * places.ts = Places
 *
 * @summary
 * The Places page's filtered states, for the suites that check every state a
 * visitor can reach: the listing narrowed to the first town its town filter
 * offers, at the Places page's phone and desktop widths. They're kept out of
 * the shared state list, since the rendering suite captures every state there
 * against a baseline.
 *
 * Sections:
 *  - Constants
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const FIL_STA_ARR : StaRecTyp[] = STA_REC_ARR.filter( ( staRecObj ) => staRecObj.patStr === '/places' ).map( ( staRecObj ) => ( { // What: Filtered State Array. Why: A chosen filter changes the cards and their count, so it's a state of its own. How: For each state on the plain listing address, this copies the state, chooses a town in its action, and names it after the state.


	...staRecObj, // What: State Record Spread. Why: The filtered state keeps the Places state's path and viewport. How: This copies the row.

	ideStr : `${ staRecObj.ideStr }-filtered`, // What: Identifier String. Why: Each test names its width and the filter. How: This adds filtered to the Places state's name, such as places-desktop-filtered.

	actFun : async ( curPagObj : Page ) => { // What: Action Function. Why: The state shows the listing narrowed by a filter. How: This chooses the first town the "Town" filter offers and waits until the address names a town.


		await curPagObj.getByLabel( 'Town', { exact : true } ).selectOption( { index : 1 } ); // What: Filter Select Call. Why: A chosen town narrows the listing to that town's places. How: This chooses the option after "Every town" in the "Town" filter, matched by its exact label, since the footer's "Towns" list holds the word too.

		await expect( curPagObj ).toHaveURL( /[?&]town=/ ); // What: Filtered Address Assertion. Why: The checks read the page only once the filter has applied, which the page records in its address. How: This waits until the address carries a town.


	}


} ) );

// #endregion Constants



// #region Exports

export { FIL_STA_ARR }; // What: Named Export. Why: The suites that check every reachable state share the filtered states. How: This exports the filtered state list.

// #endregion Exports


