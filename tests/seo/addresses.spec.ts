


// #region Imports

import { expect        } from '@playwright/test';         // What: Expect. Why: The check passes only when every place's two addresses agree. How: This asserts on the list of places whose addresses differ.
import { fileURLToPath } from 'node:url';                 // What: File URL To Path. Why: The detail files sit in the source's core folder. How: This turns that folder's URL into a path.
import { PLA_REC_ARR   } from '../../src/core/places.ts'; // What: Place Record Array. Why: Each listing row carries the address its card and its map links show. How: This lists every place's row.
import { readFileSync  } from 'node:fs';                  // What: Read File Sync. Why: Each place's detail file holds the address its page shows. How: This reads one detail file.
import { test          } from '@playwright/test';         // What: Test. Why: The address check is its own test. How: This declares it.

// #endregion Imports



/**
 * addresses.spec.ts = Addresses Spec
 *
 * @summary
 * Checks that every place's address is written the same way in both places
 * it's kept: its listing row, which its card and the bar's directions button
 * show and search for, and its detail file's address parts, which its own
 * page shows, searches for, and gives search engines. A change made to only
 * one of them would send a visitor's directions somewhere other than the page
 * says. It reads files rather than a page, so it runs in the Chromium project
 * only.
 *
 * Sections:
 *  - Constants
 *  - Module Init
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const DET_DIR_STR = fileURLToPath( new URL( '../../src/core/details/', import.meta.url ) ); // What: Details Directory String. Why: Each place's detail file is named for its slug in one folder. How: This resolves that folder's path.

// #endregion Constants



// #region Module Init

test.skip( ( { browserName : broNamStr } ) => broNamStr !== 'chromium', 'This check reads files, which are the same in every engine, so it runs in Chromium only.' ); // What: Chromium Only Skip. Why: Running a file check three times proves nothing more. How: This skips the file's test outside the Chromium project.



test( "every place's listing address matches its page's address", () => { // What: Address Match Test. Why: A place's card and its page each show and search an address of their own copy, which mustn't drift apart. How: This builds each detail file's address line the way the page does and collects every place whose listing address differs.


	const misAddArr = PLA_REC_ARR.flatMap( ( plaRecObj ) => { // What: Mismatched Address Array. Why: A failure should name every place whose copies differ, not only the first. How: This compares each place's two addresses and keeps a line for each that differs.


		const adrObj    = JSON.parse( readFileSync( `${ DET_DIR_STR }${ plaRecObj.sluStr }.json`, 'utf8' ) ).adrObj; // What: Address Object. Why: The page builds its address from these parts. How: This reads the place's detail file and takes its address.
		const adrTowStr = `${ adrObj.locStr }, ${ adrObj.regStr } ${ adrObj.posStr }`;                                // What: Address Town String. Why: Every address ends in its town, state, and postal code. How: This joins them as the page does.
		const adrLinStr = adrObj.strStr ? `${ adrObj.strStr }, ${ adrTowStr }` : adrTowStr;                          // What: Address Line String. Why: The page shows the street before the town where the place gives one. How: This builds the line the same way.



		return adrLinStr === plaRecObj.addStr ? [] : [ `${ plaRecObj.sluStr } lists "${ plaRecObj.addStr }" but its page shows "${ adrLinStr }"` ]; // What: Mismatch Line Return. Why: Only places whose copies differ belong in the list. How: This gives nothing for a match, or a line naming both addresses.


	} );


	expect( misAddArr ).toEqual( [] ); // What: No Mismatches Assertion. Why: Every place's card and page should send visitors to the same address. How: This checks the list is empty.


} );

// #endregion Module Init


