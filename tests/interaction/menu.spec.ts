


// #region Imports

import { expect } from '@playwright/test'; // What: Expect. Why: Each check passes only when the menu behaves as it should. How: This asserts on the menu's state, the page's inert parts, and focus.
import { test   } from '@playwright/test'; // What: Test. Why: Each way of using the menu is its own test. How: This declares them.


import type { Locator } from '@playwright/test'; // What: Locator. Why: The click kinds pass Playwright's own click options. How: This types the options each row holds.
import type { Page    } from '@playwright/test'; // What: Page. Why: The helpers drive a Playwright page. How: This types their page parameters.

// #endregion Imports



/**
 * menu.spec.ts = Menu Spec
 *
 * @summary
 * Checks the phone menu's layer behavior in whichever engine the project
 * runs. While the menu is open, the page behind it is dimmed by a scrim and
 * inert, so keyboard and screen reader users stay in the bar, and the menu
 * offers the page links, the "Add your place" button, a chip per town, and
 * the contact email. The usual ways out each close it and give the page back:
 * pressing the toggle again, tapping the scrim, pressing Escape, which also
 * returns focus to the toggle, tapping the brand, which also goes home, and
 * widening the screen past the phone layout, which hides the toggle. Choosing
 * any of its links closes it too, whether the link opens in place or in a new
 * tab, through a plain tap, a Ctrl or Cmd click, or a middle click. The email
 * link hands its address to the visitor's mail app rather than a tab, so its
 * plain tap and modified clicks are checked only for closing the menu and
 * leaving the page where it was.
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

const CLI_KIN_ARR : Array< [ string, Parameters< Locator[ 'click' ] >[ 0 ] ] > = [ [ 'Ctrl or Cmd', { modifiers : [ 'ControlOrMeta' ] } ], [ 'middle', { button : 'middle' } ] ]; // What: Click Kind Array. Why: Both ways of asking for a new tab have to close the menu. How: Each row pairs a name for the test title with the click options that make that kind of click.

const MEN_LIN_ARR = [ // What: Menu Link Array. Why: A page link, the call to action, and a town chip have to close the open menu. How: Each entry is a link's accessible name: a page link, the call to action, then a town chip.


	'About',          // What: Page Link Name. Why: The menu's page links route inside the site. How: This names the "About" link.
	'Add your place', // What: Call-To-Action Link Name. Why: The menu's button routes inside the site too. How: This names the "Add your place" link.
	'Hermitage'       // What: Town Link Name. Why: The menu's town chips open the listing narrowed to a town. How: This names the "Hermitage" chip.


];

// #endregion Constants



// #region Helpers

// #region menOpeFun

/**
 * menOpeFun = Menu Open Function
 *
 * @summary
 * Loads the About page at a phone's width, opens the menu with its toggle,
 * and checks the open state every test starts from: the toggle reports it
 * open, and the skip link, the page's main content, and the footer are inert.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param curPagObj - Current Page Object: The page to open the menu on.
 *
 * @returns A promise that settles once the menu is open and checked, with
 *          no value.
 *
 * @example
 * ```ts
 * menOpeFun(page) // => Promise<void>
 * ```
 *
*/

async function menOpeFun ( curPagObj : Page ) : Promise< void > {


	await curPagObj.setViewportSize( { height : 844, width : 390 } ); // What: Phone Viewport Call. Why: The menu replaces the bar's links only at 960px and narrower. How: This sizes the page before it loads.

	await curPagObj.goto( '/about' ); // What: About Page Navigation. Why: About is long enough for the scrim to cover real content. How: This loads it.

	await curPagObj.getByRole( 'button', { name : 'Toggle menu' } ).click(); // What: Menu Toggle Click. Why: Every check starts with the menu open. How: This opens it.

	await expect( curPagObj.getByRole( 'button', { name : 'Toggle menu' } ) ).toHaveAttribute( 'aria-expanded', 'true' ); // What: Open State Assertion. Why: The toggle has to report the menu open. How: This checks its aria-expanded.
	await expect( curPagObj.locator( 'a[inert], main[inert], footer[inert]' ) ).toHaveCount( 3 );                         // What: Inert Page Assertion. Why: Content under the scrim shouldn't take focus or be read. How: This checks the skip link, the main content, and the footer are each inert.


}

// #endregion menOpeFun



// #region newTabFun

/**
 * newTabFun = New Tab Function
 *
 * @summary
 * Opens the menu, clicks one of its links with the given click options while
 * waiting for the new tab the click opens, and checks the menu closed while
 * the page clicked from stayed on About.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param curPagObj - Current Page Object: The page to click from.
 * @param linNamStr - Link Name String: The link's accessible name.
 * @param cliOptObj - Click Options Object: How the link is clicked.
 *
 * @returns A promise that settles once the menu has been checked closed, with
 *          no value.
 *
 * @example
 * ```ts
 * newTabFun(page, 'About', { button : 'middle' }) // => Promise<void>
 * ```
 *
*/

async function newTabFun ( curPagObj : Page, linNamStr : string, cliOptObj : Parameters< Locator[ 'click' ] >[ 0 ] ) : Promise< void > {


	await menOpeFun( curPagObj ); // What: Menu Open Call. Why: The link is clicked from the open menu. How: This opens and checks it on About.


	const newTabPro = curPagObj.context().waitForEvent( 'page' ); // What: New Tab Promise. Why: The click opens its page in a new tab. How: This waits for the browser context to report a new page, set up before the click so it can't be missed.


	await curPagObj.getByRole( 'banner' ).getByRole( 'link', { exact : true, name : linNamStr } ).click( cliOptObj ); // What: Link Click Call. Why: This is the action under test. How: This clicks the link the given way, found in the bar by its exact name.

	await newTabPro; // What: New Tab Wait. Why: The click should open a new tab. How: This waits for the browser to report it.

	await expect( curPagObj.getByRole( 'button', { name : 'Toggle menu' } ) ).toHaveAttribute( 'aria-expanded', 'false' ); // What: Closed State Assertion. Why: The menu should close whichever way the link opens. How: This waits until the toggle reports it closed.
	await expect( curPagObj ).toHaveURL( '/about' );                                                                       // What: Original Address Assertion. Why: The page clicked from shouldn't navigate. How: This checks it's still on About.
	await expect( curPagObj.locator( '[inert]' ) ).toHaveCount( 0 );                                                       // What: Page Restored Assertion. Why: The page clicked from has to be usable again. How: This checks nothing is left inert.


}

// #endregion newTabFun

// #endregion Helpers



// #region Module Init

test.use( { reducedMotion : 'reduce' } ); // What: Reduced Motion Use. Why: The menu's fade would otherwise still be running when the checks read it. How: This makes every page in this file match prefers-reduced-motion: reduce.



test( 'the open menu offers the pages, the call to action, the towns, and the email over a dimmed page', async ( { page : curPagObj } ) => { // What: Open Menu Test. Why: The menu should stand apart from the page and offer more than its page links. How: This opens it and checks the page links, the "Add your place" button, a town chip, the email link, and that the scrim sits over the page.


	await menOpeFun( curPagObj ); // What: Menu Open Call. Why: The checks need the menu open. How: This opens and checks it.


	const menNavObj = curPagObj.getByRole( 'navigation', { exact : true, name : 'Main' } ); // What: Menu Navigation Object. Why: Each link below is looked for inside the menu. How: This finds the bar's navigation landmark, which the menu's panel is.


	await expect( menNavObj.getByRole( 'link', { name : /^(Home|Places|About|Contact)$/ } ) ).toHaveCount( 4 );           // What: Page Links Assertion. Why: Every page should be one tap away. How: This counts the menu's links named after the four pages.
	await expect( menNavObj.getByRole( 'link', { exact : true, name : 'Add your place' } ) ).toBeVisible();               // What: Call-To-Action Assertion. Why: Owners should be one tap from asking to be listed. How: This checks the menu shows the "Add your place" button.
	await expect( menNavObj.getByRole( 'link', { exact : true, name : 'Hermitage' } ) ).toBeVisible();                    // What: Town Chip Assertion. Why: A town's places should be one tap away. How: This checks the menu shows the "Hermitage" chip.
	await expect( menNavObj.getByRole( 'link', { exact : true, name : 'contact@pommedeterreeats.com' } ) ).toBeVisible(); // What: Email Link Assertion. Why: The contact email should be one tap away. How: This checks the menu shows the mailto link.

	expect( await curPagObj.evaluate( () => document.elementFromPoint( 200, 800 )?.getAttribute( 'aria-hidden' ) ) ).toBe( 'true' ); // What: Scrim On Top Assertion. Why: A tap on the page below the menu has to land on the scrim, not the page. How: This checks the element at a point below the panel carries aria-hidden, as the scrim does.


} );



test( 'pressing the toggle again closes the menu', async ( { page : curPagObj } ) => { // What: Toggle Close Test. Why: The button that opens the menu should close it too. How: This presses the toggle a second time and checks the menu closes and the page comes back.


	await menOpeFun( curPagObj ); // What: Menu Open Call. Why: The check needs the menu open. How: This opens and checks it.

	await curPagObj.getByRole( 'button', { name : 'Toggle menu' } ).click(); // What: Toggle Press Call. Why: This is the action under test. How: This presses the toggle again.

	await expect( curPagObj.getByRole( 'button', { name : 'Toggle menu' } ) ).toHaveAttribute( 'aria-expanded', 'false' ); // What: Closed State Assertion. Why: The second press should close the menu. How: This checks the toggle reports it closed.
	await expect( curPagObj.locator( '[inert]' ) ).toHaveCount( 0 );                                                       // What: Page Restored Assertion. Why: The page has to be usable again. How: This checks nothing is left inert.


} );



test( 'tapping the scrim closes the menu', async ( { page : curPagObj } ) => { // What: Scrim Close Test. Why: A tap anywhere on the dimmed page should close the menu. How: This taps below the panel and checks the menu closes and the page comes back.


	await menOpeFun( curPagObj ); // What: Menu Open Call. Why: The check needs the menu open. How: This opens and checks it.

	await curPagObj.mouse.click( 200, 800 ); // What: Scrim Tap Call. Why: The scrim covers the page below the panel. How: This taps it.

	await expect( curPagObj.getByRole( 'button', { name : 'Toggle menu' } ) ).toHaveAttribute( 'aria-expanded', 'false' ); // What: Closed State Assertion. Why: The tap should close the menu. How: This checks the toggle reports it closed.
	await expect( curPagObj.locator( '[inert]' ) ).toHaveCount( 0 );                                                       // What: Page Restored Assertion. Why: The page has to be usable again. How: This checks nothing is left inert.


} );



test( 'Escape closes the menu and returns focus to the toggle', async ( { page : curPagObj } ) => { // What: Escape Close Test. Why: Escape is the expected way out of a layer over the page, and focus shouldn't be left in a closed menu. How: This moves focus onto one of the menu's links, presses Escape, and checks the menu, the page, and focus.


	await menOpeFun( curPagObj ); // What: Menu Open Call. Why: The check needs the menu open. How: This opens and checks it.

	await curPagObj.getByRole( 'banner' ).getByRole( 'link', { exact : true, name : 'Contact' } ).focus(); // What: Menu Link Focus Call. Why: Focus has to start away from the toggle for its return to show. How: This focuses the menu's "Contact" link.

	await curPagObj.keyboard.press( 'Escape' ); // What: Escape Press Call. Why: The keyboard way out is checked. How: This presses Escape.

	await expect( curPagObj.getByRole( 'button', { name : 'Toggle menu' } ) ).toHaveAttribute( 'aria-expanded', 'false' ); // What: Closed State Assertion. Why: Escape should close the menu. How: This checks the toggle reports it closed.
	await expect( curPagObj.getByRole( 'button', { name : 'Toggle menu' } ) ).toBeFocused();                               // What: Focus Return Assertion. Why: The visitor should be back where they opened the menu. How: This checks the toggle has focus.
	await expect( curPagObj.locator( '[inert]' ) ).toHaveCount( 0 );                                                       // What: Page Restored Assertion. Why: The page has to be usable again. How: This checks nothing is left inert.


} );



test( 'Tab stays inside the bar while the menu is open', async ( { browserName : engNamStr, page : curPagObj } ) => { // What: Held Focus Test. Why: A keyboard user shouldn't be able to Tab into the dimmed page behind the menu. How: This opens the menu, presses Tab a few more times than the bar has stops, and checks each stop is in the bar and the walk went all the way around it.


	await menOpeFun( curPagObj ); // What: Menu Open Call. Why: The check needs the menu open. How: This opens and checks it.


	const keyNamStr = engNamStr === 'webkit' ? 'Alt+Tab' : 'Tab';                                 // What: Key Name String. Why: WebKit skips links on a plain Tab, the way Safari does by default. How: This picks Alt+Tab there and Tab everywhere else.
	const stoCouNum = await curPagObj.locator( '[class*="navBarHed"] :is( a, button )' ).count(); // What: Stop Count Number. Why: The walk has to be long enough to pass the bar's last stop and wrap around. How: This counts the bar's links and buttons, each a stop while the menu is open.

	const proLisArr : string[] = []; // What: Problem List Array. Why: Every stop outside the bar should be reported, not just the first. How: This collects them during the walk.

	let barStoNum = 0; // What: Bar Stop Number. Why: A walk that never landed in the bar would pass without checking anything. How: This counts the stops that land in it.


	for ( let preCouNum = 0; preCouNum < stoCouNum + 3; preCouNum++ ) { // What: Tab Walk Loop. Why: Focus has to be followed past the bar's last stop, where it would leave for the page if the page weren't inert. How: This presses Tab three more times than the bar has stops.


		await curPagObj.keyboard.press( keyNamStr ); // What: Tab Press Call. Why: Each pass moves focus to the next stop. How: This presses the engine's Tab.


		const stoPlaStr = await curPagObj.evaluate( () => { // What: Stop Place String. Why: Each stop is judged by where it sits. How: This reads the focused element and reports the bar, nothing, or a description of a stop outside the bar.


			const actCurEle = document.activeElement; // What: Active Current Element. Why: The stop is whatever holds focus after the press. How: This reads the focused element.


			if ( !actCurEle || actCurEle === document.body ) return 'none'; // What: No Stop Guard. Why: Past the last stop an engine may rest focus on the page as a whole, or on its own window, before wrapping around. How: This reports that nothing in the page holds focus.



			return actCurEle.closest( '[class*="navBarHed"]' ) ? 'bar' : `${ actCurEle.tagName.toLowerCase() } "${ ( actCurEle.textContent || '' ).trim().slice( 0, 30 ) }"`; // What: Stop Place Return. Why: A stop in the bar is expected, and any other should be named. How: This reports the bar for an element inside it, or the element's tag and the start of its text.


		} );


		if ( stoPlaStr === 'bar' ) barStoNum++; // What: Bar Stop Count Update. Why: The walk has to show it went around the bar. How: This counts a stop that landed in it.

		else if ( stoPlaStr !== 'none' ) proLisArr.push( `focus left the bar for ${ stoPlaStr }` ); // What: Outside Stop Check. Why: Focus on the page behind the menu means the layer leaks. How: This records a stop that landed on an element outside the bar.


	}



	expect( barStoNum ).toBeGreaterThanOrEqual( stoCouNum ); // What: Full Walk Assertion. Why: Only a walk that passed the bar's last stop shows where focus goes next. How: This checks at least as many stops landed in the bar as it has.
	expect( proLisArr ).toEqual( [] );                       // What: No Outside Stops Assertion. Why: Focus should stay in the bar while the menu is open. How: This compares the problems with an empty list, so a failure prints each one.


} );



test( 'tapping the brand goes home and closes the menu', async ( { page : curPagObj } ) => { // What: Brand Close Test. Why: The brand stays tappable above the open menu, and the home page it opens shouldn't be left inert behind a menu still open. How: This taps the brand and checks the address, the menu, and the main content.


	await menOpeFun( curPagObj ); // What: Menu Open Call. Why: The check needs the menu open on a page other than Home. How: This opens and checks it on About.

	await curPagObj.getByRole( 'banner' ).getByRole( 'link', { exact : true, name : 'Lake Pomme de Terre Eats' } ).click(); // What: Brand Tap Call. Why: The brand is the way home from the open menu. How: This taps the bar's brand link.

	await expect( curPagObj ).toHaveURL( '/' );                                                                            // What: Home Assertion. Why: The brand links to the home page. How: This waits for the address to change.
	await expect( curPagObj.getByRole( 'button', { name : 'Toggle menu' } ) ).toHaveAttribute( 'aria-expanded', 'false' ); // What: Closed State Assertion. Why: The tap should close the menu. How: This checks the toggle reports it closed.
	await expect( curPagObj.locator( 'main[inert]' ) ).toHaveCount( 0 );                                                   // What: Main Restored Assertion. Why: The home page's content has to be usable. How: This checks the main content is no longer inert.


} );



test( 'widening the screen closes the menu', async ( { page : curPagObj } ) => { // What: Resize Close Test. Why: Past the phone layout the toggle disappears, which would leave the page inert with no way to close the menu. How: This widens the screen and checks the menu closes and the page comes back.


	await menOpeFun( curPagObj ); // What: Menu Open Call. Why: The check needs the menu open. How: This opens and checks it.

	await curPagObj.setViewportSize( { height : 900, width : 1280 } ); // What: Wide Viewport Call. Why: A laptop screen, or a widened window, passes the menu layout. How: This resizes the page past the bar's 960px breakpoint.

	await expect( curPagObj.getByRole( 'button', { includeHidden : true, name : 'Toggle menu' } ) ).toHaveAttribute( 'aria-expanded', 'false' ); // What: Closed State Assertion. Why: Widening the screen should close the menu, not just hide its toggle. How: This checks the toggle, hidden at this width, reports the menu closed.
	await expect( curPagObj.locator( '[inert]' ) ).toHaveCount( 0 );                                                                             // What: Page Restored Assertion. Why: The wide page has to be usable. How: This checks nothing is left inert.


} );



for ( const [ cliKinStr, cliOptObj ] of CLI_KIN_ARR ) { // What: Click Kind Loop. Why: Each way of asking for a new tab gets its own checks. How: This declares one test per menu link for each row of CLI_KIN_ARR.


	for ( const linNamStr of MEN_LIN_ARR ) { // What: Menu Link Loop. Why: Each link in MEN_LIN_ARR has to close the menu. How: This declares one test per link.


		test( `a ${ cliKinStr } click on the menu's "${ linNamStr }" link opens a new tab and closes the menu`, async ( { page : curPagObj } ) => { // What: Menu New Tab Test. Why: The menu should close once any link is chosen, even one opening in a new tab. How: This clicks the link the loop's way and checks a new tab opened, the menu closed, and the page stayed put.


			await newTabFun( curPagObj, linNamStr, cliOptObj ); // What: New Tab Check Call. Why: The steps are shared by every link and click kind. How: This clicks the link and checks the result.


		} );


	}


}



for ( const [ linNamStr, linPatStr ] of [ [ 'Places', '/places' ], [ 'Add your place', '/contact?reason=add' ], [ 'Hermitage', '/places?town=Hermitage' ] ] ) { // What: Plain Tap Loop. Why: A page link, the call to action, and a town chip each have to close the menu on the page they open. How: This declares one test per link, pairing its name with the address it should reach.


	test( `a plain tap on the menu's "${ linNamStr }" link opens ${ linPatStr } and closes the menu`, async ( { page : curPagObj } ) => { // What: Menu Link Close Test. Why: Choosing a link from the menu should leave the menu closed on the page it opens. How: This taps the link and checks the address, the toggle, and the page.


		await menOpeFun( curPagObj ); // What: Menu Open Call. Why: The link is tapped from the open menu. How: This opens and checks it on About.

		await curPagObj.getByRole( 'banner' ).getByRole( 'link', { exact : true, name : linNamStr } ).click(); // What: Menu Link Tap Call. Why: This is the action under test. How: This taps the link, found in the bar by its exact name.

		await expect( curPagObj ).toHaveURL( linPatStr );                                                                      // What: Destination Assertion. Why: The link routes to its page. How: This waits for the address to change.
		await expect( curPagObj.getByRole( 'button', { name : 'Toggle menu' } ) ).toHaveAttribute( 'aria-expanded', 'false' ); // What: Closed State Assertion. Why: The menu should close once a link is chosen. How: This checks the toggle reports it closed.
		await expect( curPagObj.locator( '[inert]' ) ).toHaveCount( 0 );                                                       // What: Page Restored Assertion. Why: The page it opens has to be usable. How: This checks nothing is left inert.


	} );


}



for ( const [ cliKinStr, cliOptObj ] of CLI_KIN_ARR ) { // What: Email Click Kind Loop. Why: Each way of asking for a new tab has to close the menu on the email link too. How: This declares one test per row of CLI_KIN_ARR.


	test( `a ${ cliKinStr } click on the menu's email link closes the menu and leaves the page in place`, async ( { page : curPagObj } ) => { // What: Email Link Close Test. Why: A mailto link hands its address to a mail app rather than opening a page, so no new tab is waited for, but the menu still has to close. How: This clicks the email link the loop's way and checks the menu closed and the page stayed on About.


		await menOpeFun( curPagObj ); // What: Menu Open Call. Why: The link is clicked from the open menu. How: This opens and checks it on About.

		await curPagObj.getByRole( 'banner' ).getByRole( 'link', { exact : true, name : 'contact@pommedeterreeats.com' } ).click( cliOptObj ); // What: Email Link Click Call. Why: This is the action under test. How: This clicks the email link the given way.

		await expect( curPagObj.getByRole( 'button', { name : 'Toggle menu' } ) ).toHaveAttribute( 'aria-expanded', 'false' ); // What: Closed State Assertion. Why: The menu should close whichever way the link is clicked. How: This waits until the toggle reports it closed.
		await expect( curPagObj ).toHaveURL( '/about' );                                                                       // What: Original Address Assertion. Why: The page clicked from shouldn't navigate. How: This checks it's still on About.
		await expect( curPagObj.locator( '[inert]' ) ).toHaveCount( 0 );                                                       // What: Page Restored Assertion. Why: The page clicked from has to be usable again. How: This checks nothing is left inert.


	} );


}



test( "a plain tap on the menu's email link closes the menu and leaves the page in place", async ( { page : curPagObj } ) => { // What: Email Link Tap Test. Why: A mailto link hands its address to a mail app rather than opening a page, so the menu has to close and the page stay put on a plain tap too. How: This taps the email link and checks the menu closed and the page stayed on About.


	await menOpeFun( curPagObj ); // What: Menu Open Call. Why: The link is tapped from the open menu. How: This opens and checks it on About.

	await curPagObj.getByRole( 'banner' ).getByRole( 'link', { exact : true, name : 'contact@pommedeterreeats.com' } ).click(); // What: Email Link Tap Call. Why: This is the action under test. How: This taps the email link plainly.

	await expect( curPagObj.getByRole( 'button', { name : 'Toggle menu' } ) ).toHaveAttribute( 'aria-expanded', 'false' ); // What: Closed State Assertion. Why: The menu should close once a link is chosen. How: This waits until the toggle reports it closed.
	await expect( curPagObj ).toHaveURL( '/about' );                                                                       // What: Original Address Assertion. Why: The page tapped from shouldn't navigate. How: This checks it's still on About.
	await expect( curPagObj.locator( '[inert]' ) ).toHaveCount( 0 );                                                       // What: Page Restored Assertion. Why: The page tapped from has to be usable again. How: This checks nothing is left inert.


} );

// #endregion Module Init


