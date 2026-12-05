


// #region Imports

import { CLI_KIN_ARR } from '../support/links.ts'; // What: Click Kind Array. Why: Both ways of asking for a new tab have to open a section's address. How: Each row pairs a name for the test title with the click options that make that kind of click.
import { expect      } from '@playwright/test';    // What: Expect. Why: Each check passes only when the page ends up where it should. How: This asserts on what each check reads, such as a section's position.
import { hasCouFun   } from '../support/links.ts'; // What: Hash Count Function. Why: A section link's plain click must never let the browser jump to a hash. How: This readies a page to count its hashchange events.
import { test        } from '@playwright/test';    // What: Test. Why: Each section link behavior is its own test. How: This declares them.


import type { Locator } from '@playwright/test'; // What: Locator. Why: The link helper hands back the link it readied. How: This types what it returns.
import type { Page    } from '@playwright/test'; // What: Page. Why: The helpers drive a Playwright page. How: This types their page parameters.

// #endregion Imports



/**
 * section-link.spec.ts = Section Link Spec
 *
 * @summary
 * Checks the section links in the bar of a place's own page, on 254 Cafe's,
 * in whichever engine the project runs. There the bar, and the phone menu at
 * 960px wide and below, hold a link to each of the page's sections and a
 * button that calls the place, in place of the guide's own links. A plain
 * click on a section link lands its section at the top of the screen without
 * ever putting a hash in the address, and a Ctrl, Cmd, or middle click opens
 * the section in a new tab instead, which lands on it and clears its hash,
 * while the page clicked from stays put. Either way, a link chosen in the
 * phone menu closes the menu. An address that arrives with a section's hash
 * lands on the section and loses the hash without a new history entry. Pages
 * open under reduced motion, so scrolling jumps straight to its target and
 * each position can be read at once, except in the checks that turn motion
 * back on. Adapted from hair-designs' own section link spec.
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

const DES_VIE_OBJ = { height : 900, width : 1440 };                                     // What: Desktop Viewport Object. Why: The bar's own links show only above 960px wide. How: This is the desktop size the bar link checks use.
const PHO_VIE_OBJ = { height : 844, width : 390 };                                      // What: Phone Viewport Object. Why: The phone menu exists only at 960px wide and below. How: This is the phone size the menu link checks use.
const PLA_PAT_STR = '/places/254-cafe';                                                 // What: Place Path String. Why: The section links belong to a place's own page. How: This is the path of 254 Cafe's page, which every check opens.
const SEC_LIN_ARR = [ [ 'Menu', 'menu' ], [ 'Visit', 'visit' ], [ 'About', 'about' ] ]; // What: Section Link Array. Why: Each of the bar's section links leads to its own section. How: Each row pairs a link's label with its section's ID.
const SPO_NAM_ARR = [ 'bar', 'phone menu' ];                                            // What: Spot Name Array. Why: The section links are reached in the bar on a wide screen and in the phone menu on a narrow one. How: Each entry names one of the two for the test titles and the link helper.

// #endregion Constants



// #region Helpers

// #region opeRouFun

/**
 * opeRouFun = Open Route Function
 *
 * @summary
 * Opens one route at one viewport size, ready to be used: it sizes the
 * viewport, counts every hashchange event the page fires
 * ({@link hasCouFun}), so a check can tell that no plain jump to a section
 * ever put a hash in the address, loads the path, and waits for the web
 * fonts, so positions read afterwards are final and a click can't miss a
 * link that a late font moves.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param curPagObj - Current Page Object: The page to open the route on.
 * @param rouPatStr - Route Path String: The route to load.
 * @param vieSizObj - Viewport Size Object: {@link DES_VIE_OBJ} or
 *                    {@link PHO_VIE_OBJ}.
 *
 * @returns A promise that settles once the route is loaded and its fonts are
 *          ready, with no value.
 *
 * @example
 * ```ts
 * opeRouFun(page, PLA_PAT_STR, DES_VIE_OBJ) // => Promise<void>
 * ```
 *
*/

async function opeRouFun ( curPagObj : Page, rouPatStr : string, vieSizObj : { height : number, width : number } ) : Promise< void > {


	await curPagObj.setViewportSize( vieSizObj ); // What: Viewport Size Call. Why: The bar's links and the phone menu depend on the width. How: This sizes the page before it loads.

	await hasCouFun( curPagObj ); // What: Hash Counter Call. Why: A plain jump that put a hash in the address could see the page clear it again, so the address alone couldn't show it happened. How: This counts the page's hashchange events from its first script.

	await curPagObj.goto( rouPatStr ); // What: Route Load Call. Why: Each check starts from a fresh load. How: This opens the path on the suite's dev server.

	await curPagObj.evaluate( () => document.fonts.ready ); // What: Fonts Ready Wait. Why: Positions measured before the fonts load would shift, and a click could miss a link the fonts move. How: This waits until the fonts the page uses have loaded.


}

// #endregion opeRouFun



// #region linReaFun

/**
 * linReaFun = Link Ready Function
 *
 * @summary
 * Opens 254 Cafe's page with one of the bar's links ready to click, and
 * returns that link: at the desktop size for the bar, where the links show
 * in the bar itself, and at the phone size with the menu opened through its
 * toggle for the phone menu, where they show only in the open menu.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param curPagObj - Current Page Object: The page to open the place on.
 * @param spoNamStr - Spot Name String: Where the link is reached, an entry
 *                    of {@link SPO_NAM_ARR}.
 * @param linLabStr - Link Label String: The link's accessible name.
 *
 * @returns A promise that resolves with the link's locator.
 *
 * @example
 * ```ts
 * linReaFun(page, 'phone menu', 'Visit') // => the menu's "Visit" link
 * ```
 *
*/

async function linReaFun ( curPagObj : Page, spoNamStr : string, linLabStr : string ) : Promise< Locator > {


	const menLinBoo = spoNamStr === 'phone menu'; // What: Menu Link Boolean. Why: Only a menu link needs a phone's width and the menu opened first. How: This is true for the phone menu.


	await opeRouFun( curPagObj, PLA_PAT_STR, menLinBoo ? PHO_VIE_OBJ : DES_VIE_OBJ ); // What: Place Open Call. Why: The bar's own links show above 960px wide, and the menu only at 960px and below. How: This opens the place's page at the size the spot needs.



	if ( menLinBoo ) await curPagObj.getByRole( 'button', { name : 'Toggle menu' } ).click(); // What: Menu Open Guard. Why: A menu link is clickable only with the menu open. How: For the phone menu, this opens it through its toggle.



	return curPagObj.getByRole( 'banner' ).getByRole( 'link', { exact : true, name : linLabStr } ); // What: Link Return. Why: The caller clicks or reads the link. How: This finds it in the bar, which holds the menu too, by its exact name.


}

// #endregion linReaFun



// #region secGapFun

/**
 * secGapFun = Section Gap Function
 *
 * @summary
 * Reads how far a section's top edge sits from where a jump to it should
 * leave it, in pixels: at the top of the screen, unless the page can't
 * scroll far enough, as for a section near its end. Zero means the section
 * landed there, to the nearest pixel.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param curPagObj - Current Page Object: The page holding the section.
 * @param secIdeStr - Section Identifier String: The section's ID.
 *
 * @returns A promise that resolves with the gap in pixels, positive when
 *          the section sits too low.
 *
 * @example
 * ```ts
 * secGapFun(page, 'visit') // => 0
 * ```
 *
*/

async function secGapFun ( curPagObj : Page, secIdeStr : string ) : Promise< number > {


	return curPagObj.evaluate( ( tarIdeStr ) => { // What: Gap Measure Return. Why: The section's position is read in the page. How: This works out where the section should land and returns how far it is from there.


		const docRooEle = document.documentElement;                                          // What: Document Root Element. Why: The scroll range belongs to the root. How: This reads it.
		const secTopNum = document.getElementById( tarIdeStr )!.getBoundingClientRect().top; // What: Section Top Number. Why: The section's position on screen is what's checked. How: This reads its top edge from the viewport's top. // What: Non-Null Note. Why: getElementById can return null. How: Each caller passes the ID of a section the place's page renders.
		const maxScrNum = docRooEle.scrollHeight - docRooEle.clientHeight;                   // What: Maximum Scroll Number. Why: A jump can't scroll past the page's end. How: This is the furthest the page can scroll.
		const tarScrNum = Math.min( maxScrNum, secTopNum + window.scrollY );                 // What: Target Scroll Number. Why: The page scrolls as far toward the section as it can. How: This caps the scroll that would put the section's top at the screen's top at the page's range.



		return Math.round( secTopNum - ( secTopNum + window.scrollY - tarScrNum ) ); // What: Gap Return. Why: The caller compares the section with its landing spot. How: This subtracts the landing spot's top from the section's.


	}, secIdeStr ); // What: Measuring Argument. Why: The page can't read this function's parameters. How: This hands the section's ID into the page.


}

// #endregion secGapFun

// #endregion Helpers



// #region Module Init

test.use( { reducedMotion : 'reduce' } ); // What: Reduced Motion Setting. Why: A jump should land at once, so its target can be read right away, in a new tab too. How: This makes every page of each test match prefers-reduced-motion, which turns smooth scrolling off.



for ( const spoNamStr of SPO_NAM_ARR ) { // What: Bar Contents Loop. Why: A place's page swaps the bar's contents in the bar itself and in the phone menu. How: This declares one test per entry of SPO_NAM_ARR.


	test( `the ${ spoNamStr } on a place's page offers its section links and call button in place of the guide's links`, async ( { page : curPagObj } ) => { // What: Bar Contents Test. Why: On a place's page the bar works as the place's own, leading to its sections and its phone rather than the guide's pages. How: This readies the call button, then checks its address and which links sit beside it.


		const calLinObj = await linReaFun( curPagObj, spoNamStr, 'Call 417-282-1520' );         // What: Call Link Object. Why: The bar's button calls the place. How: This opens the place's page with the spot's links showing and finds the button by its words.
		const barNavObj = curPagObj.getByRole( 'navigation', { exact : true, name : 'Main' } ); // What: Bar Navigation Object. Why: The links are counted where the bar and the menu both keep them. How: This finds the bar's navigation by its name.


		await expect( calLinObj ).toHaveAttribute( 'href', 'tel:+14172821520' );                                             // What: Call Address Assertion. Why: A tap on the button should call the place. How: This checks its address is the place's number as a tel: link.
		await expect( barNavObj.getByRole( 'link', { name : /^(Menu|Visit|About)$/ } ) ).toHaveCount( 3 );                   // What: Section Links Assertion. Why: The bar leads to each of the page's sections. How: This checks it holds one link per section.
		await expect( barNavObj.getByRole( 'link', { name : /^(Home|Places|Contact|Add your place)$/ } ) ).toHaveCount( 0 ); // What: Guide Links Absent Assertion. Why: The guide's own page links and button give way to the place's. How: This checks none of them is in the bar.


	} );


}



for ( const spoNamStr of SPO_NAM_ARR ) { // What: Plain Click Spot Loop. Why: A section link is clicked in the bar on a wide screen and in the phone menu on a narrow one. How: This declares each link's test once per entry of SPO_NAM_ARR.


	for ( const [ linLabStr, secIdeStr ] of SEC_LIN_ARR ) { // What: Plain Click Link Loop. Why: Each section link leads to its own section. How: This declares one test per row of SEC_LIN_ARR.


		test( `a plain click on the ${ spoNamStr }'s "${ linLabStr }" link scrolls to its section and leaves the address alone`, async ( { page : curPagObj } ) => { // What: Plain Click Test. Why: A section link has to take the visitor to its section without a hash, and close the menu it was chosen from. How: This clicks the link and checks the section's position, the address, that no hashchange fired, and that the menu is closed.


			const linCurObj = await linReaFun( curPagObj, spoNamStr, linLabStr ); // What: Link Current Object. Why: The click needs its link showing. How: This opens the place's page with the spot's links showing and finds the row's link.


			await linCurObj.click(); // What: Link Click Call. Why: This is the action under test. How: This clicks the link plainly.

			await expect.poll( async () => Math.abs( await secGapFun( curPagObj, secIdeStr ) ) ).toBeLessThan( 1 ); // What: Section Position Assertion. Why: The section should land at the top of the screen. How: This waits until its top sits less than a pixel from where the jump should leave it.

			await expect( curPagObj ).toHaveURL( PLA_PAT_STR );                                                                                          // What: Clean Address Assertion. Why: The address bar should stay free of hashes. How: This checks the URL is still the place's path alone.
			await expect( curPagObj.getByRole( 'button', { includeHidden : true, name : 'Toggle menu' } ) ).toHaveAttribute( 'aria-expanded', 'false' ); // What: Menu Closed Assertion. Why: Choosing a link in the phone menu should close it. How: This checks the toggle, hidden on a wide screen, reports the menu closed.
			await expect( curPagObj.locator( '[inert]' ) ).toHaveCount( 0 );                                                                             // What: Page Restored Assertion. Why: The page behind a closed menu has to be usable again. How: This checks nothing is left inert.

			expect( await curPagObj.evaluate( () => ( window as unknown as { __hasChaNum : number } ).__hasChaNum ) ).toBe( 0 ); // What: No Hash Jump Assertion. Why: A plain jump would have put a hash in the address, even if the page cleared it again. How: This checks the page never fired a hashchange event. // What: Type Assertion Note. Why: The window has no such field in its type. How: The as names the one the counter adds.


		} );


	}


}



for ( const [ cliKinStr, cliOptObj ] of CLI_KIN_ARR ) { // What: Modified Click Loop. Why: Each way of asking for a new tab gets its own checks. How: This declares every spot's and link's test once per row of CLI_KIN_ARR.


	for ( const spoNamStr of SPO_NAM_ARR ) { // What: New Tab Spot Loop. Why: A section link opens a new tab from the bar and from the phone menu. How: This declares each link's test once per entry of SPO_NAM_ARR.


		for ( const [ linLabStr, secIdeStr ] of SEC_LIN_ARR ) { // What: New Tab Link Loop. Why: Every section link has to open its section in a new tab. How: This declares one test per row of SEC_LIN_ARR.


			test( `a ${ cliKinStr } click on the ${ spoNamStr }'s "${ linLabStr }" link opens its section in a new tab`, async ( { page : curPagObj } ) => { // What: New Tab Test. Why: A visitor opening a section in a new tab should land on it there, while the page they clicked from stays put and the menu the link was in closes. How: This makes the click, then checks the new tab's section and address and the original page's address, scroll, and menu.


				const linCurObj = await linReaFun( curPagObj, spoNamStr, linLabStr ); // What: Link Current Object. Why: The click needs its link showing. How: This opens the place's page with the spot's links showing and finds the row's link.

				const oriScrNum = await curPagObj.evaluate( () => window.scrollY ); // What: Original Scroll Number. Why: The page clicked from should stay where it was. How: This reads its scroll just before the click.
				const oriUrlStr = curPagObj.url();                                  // What: Original URL String. Why: The page clicked from shouldn't navigate. How: This reads its address just before the click.
				const newTabPro = curPagObj.context().waitForEvent( 'page' );       // What: New Tab Promise. Why: The click opens its page in a new tab. How: This waits for the browser context to report a new page, set up before the click so it can't be missed.


				await linCurObj.click( cliOptObj ); // What: Modified Click Call. Why: This is the action under test. How: This clicks the link the way the loop's row says.


				const newTabObj = await newTabPro; // What: New Tab Object. Why: The section should open in the new tab. How: This is the page the click opened.


				await expect( newTabObj.locator( `#${ secIdeStr }` ) ).toBeVisible(); // What: Section Render Wait. Why: The new tab loads the page from scratch, so the section has to exist before it's measured. How: This waits until the row's section is on the page.
				await expect( newTabObj ).toHaveURL( PLA_PAT_STR );                   // What: New Tab Address Assertion. Why: The new tab's hash should be cleared once used. How: This waits until its URL is the place's path alone.

				await expect.poll( async () => Math.abs( await secGapFun( newTabObj, secIdeStr ) ) ).toBeLessThan( 1 ); // What: New Tab Position Assertion. Why: The new tab should land on the section and stay there once its hash is cleared. How: This waits until the section sits less than a pixel from where the jump should leave it.

				await expect( curPagObj.getByRole( 'button', { includeHidden : true, name : 'Toggle menu' } ) ).toHaveAttribute( 'aria-expanded', 'false' ); // What: Menu Closed Assertion. Why: Choosing a link in the phone menu should close it, wherever the link opens. How: This checks the toggle, hidden on a wide screen, reports the menu closed.
				await expect( curPagObj.locator( '[inert]' ) ).toHaveCount( 0 );                                                                             // What: Page Restored Assertion. Why: The page behind a closed menu has to be usable again. How: This checks nothing is left inert.

				expect( curPagObj.url() ).toBe( oriUrlStr );                                  // What: Original Address Assertion. Why: The page clicked from shouldn't navigate. How: This checks its address is unchanged.
				expect( await curPagObj.evaluate( () => window.scrollY ) ).toBe( oriScrNum ); // What: Original Scroll Assertion. Why: The page clicked from should stay where it was. How: This checks its scroll is unchanged.


			} );


		}


	}


}



for ( const [ linLabStr, secIdeStr ] of SEC_LIN_ARR ) { // What: Hash Arrival Loop. Why: Each section can be arrived at by its address, from a bookmark, a shared link, or a new tab. How: This declares one test per row of SEC_LIN_ARR.


	test( `arriving at the ${ linLabStr } section's address lands on it and clears the hash without a new history entry`, async ( { page : curPagObj } ) => { // What: Hash Arrival Test. Why: An address with a section's hash should open on that section and then read clean, without leaving the hashed address behind for Back to return to. How: This loads the place's path with the section's hash, then checks the address, the section's position, and that the history is no longer than when the page began.


		await curPagObj.addInitScript( () => { ( window as unknown as { __hisLenNum : number } ).__hisLenNum = history.length; } ); // What: History Length Script. Why: Clearing the hash by adding an entry would lengthen the history. How: This records the history's length on the window before any of the page's own script runs. // What: Type Assertion Note. Why: The window has no such field in its type. How: The as names the one this script adds.

		await opeRouFun( curPagObj, `${ PLA_PAT_STR }#${ secIdeStr }`, DES_VIE_OBJ ); // What: Hashed Address Open Call. Why: The check starts from an address that names a section. How: This loads the place's path with the section's hash at desktop size.

		await expect( curPagObj ).toHaveURL( PLA_PAT_STR ); // What: Hash Cleared Assertion. Why: The hash should be cleared once it has been used. How: This waits until the URL is the place's path alone.

		await expect.poll( async () => Math.abs( await secGapFun( curPagObj, secIdeStr ) ) ).toBeLessThan( 1 ); // What: Section Position Assertion. Why: The page should land on the section and stay there once the hash is cleared. How: This waits until the section sits less than a pixel from where the jump should leave it.

		expect( await curPagObj.evaluate( () => history.length - ( window as unknown as { __hisLenNum : number } ).__hisLenNum ) ).toBe( 0 ); // What: No New Entry Assertion. Why: The clean address should replace the hashed one rather than follow it. How: This checks the history is as long as it was when the page began. // What: Type Assertion Note. Why: The window has no such field in its type. How: The as names the one the init script adds.
		expect( await curPagObj.evaluate( () => ( window as unknown as { __hasChaNum : number } ).__hasChaNum ) ).toBe( 0 );                  // What: No Hash Change Assertion. Why: Clearing the hash should rewrite the address, not jump the page again. How: This checks the page never fired a hashchange event. // What: Type Assertion Note. Why: The window has no such field in its type. How: The as names the one the counter adds.


	} );


}



test.describe( 'with smooth scrolling on', () => { // What: Smooth Scrolling Group. Why: With motion allowed the stylesheet scrolls smoothly, and a section link's glide and a hashed arrival still have to end on the section. How: This runs its checks with motion allowed.


	test.use( { reducedMotion : 'no-preference' } ); // What: Motion Allowed Setting. Why: The stylesheet scrolls smoothly only when motion is allowed. How: This makes these checks' pages match no reduced-motion preference.



	test( `a plain click on the bar's "Visit" link glides to its section and leaves the address alone`, async ( { page : curPagObj } ) => { // What: Smooth Click Test. Why: With motion allowed the link scrolls smoothly, and the glide still has to end on the section without a hash. How: This checks smooth scrolling is on, clicks the link, and waits for the section's position, then checks the address and that no hashchange fired.


		const linCurObj = await linReaFun( curPagObj, 'bar', 'Visit' ); // What: Link Current Object. Why: The click needs its link showing. How: This opens the place's page at desktop size and finds the bar's "Visit" link.


		expect( await curPagObj.evaluate( () => getComputedStyle( document.documentElement ).scrollBehavior ) ).toBe( 'smooth' ); // What: Smooth Scrolling Assertion. Why: The check is only meaningful with smooth scrolling in force. How: This reads the root's scroll behavior.

		await curPagObj.evaluate( () => Promise.all( document.getAnimations().filter( ( aniCurObj ) => aniCurObj.effect?.getComputedTiming().endTime !== Infinity ).map( ( aniCurObj ) => aniCurObj.finished ) ) ); // What: Entrance Settle Wait. Why: A glide started while the page's entrance fade is still raising it aims at where the section sits mid-rise, so it ends a few pixels off once the rise finishes. How: This waits until every animation on the page that ends has finished.

		await linCurObj.click(); // What: Link Click Call. Why: This is the action under test. How: This clicks the link plainly.

		await expect.poll( async () => Math.abs( await secGapFun( curPagObj, 'visit' ) ) ).toBeLessThan( 1 ); // What: Section Position Assertion. Why: The glide should end with the section at the top of the screen. How: This waits until its top sits less than a pixel from where the jump should leave it.

		await expect( curPagObj ).toHaveURL( PLA_PAT_STR ); // What: Clean Address Assertion. Why: The address bar should stay free of hashes. How: This checks the URL is still the place's path alone.

		expect( await curPagObj.evaluate( () => ( window as unknown as { __hasChaNum : number } ).__hasChaNum ) ).toBe( 0 ); // What: No Hash Jump Assertion. Why: A plain jump would have put a hash in the address, even if the page cleared it again. How: This checks the page never fired a hashchange event. // What: Type Assertion Note. Why: The window has no such field in its type. How: The as names the one the counter adds.


	} );



	test( "arriving at the Visit section's address lands on it and clears the hash", async ( { page : curPagObj } ) => { // What: Smooth Arrival Test. Why: An arrival is a landing, not a movement, so it has to end on the section with motion allowed too. How: This loads the place's path with the Visit section's hash, then checks the address and that the section sits within the entrance fade's travel of its landing spot.


		await opeRouFun( curPagObj, `${ PLA_PAT_STR }#visit`, DES_VIE_OBJ ); // What: Hashed Address Open Call. Why: The check starts from an address that names a section. How: This loads the place's path with the Visit section's hash at desktop size.

		await expect( curPagObj ).toHaveURL( PLA_PAT_STR ); // What: Hash Cleared Assertion. Why: The hash should be cleared once it has been used. How: This waits until the URL is the place's path alone.

		await expect.poll( async () => Math.abs( await secGapFun( curPagObj, 'visit' ) ) ).toBeLessThanOrEqual( 26 ); // What: Section Position Assertion. Why: The page should land on the section and stay there once the hash is cleared, though the jump can run while the page's entrance fade is still raising it into place. How: This waits until the section sits within 26px of where the jump should leave it, just over the distance the entrance travels.


	} );


} );

// #endregion Module Init


