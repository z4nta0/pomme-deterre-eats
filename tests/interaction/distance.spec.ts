


// #region Imports

import { expect } from '@playwright/test'; // What: Expect. Why: Each check passes only when the cards show what the visitor's position asks for. How: This asserts on what each check reads, such as a card's distance and the focus.
import { test   } from '@playwright/test'; // What: Test. Why: Each way the visitor's position reaches the cards is its own test. How: This declares them.


import type { Page } from '@playwright/test'; // What: Page. Why: The stand-in for the browser's location is set up on a page. How: This types the helper's page.

// #endregion Imports



/**
 * distance.spec.ts = Distance Spec
 *
 * @summary
 * Checks the cards' "How far from me?" on the home page's picks and the
 * listing in whichever engine the project runs. Pressing it asks for the
 * visitor's position, and then every card shows its straight-line distance
 * and focus lands on the pressed card's distance; a visitor who already
 * granted location sees the distances on load, unless the listing opened
 * from a town; and a refusal leaves the buttons with a line saying what to
 * do. The browser's location is a stand-in set up before the page loads, so
 * every engine meets the same answers.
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

const ASK_NAM_STR = 'How far from me?';     // What: Ask Name String. Why: The checks find and press the cards' button by its words. How: This is the button's name.
const DIS_SEL_STR = '[class*="carDisPar"]'; // What: Distance Selector String. Why: A card with a starting point says how far away its place is. How: This matches that line by its CSS module class, whose name Vite keeps inside the hashed class.

// #endregion Constants



// #region Helpers

// #region stuGeoFun

/**
 * stuGeoFun = Stand-In Geolocation Function
 *
 * @summary
 * Replaces the browser's location answers on the page before it loads, so
 * every engine answers alike without a real prompt: the permission check
 * reports location granted or not yet asked, and a request for the position
 * either answers with Hermitage's center or refuses as a visitor saying no
 * would. Each request is counted in window.__posCouNum, so a check can tell
 * whether the page asked at all.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param curPagObj - Current Page Object: The page to set the stand-in up
 *                    on, before it loads.
 * @param graBoo    - Granted Boolean: Whether the permission check reports
 *                    location already granted.
 * @param aloBoo    - Allowed Boolean: Whether a request for the position is
 *                    answered, rather than refused.
 *
 * @returns A promise that settles once the stand-in is set up, with no value.
 *
 * @example
 * ```ts
 * await stuGeoFun(curPagObj, false, true) // => Promise<void>
 * ```
 *
*/

const stuGeoFun = async ( curPagObj : Page, graBoo : boolean, aloBoo : boolean ) : Promise< void > => { // What: Stand-In Geolocation Function. Why: Each engine prompts, grants, and reports location its own way. How: This adds a script that runs before the page's own and replaces the permission check and the position request.


	await curPagObj.addInitScript( ( [ graAskBoo, aloAskBoo ] ) => { // What: Init Script Call. Why: The stand-in has to be in place before the page's own script asks. How: This adds the script to every load of the page, handing it the two answers.


		const winGeoObj = window as unknown as { __posCouNum : number }; // What: Window Geolocation Object. Why: The count of requests lives on the window, where a check can read it. How: This reads the window as holding it. // What: Type Assertion Note. Why: The window's type has no such field. How: The cast reads the window as the object this script gives it.


		winGeoObj.__posCouNum = 0; // What: Position Count Assignment. Why: The count starts before the page asks. How: This sets it to 0.

		navigator.permissions.query = () => Promise.resolve( { state : graAskBoo ? 'granted' : 'prompt' } as PermissionStatus ); // What: Permission Query Assignment. Why: The page checks whether location is already granted. How: This answers granted or not yet asked. // What: Type Assertion Note. Why: A permission status is a browser-made object a script can't build. How: The cast reads the plain object, which holds the one field the page reads, as one.

		navigator.geolocation.getCurrentPosition = ( sucCalFun, errCalFun ) => { // What: Position Request Assignment. Why: The page asks the browser for the visitor's position. How: This counts the request, then answers with Hermitage's center or refuses.


			winGeoObj.__posCouNum += 1; // What: Position Count Increment. Why: A check can tell whether the page asked. How: This adds the request.


			if ( aloAskBoo ) sucCalFun( { coords : { latitude : 37.94142, longitude : -93.31631 } } as GeolocationPosition ); // What: Answered Branch. Why: An allowed request answers with a position. How: This hands back Hermitage's center. // What: Type Assertion Note. Why: A position is a browser-made object a script can't build. How: The cast reads the plain object, which holds every field the page reads, as one.

			else errCalFun?.( { code : 1, message : 'User denied Geolocation', PERMISSION_DENIED : 1, POSITION_UNAVAILABLE : 2, TIMEOUT : 3 } as GeolocationPositionError ); // What: Refused Branch. Why: A refused request answers as the browser does when the visitor says no. How: This calls the error callback with the permission denied code. // What: Type Assertion Note. Why: A refusal is a browser-made error object a script can't build. How: The cast reads the plain object, which holds every field the page reads, as one.


		};


	}, [ graBoo, aloBoo ] ); // What: Script Arguments Array. Why: The script runs in the page, apart from the test's own values. How: This hands it whether location is granted and whether a request is answered.


};

// #endregion stuGeoFun

// #endregion Helpers



// #region Module Init

test.use( { reducedMotion : 'reduce' } ); // What: Reduced Motion Use. Why: The page's entrance fade would otherwise still be running as the first checks read it. How: This makes every page in this file match prefers-reduced-motion: reduce.



test( `a pick's "How far from me?" shows every pick's distance and moves focus to the pressed one`, async ( { page : curPagObj } ) => { // What: Home Ask Test. Why: A visitor deciding where to go should learn how far the picks are in one press, without losing their place. How: This presses the first pick's button and checks every shown pick's distance, the line under the heading, and the focus.


	await stuGeoFun( curPagObj, false, true ); // What: Stand-In Setup Call. Why: The visitor hasn't granted location yet, and allows it when asked. How: This sets the stand-in up before the page loads.

	await curPagObj.goto( '/' ); // What: Home Page Navigation. Why: The picks live on the home page. How: This loads it.


	const askButObj = curPagObj.getByRole( 'button', { name : ASK_NAM_STR } ); // What: Ask Button Object. Why: Each pick offers the button until the position is known. How: This finds them by their name.
	const picCarObj = curPagObj.locator( '[class*="plaCarArt"]:visible' );     // What: Pick Card Object. Why: Every shown pick should gain a distance. How: This finds the picks the layout shows.


	await expect( askButObj.first() ).toBeVisible(); // What: Ask Shown Assertion. Why: With nothing granted, the picks offer to measure. How: This checks the first button shows.

	expect( await curPagObj.evaluate( () => ( window as unknown as { __posCouNum : number } ).__posCouNum ) ).toBe( 0 ); // What: Unasked Assertion. Why: Without a grant, the page mustn't ask before the visitor presses. How: This checks no request was made. // What: Type Assertion Note. Why: The window's type has no such field. How: The cast reads the window as holding the count the stand-in keeps.

	await picCarObj.first().getByRole( 'button', { name : ASK_NAM_STR } ).click(); // What: Ask Click Call. Why: This is the action under test. How: This presses the first pick's button.

	await expect( picCarObj.first().locator( DIS_SEL_STR ) ).toBeFocused();                                                              // What: Focus Landed Assertion. Why: The pressed button is gone, and focus should land on what replaced it. How: This checks the first pick's distance has focus.
	await expect( curPagObj.locator( DIS_SEL_STR ).filter( { visible : true } ) ).toHaveCount( await picCarObj.count() );                // What: Every Distance Assertion. Why: One press measures every pick. How: This checks each shown pick shows a distance.
	await expect( askButObj ).toHaveCount( 0 );                                                                                          // What: Buttons Gone Assertion. Why: With the position known, there's nothing left to ask. How: This checks no button is left.
	await expect( curPagObj.getByText( 'Measuring in a straight line from your location, which stays on this device.' ) ).toBeVisible(); // What: Straight Line Status Assertion. Why: The visitor should know how the distances are measured and that the position stays with them. How: This checks the line under the heading.


} );



test( "a visitor who already granted location sees the picks' distances on load", async ( { page : curPagObj } ) => { // What: Home Granted Test. Why: A visitor who said yes before shouldn't have to press again. How: This reports location granted, loads the home page, and checks the picks show distances with no buttons.


	await stuGeoFun( curPagObj, true, true ); // What: Stand-In Setup Call. Why: The visitor has already granted location. How: This sets the stand-in up before the page loads.

	await curPagObj.goto( '/' ); // What: Home Page Navigation. Why: The picks live on the home page. How: This loads it.

	await expect( curPagObj.locator( DIS_SEL_STR ).first() ).toBeVisible();                   // What: Distance Shown Assertion. Why: The grant lets the page measure at once. How: This checks the first pick shows a distance.
	await expect( curPagObj.getByRole( 'button', { name : ASK_NAM_STR } ) ).toHaveCount( 0 ); // What: No Button Assertion. Why: There's nothing to ask once the position is known. How: This checks no pick offers the button.


} );



test( "a refused location leaves the picks' buttons and says where to turn", async ( { page : curPagObj } ) => { // What: Home Refused Test. Why: A visitor who says no should be told what to do instead, and be able to try again. How: This refuses the request, presses a pick's button, and checks the line and that the buttons stay.


	await stuGeoFun( curPagObj, false, false ); // What: Stand-In Setup Call. Why: The visitor refuses when asked. How: This sets the stand-in up before the page loads.

	await curPagObj.goto( '/' ); // What: Home Page Navigation. Why: The picks live on the home page. How: This loads it.

	await curPagObj.getByRole( 'button', { name : ASK_NAM_STR } ).first().click(); // What: Ask Click Call. Why: This is the action under test. How: This presses the first button.

	await expect( curPagObj.getByText( 'Your browser didn’t share your location, so choose a town on the Places page.' ) ).toBeVisible(); // What: Refused Status Assertion. Why: The visitor should learn why there are no distances and where to measure from a town. How: This checks the line under the heading.
	await expect( curPagObj.getByRole( 'button', { name : ASK_NAM_STR } ).first() ).toBeVisible();                                        // What: Buttons Kept Assertion. Why: The visitor may change their mind and try again. How: This checks the buttons are still there.
	await expect( curPagObj.locator( DIS_SEL_STR ) ).toHaveCount( 0 );                                                                    // What: No Distance Assertion. Why: Nothing can be measured without a position. How: This checks no pick shows a distance.


} );



test( `a card's "How far from me?" on the listing chooses "My location", keeping the position out of the address`, async ( { page : curPagObj } ) => { // What: Places Ask Test. Why: A visitor deep in the listing shouldn't have to scroll back to the "From" menu. How: This presses a card's button and checks the menu, every card's distance, the focus, and the address.


	await stuGeoFun( curPagObj, false, true ); // What: Stand-In Setup Call. Why: The visitor hasn't granted location yet, and allows it when asked. How: This sets the stand-in up before the page loads.

	await curPagObj.goto( '/places' ); // What: Places Page Navigation. Why: The cards' buttons are on the listing too. How: This loads it.


	const carLocObj = curPagObj.locator( '[class*="plaCarArt"]' ); // What: Card Locator Object. Why: Every card should gain a distance. How: This finds every place card.


	await carLocObj.nth( 2 ).getByRole( 'button', { name : ASK_NAM_STR } ).click(); // What: Ask Click Call. Why: This is the action under test, from a card below the first. How: This presses the third card's button.

	await expect( carLocObj.nth( 2 ).locator( DIS_SEL_STR ) ).toBeFocused();                 // What: Focus Landed Assertion. Why: Focus should land on what replaced the pressed button. How: This checks the third card's distance has focus.
	await expect( curPagObj.getByLabel( 'From' ) ).toHaveValue( 'here' );                    // What: Menu Chosen Assertion. Why: The button does what choosing "My location" does. How: This checks the menu holds it.
	await expect( curPagObj.locator( DIS_SEL_STR ) ).toHaveCount( await carLocObj.count() ); // What: Every Distance Assertion. Why: One press measures every card. How: This checks each card shows a distance.
	await expect( curPagObj ).toHaveURL( '/places' );                                        // What: Private Address Assertion. Why: The visitor's position must never go into the address. How: This checks the address is still the listing's plain path.


} );



test( 'a visitor who already granted location opens the listing measured from them, unless it opens from a town', async ( { page : curPagObj } ) => { // What: Places Granted Test. Why: A visitor who said yes before shouldn't have to choose again, while a shared address naming a town should open from that town. How: This reports location granted, loads the listing and checks the menu and distances, then loads it from Wheatland and checks the page didn't ask.


	await stuGeoFun( curPagObj, true, true ); // What: Stand-In Setup Call. Why: The visitor has already granted location. How: This sets the stand-in up before the page loads.

	await curPagObj.goto( '/places' ); // What: Places Page Navigation. Why: This is the first load under test. How: This loads the listing with no town.

	await expect( curPagObj.getByLabel( 'From' ) ).toHaveValue( 'here' );                                                                // What: Location Chosen Assertion. Why: The grant lets the page measure from the visitor at once. How: This checks the menu holds "My location".
	await expect( curPagObj.getByText( 'Measuring in a straight line from your location, which stays on this device.' ) ).toBeVisible(); // What: Straight Line Status Assertion. Why: The visitor should know how the distances are measured. How: This checks the status line.

	await curPagObj.goto( '/places?from=Wheatland' ); // What: Town Address Navigation. Why: This is the second load under test. How: This loads the listing from Wheatland.

	await expect( curPagObj.getByLabel( 'From' ) ).toHaveValue( 'Wheatland' ); // What: Town Kept Assertion. Why: The address's town should stand. How: This checks the menu holds it.

	expect( await curPagObj.evaluate( () => ( window as unknown as { __posCouNum : number } ).__posCouNum ) ).toBe( 0 ); // What: Unasked Assertion. Why: A page opened from a town has no use for the position. How: This checks no request was made. // What: Type Assertion Note. Why: The window's type has no such field. How: The cast reads the window as holding the count the stand-in keeps.


} );

test( `"Anywhere" keeps location off for the rest of the session, until a card's button turns it back on`, async ( { page : curPagObj } ) => { // What: Session Off Test. Why: A granted visitor who turns location off shouldn't have it switch back on with every page they open. How: This chooses "Anywhere" on a listing measured from the visitor, reloads it and opens the home page and checks neither asks, then presses a card's button on the listing and reloads it measured again.


	const couNumFun = () => curPagObj.evaluate( () => ( window as unknown as { __posCouNum : number } ).__posCouNum ); // What: Count Number Function. Why: Each check asks whether the page requested the position since it loaded. How: This reads the stand-in's count. // What: Type Assertion Note. Why: The window's type has no such field. How: The cast reads the window as holding the count the stand-in keeps.


	await stuGeoFun( curPagObj, true, true ); // What: Stand-In Setup Call. Why: The visitor has already granted location. How: This sets the stand-in up before every load of the page.

	await curPagObj.goto( '/places' ); // What: Places Page Navigation. Why: The listing opens measured from the visitor. How: This loads it with no town.

	await expect( curPagObj.getByLabel( 'From' ) ).toHaveValue( 'here' ); // What: Location Chosen Assertion. Why: The choice is turned off from here. How: This waits until the menu holds "My location".

	await curPagObj.getByLabel( 'From' ).selectOption( { label : 'Anywhere' } ); // What: Anywhere Select Call. Why: This is the choice under test. How: This chooses "Anywhere".

	await curPagObj.reload(); // What: Reload Call. Why: The choice should hold on the next load. How: This loads the listing again.

	await expect( curPagObj.getByRole( 'button', { name : ASK_NAM_STR } ).first() ).toBeVisible(); // What: Buttons Shown Assertion. Why: With location off, the cards offer to measure again. How: This checks the first card's button shows.

	expect( await couNumFun() ).toBe( 0 ); // What: Listing Unasked Assertion. Why: A visitor who turned location off shouldn't be measured on load. How: This checks the listing made no request.

	await curPagObj.goto( '/' ); // What: Home Page Navigation. Why: The choice should hold across the site. How: This opens the home page.

	await expect( curPagObj.getByRole( 'button', { name : ASK_NAM_STR } ).first() ).toBeVisible(); // What: Picks Buttons Assertion. Why: The picks should offer to measure rather than measure at once. How: This checks the first pick's button shows.

	expect( await couNumFun() ).toBe( 0 ); // What: Home Unasked Assertion. Why: The home page should leave location off too. How: This checks it made no request.

	await curPagObj.goto( '/places' ); // What: Places Return Navigation. Why: A card's button should turn location back on. How: This opens the listing again.

	await curPagObj.getByRole( 'button', { name : ASK_NAM_STR } ).first().click(); // What: Ask Click Call. Why: Asking again ends the off choice. How: This presses the first card's button.

	await expect( curPagObj.getByLabel( 'From' ) ).toHaveValue( 'here' ); // What: Location Back Assertion. Why: The press measures from the visitor. How: This checks the menu holds "My location".

	await curPagObj.reload(); // What: Reload Call. Why: A load after turning it back on should measure at once again. How: This loads the listing again.

	await expect( curPagObj.getByLabel( 'From' ) ).toHaveValue( 'here' ); // What: Measured Again Assertion. Why: The grant applies on load once more. How: This checks the menu holds "My location" without a press.


} );

// #endregion Module Init


