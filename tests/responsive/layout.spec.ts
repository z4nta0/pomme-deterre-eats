


// #region Imports

import { expect    } from '@playwright/test';     // What: Expect. Why: Each width passes only when its layout holds together. How: This asserts each problem list is empty.
import { opeStaFun } from '../support/states.ts'; // What: Open State Function. Why: Each width is measured settled. How: This loads the page and waits for it.
import { test      } from '@playwright/test';     // What: Test. Why: Each page at each width is its own test. How: This declares them.

// #endregion Imports



/**
 * layout.spec.ts = Layout Spec
 *
 * @summary
 * Measures every route, the listing with a search nothing matches, the 404
 * page, and the open phone menu across a range of screen widths, in whichever
 * engine the project runs, and fails a width whose layout breaks: the page
 * scrolling sideways, a visible element reaching past either edge of the
 * screen (unless an ancestor clips it on purpose, which doesn't excuse a link
 * or button cut off at the edge by a container that hides its overflow), text
 * spilling out of its own box, or two controls a visitor can reach
 * overlapping each other. The widths run from 280px, below WCAG's 320px
 * reflow width, to 1,920px, and include a pixel either side of each of the
 * site's breakpoints, where a layout switches and is most likely to crowd.
 * Pages open under reduced motion, which changes nothing about the layout but
 * skips the wait for entrance animations. Adapted from tech-geek-dev.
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

type LayCasTyp = { // What: Layout Case Type. Why: Each test measures one page in one state. How: This names the case, its path, and whether it opens the menu.


	ideStr : string,  // What: Identifier String. Why: Each test names the case it measures. How: This becomes part of the test title.
	menBoo : boolean, // What: Menu Boolean. Why: The open menu is measured as its own case. How: This is true when the case opens it.
	patStr : string   // What: Path String. Why: Each case opens one route. How: This is the path loaded from the dev server.


};

const LAY_CAS_ARR : LayCasTyp[] = [ // What: Layout Case Array. Why: Every page and the open menu are measured the same way. How: Each row names a case, its path, and whether it opens the menu.


	{ ideStr : 'home',                menBoo : false, patStr : '/'                }, // What: Home Case. Why: The home page lays out several sections, such as the hero. How: This measures it as loaded.
	{ ideStr : 'places',              menBoo : false, patStr : '/places'          }, // What: Places Case. Why: The Places page lays out several parts, such as the place cards. How: This measures it as loaded.
	{ ideStr : 'places-empty',        menBoo : false, patStr : '/places?q=zzzz'   }, // What: Places Empty Case. Why: A search that matches nothing swaps the cards for the empty note. How: This measures the listing with a query no place matches.
	{ ideStr : 'place-254-cafe',      menBoo : false, patStr : '/places/254-cafe' }, // What: Place 254 Cafe Case. Why: A place's own page lays out several parts, such as its menu's columns. How: This measures 254 Cafe's page as loaded.
	{ ideStr : 'about',               menBoo : false, patStr : '/about'           }, // What: About Case. Why: The About page lays out several parts, such as the sidebar panels. How: This measures it as loaded.
	{ ideStr : 'contact',             menBoo : false, patStr : '/contact'         }, // What: Contact Case. Why: The Contact page lays out several parts, such as the form. How: This measures it as loaded.
	{ ideStr : 'privacy',             menBoo : false, patStr : '/privacy'         }, // What: Privacy Case. Why: The Privacy page holds headed paragraphs under the shared band. How: This opens it.
	{ ideStr : 'not-found',           menBoo : false, patStr : '/missing'         }, // What: Not Found Case. Why: Every unknown address lands on the 404 page. How: This measures an address the site doesn't have.
	{ ideStr : 'menu',                menBoo : true,  patStr : '/'                }, // What: Menu Case. Why: The open menu stacks the page links its own way. How: This measures the home page with the menu open.
	{ ideStr : 'place-254-cafe-menu', menBoo : true,  patStr : '/places/254-cafe' }, // What: Place 254 Cafe Menu Case. Why: On a place's page the open menu stacks the place's section links and its call button. How: This measures 254 Cafe's page with the menu open.

	{ ideStr : 'place-hermitage', menBoo : false, patStr : '/places/hermitage-coffee-shop' }, // What: Place Hermitage Case. Why: A place with no logo and no posted menu lays its hero and About section out without them. How: This measures Hermitage Coffee Shop's page as loaded.

	{ ideStr : 'place-hickamo', menBoo : false, patStr : '/places/hickamo-country-store-cafe' } // What: Place Hickamo Case. Why: A place with a site of its own lays out a wide logo, its own buttons, and a menu link in place of a full menu. How: This measures Hickamo Country Store Cafe's page as loaded.


];



const MEN_MAX_NUM = 960;                                                                                         // What: Menu Maximum Number. Why: The phone menu exists only up to the bar's 960px breakpoint. How: A menu case is measured only at widths up to this.
const WID_LIS_ARR = [ 280, 320, 360, 390, 440, 441, 480, 481, 640, 641, 768, 960, 961, 1280, 1439, 1440, 1920 ]; // What: Width List Array. Why: Layouts crowd at the narrowest widths and switch at the breakpoints. How: This lists common screen widths (such as 390px, a phone) plus the site's 440px, 480px, 640px, and 960px breakpoints with the pixel past each, and 1,440px, where the background's contour lines appear, with the pixel before it.

// #endregion Constants



// #region Helpers

// #region layProFun

/**
 * layProFun = Layout Problems Function
 *
 * @summary
 * Runs inside the page and returns every layout problem it finds, each naming
 * the element by its tag and its first class (just the readable part, once
 * that class comes from a hashed CSS module). The page scrolling sideways is
 * one problem. A visible element counts as spilling past an edge when it
 * reaches more than a pixel beyond the viewport and no ancestor below the body
 * clips its overflow (the body hides sideways overflow on every page, so it
 * would excuse everything); one moved wholly off-screen, like the form's
 * honeypot, is hidden on purpose and doesn't count. And a reachable control
 * (see below) counts as cut off when it reaches past an edge inside an
 * ancestor that hides its overflow, since a clipped button is still half
 * hidden, while one in a container that scrolls can be scrolled to. An element
 * with text of its own spills its box when a line of that text runs more than
 * a pixel past either inner edge and it doesn't clip or scroll its content; a
 * decoration drawn past the text on purpose doesn't count, and inline elements
 * and SVG text are skipped, since they have no box width of their own. Two
 * reachable controls (links and buttons that are visible, in the tab order,
 * and not inside inert content) overlap when a box of one shares more than a
 * pixel of area with a box of the other and neither holds the other, where a
 * link wrapped across lines has one box per line. Passed to Playwright's
 * evaluate, so it can't read anything from this file.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param void - This function takes no parameters.
 *
 * @returns Every layout problem found.
 * @see {@link proLisArr}
 *
 * @example
 * ```ts
 * page.evaluate(layProFun) // => [ 'a.navBraAnc overlaps button.navTogBut' ]
 * ```
 *
*/

function layProFun () : string[] {


	const vieWidNum = document.documentElement.clientWidth; // What: Viewport Width Number. Why: Edges and sideways scrolling are measured against the visible width. How: This reads the root's width without its scrollbar.

	const proLisArr : string[] = []; // What: Problem List Array. Why: Every problem should be reported, not just the first. How: This collects them.



	const desEleFun = ( desCurEle : Element ) => `${ desCurEle.tagName.toLowerCase() }${ desCurEle.classList.length ? '.' + ( desCurEle.classList[ 0 ].split( '_' )[ 1 ] || desCurEle.classList[ 0 ] ) : '' }`; // What: Describe Element Function. Why: A problem should name the element in terms of the source. How: This joins the tag with its first class, keeping only the readable part when it's a hashed module class.



	const cliAncFun = ( cliCurEle : Element ) => { // What: Clipped Ancestor Function. Why: An element an ancestor clips can reach past the edge without showing there. How: This reports whether any ancestor below the body hides, clips, or scrolls its overflow.


		for ( let ancCurEle = cliCurEle.parentElement; ancCurEle && ancCurEle !== document.body; ancCurEle = ancCurEle.parentElement ) if ( getComputedStyle( ancCurEle ).overflowX !== 'visible' ) return true; // What: Ancestor Overflow Loop. Why: Any clipping container inside the page contains the element, while the body, which the shared base styles set to hide sideways overflow on every page, would otherwise excuse every element and hide real spills. How: This walks up the tree and returns as soon as one doesn't show its overflow.



		return false; // What: Unclipped Return. Why: No ancestor clips the element, so its spill would show. How: This reports that none was found.


	};



	const hidAncFun = ( hidCurEle : Element ) => { // What: Hidden Ancestor Function. Why: A control cut off inside a container that scrolls can still be scrolled to, but one cut off inside a container that hides its overflow can't be reached at all. How: This reports whether any ancestor below the body hides or clips its overflow, leaving out ones that scroll.


		for ( let ancCurEle = hidCurEle.parentElement; ancCurEle && ancCurEle !== document.body; ancCurEle = ancCurEle.parentElement ) if ( [ 'clip', 'hidden' ].includes( getComputedStyle( ancCurEle ).overflowX ) ) return true; // What: Ancestor Hidden Overflow Loop. Why: Any hiding container cuts its content off for good. How: This walks up the tree and returns as soon as one hides or clips its overflow.



		return false; // What: Not Hidden Return. Why: No ancestor hides the element's overflow, so either it shows or it can be scrolled to. How: This reports that none was found.


	};



	const texSpiFun = ( texCurEle : Element ) => { // What: Text Spill Function. Why: Only the element's own text running out of its box is a spill, not a decoration drawn past it on purpose, such as an underline or highlight reaching past an italic line. How: This measures every line of the element's own text and reports whether any runs more than a pixel past either inner edge of its box.


		const boxRecObj = texCurEle.getBoundingClientRect();     // What: Box Rect Object. Why: The text is measured against the element's own box. How: This measures the box.
		const boxLefNum = boxRecObj.left + texCurEle.clientLeft; // What: Box Left Number. Why: Text may reach the padding but not the border. How: This is the inner left edge, just inside the left border.
		const boxRigNum = boxLefNum + texCurEle.clientWidth;     // What: Box Right Number. Why: Text may reach the padding but not the border. How: This is the inner right edge, the inner width past the left one.
		const ranTexObj = document.createRange();                // What: Range Text Object. Why: A range measures text by its lines rather than by the element's box. How: This creates one to point at each text node in turn.


		for ( const chiCurNod of texCurEle.childNodes ) { // What: Text Node Loop. Why: Only the element's own text counts, since each child element is measured on its own. How: This walks the element's direct children.


			if ( chiCurNod.nodeType !== Node.TEXT_NODE ) continue; // What: Text Node Guard. Why: Child elements aren't the element's own text. How: This skips anything that isn't a text node.



			ranTexObj.selectNodeContents( chiCurNod ); // What: Range Select Call. Why: The range has to cover this text node's lines. How: This points the range at the node's whole text.


			for ( const linRecObj of ranTexObj.getClientRects() ) if ( linRecObj.right > boxRigNum + 1 || linRecObj.left < boxLefNum - 1 ) return true; // What: Line Spill Loop. Why: Any one line past an inner edge is a spill. How: This checks each line's box and returns as soon as one runs more than a pixel past either edge.


		}



		return false; // What: No Spill Return. Why: Every line of the element's own text fits its box. How: This reports that none ran past an edge.


	};



	const recOveFun = ( oneRecObj : DOMRect, twoRecObj : DOMRect ) => { // What: Rect Overlap Function. Why: Two boxes overlap only where both their spans cross, and a shared edge or corner isn't a real overlap. How: This reports whether the two boxes cross both ways and share more than a pixel of area.


		const oveHeiNum = Math.min( oneRecObj.bottom, twoRecObj.bottom ) - Math.max( oneRecObj.top, twoRecObj.top ); // What: Overlap Height Number. Why: Two boxes overlap only where both their spans cross. How: This measures how far their vertical spans cross.
		const oveWidNum = Math.min( oneRecObj.right, twoRecObj.right ) - Math.max( oneRecObj.left, twoRecObj.left ); // What: Overlap Width Number. Why: Two boxes overlap only where both their spans cross. How: This measures how far their horizontal spans cross.

		const areOveBoo = oveWidNum * oveHeiNum > 1; // What: Area Overlap Boolean. Why: A shared edge or corner isn't a real overlap. How: This checks they share more than a pixel of area.
		const heiOveBoo = oveHeiNum > 0;             // What: Height Overlap Boolean. Why: Boxes overlap only where their vertical spans cross. How: This checks they do.
		const widOveBoo = oveWidNum > 0;             // What: Width Overlap Boolean. Why: Boxes overlap only where their horizontal spans cross. How: This checks they do.

		const recOveBoo = widOveBoo && heiOveBoo && areOveBoo; // What: Rect Overlap Boolean. Why: All three together mean the two boxes cover each other. How: This combines them.



		return recOveBoo; // What: Rect Overlap Return. Why: The pair loop asks this of every pair of boxes. How: This hands back whether the two overlap.


	};



	if ( document.documentElement.scrollWidth > vieWidNum ) proLisArr.push( `the page scrolls sideways by ${ document.documentElement.scrollWidth - vieWidNum }px` ); // What: Sideways Scroll Check. Why: Nobody should have to scroll sideways to read the page. How: This records how far the page reaches past the visible width.



	for ( const layCurEle of document.body.querySelectorAll( '*' ) ) { // What: Element Loop. Why: Any element can spill. How: This measures each one in turn.


		const recCurObj = layCurEle.getBoundingClientRect(); // What: Rect Current Object. Why: Edges are judged from the element's box. How: This measures it.
		const styCurObj = getComputedStyle( layCurEle );     // What: Style Current Object. Why: Hidden and inline elements are judged differently. How: This reads its computed styles.

		const hidStyBoo = styCurObj.visibility !== 'visible'; // What: Hidden Style Boolean. Why: A hidden element doesn't show. How: This checks its computed visibility.
		const zerHeiBoo = !recCurObj.height;                  // What: Zero Height Boolean. Why: An element with no height takes no room. How: This checks its box has no height.
		const zerWidBoo = !recCurObj.width;                   // What: Zero Width Boolean. Why: An element with no width takes no room. How: This checks its box has no width.

		const invEleBoo = zerWidBoo || zerHeiBoo || hidStyBoo; // What: Invisible Element Boolean. Why: Any one of these means the element can't break the layout. How: This combines them.


		if ( invEleBoo ) continue; // What: Invisible Element Guard. Why: An element that takes no room or doesn't show can't break the layout. How: This skips it.



		const ancCliBoo = cliAncFun( layCurEle );                                        // What: Ancestor Clipped Boolean. Why: An element an ancestor clips doesn't show past the edge. How: This checks for a clipping ancestor.
		const lefSpiBoo = recCurObj.left < -1 && recCurObj.right > 0;                    // What: Left Spill Boolean. Why: Content past the left edge is cut off, while an element moved wholly off-screen, like the form's honeypot, is hidden on purpose. How: This checks the box starts more than a pixel before the viewport while still ending on screen.
		const rigSpiBoo = recCurObj.right > vieWidNum + 1 && recCurObj.left < vieWidNum; // What: Right Spill Boolean. Why: Content past the right edge is cut off or forces sideways scrolling, while an element moved wholly off-screen is hidden on purpose. How: This checks the box reaches more than a pixel beyond the viewport's right while still starting on screen.

		const edgSpiBoo = ( rigSpiBoo || lefSpiBoo ) && !ancCliBoo; // What: Edge Spill Boolean. Why: Only an unclipped element past an edge breaks the layout. How: This combines them.


		if ( edgSpiBoo ) proLisArr.push( `${ desEleFun( layCurEle ) } spills past the ${ rigSpiBoo ? 'right' : 'left' } edge` ); // What: Edge Spill Check. Why: Content past the edge is cut off or forces sideways scrolling. How: This records an unclipped element that reaches more than a pixel beyond the viewport.



		const bloBoxBoo = styCurObj.display !== 'inline';                                                                                                // What: Block Box Boolean. Why: An inline element has no box width to compare with. How: This checks it isn't inline.
		const htmBoxBoo = layCurEle instanceof HTMLElement;                                                                                              // What: HTML Box Boolean. Why: SVG text is drawn at coordinates rather than laid out in a box, so it has no inner width to compare with. How: This checks the element is an HTML one.
		const ownTexBoo = [ ...layCurEle.childNodes ].some( ( chiCurNod ) => chiCurNod.nodeType === Node.TEXT_NODE && !!chiCurNod.textContent?.trim() ); // What: Own Text Boolean. Why: Only an element holding text itself can spill it. How: This checks its direct children for text that isn't just whitespace.
		const spiBoxBoo = texSpiFun( layCurEle ); // What: Spill Box Boolean. Why: Text running past its box has spilled out of it. How: This checks whether any line of the element's own text runs past an inner edge.
		const visOveBoo = styCurObj.overflowX === 'visible';                                                                                             // What: Visible Overflow Boolean. Why: Content a box clips or scrolls on purpose isn't a spill. How: This checks the box shows its overflow.

		const texSpiBoo = ownTexBoo && spiBoxBoo && visOveBoo && bloBoxBoo && htmBoxBoo; // What: Text Spill Boolean. Why: All five together mean text has spilled out of its box. How: This combines them.


		if ( texSpiBoo ) proLisArr.push( `${ desEleFun( layCurEle ) } spills its text past its box` ); // What: Text Spill Check. Why: Text outside its box overlaps its neighbors or gets cut off. How: This records the element.


	}



	const conEleArr = [ ...document.querySelectorAll( 'a, button' ) ].filter( ( conCurEle ) => { // What: Control Element Array. Why: Only controls a visitor can see and reach have to stay apart. How: This keeps every link and button that's visible, in the tab order, and outside inert content.


		const hasWidBoo = conCurEle.getBoundingClientRect().width > 0;            // What: Has Width Boolean. Why: A control with no width takes no room. How: This checks its box has width.
		const notIneBoo = !conCurEle.closest( '[inert]' );                        // What: Not Inert Boolean. Why: Controls inside inert content can't be reached. How: This checks no ancestor is inert.
		const tabOrdBoo = conCurEle.getAttribute( 'tabindex' ) !== '-1';          // What: Tab Order Boolean. Why: A control taken out of the tab order can't be reached. How: This checks it isn't tabindex -1.
		const visStyBoo = getComputedStyle( conCurEle ).visibility === 'visible'; // What: Visible Style Boolean. Why: A hidden control can't be seen. How: This checks its computed visibility.

		const reaConBoo = tabOrdBoo && notIneBoo && visStyBoo && hasWidBoo; // What: Reachable Control Boolean. Why: All four together mean a visitor can see and reach the control. How: This combines them.



		return reaConBoo; // What: Reachable Control Return. Why: The filter keeps only reachable controls. How: This keeps the control when it's reachable.


	} );



	conEleArr.forEach( ( conCurEle ) => { // What: Cut Off Control Loop. Why: A container that clips its overflow hides the spill, but a control cut off at the edge, like a menu button pushed half off a crowded bar, still can't be fully seen or reached, which the edge check above lets through. How: This records each reachable control partly on screen whose box runs more than a pixel past either edge inside an ancestor that hides its overflow.


		const conRecObj = conCurEle.getBoundingClientRect(); // What: Control Rect Object. Why: The control's edges are compared with the viewport's. How: This reads its box.



		if ( !hidAncFun( conCurEle ) ) return; // What: Unhidden Control Guard. Why: An unclipped control past the edge is already recorded as a spill, and one inside a scrolling container can be scrolled to. How: This skips both, keeping only controls a hiding container cuts off for good.



		if ( ( conRecObj.right > vieWidNum + 1 && conRecObj.left < vieWidNum ) || ( conRecObj.left < -1 && conRecObj.right > 0 ) ) proLisArr.push( `${ desEleFun( conCurEle ) } is cut off at the ${ conRecObj.right > vieWidNum + 1 ? 'right' : 'left' } edge` ); // What: Cut Off Control Check. Why: A reachable control inside a container that hides its overflow has to sit fully on screen. How: This records one that runs past an edge.


	} );



	conEleArr.forEach( ( oneCurEle, oneIndNum ) => conEleArr.slice( oneIndNum + 1 ).forEach( ( twoCurEle ) => { // What: Control Pair Loop. Why: Overlap is a property of two controls. How: This visits every pair once.


		const oneRecArr = [ ...oneCurEle.getClientRects() ]; // What: One Rect Array. Why: A link wrapped across lines draws one box per line, while its bounding box would also cover the words beside it, another link among them. How: This lists the first control's boxes.
		const twoRecArr = [ ...twoCurEle.getClientRects() ]; // What: Two Rect Array. Why: The pair's overlap is measured from both controls' boxes. How: This lists the second control's boxes.

		const anyOveBoo = oneRecArr.some( ( oneRecObj ) => twoRecArr.some( ( twoRecObj ) => recOveFun( oneRecObj, twoRecObj ) ) ); // What: Any Overlap Boolean. Why: One box of each control covering the other is enough. How: This checks every box of the first against every box of the second.
		const sepConBoo = !oneCurEle.contains( twoCurEle ) && !twoCurEle.contains( oneCurEle );                                    // What: Separate Control Boolean. Why: A control inside another overlaps it by design. How: This checks that neither holds the other.


		if ( anyOveBoo && sepConBoo ) proLisArr.push( `${ desEleFun( oneCurEle ) } overlaps ${ desEleFun( twoCurEle ) }` ); // What: Overlap Check. Why: Overlapping controls are hard to read and to tap. How: This records a pair of separate controls with boxes sharing more than a pixel of area.


	} ) );



	return proLisArr; // What: Problem List Return. Why: The test prints whatever was found. How: This hands back every problem collected.


}

// #endregion layProFun

// #endregion Helpers



// #region Module Init

test.describe.configure( { mode : 'parallel' } ); // What: Parallel Mode Call. Why: Each test opens its own state in its own page, so none depends on another, and run in sequence this file set the pace of the end of a run. How: This lets the file's tests spread across the workers.



for ( const layCasObj of LAY_CAS_ARR ) { // What: Case Loop. Why: Every page and the open menu are measured. How: This declares each case's tests.


	for ( const widCurNum of WID_LIS_ARR.filter( ( widFilNum ) => !layCasObj.menBoo || widFilNum <= MEN_MAX_NUM ) ) { // What: Width Loop. Why: Each case is measured at every width it exists at. How: This declares one test per width, skipping menu widths past the breakpoint.


		test( `${ layCasObj.ideStr } holds its layout at ${ widCurNum.toLocaleString( 'en-US' ) }px`, async ( { page : curPagObj } ) => { // What: Layout Test. Why: The layout should hold together at every width. How: This opens the case at the width and lists its layout problems.


			await curPagObj.emulateMedia( { reducedMotion : 'reduce' } ); // What: Reduced Motion Emulation. Why: Entrance animations don't change the layout, so waiting on them only slows the run. How: This makes the page match prefers-reduced-motion, which turns them off.

			await opeStaFun( curPagObj, { // What: Case Open Call. Why: The layout is measured settled. How: This opens the case's path at the width, opening the menu first for a menu case.


				heiNum : 900,              // What: Height Number. Why: Only the width changes this layout. How: Every case is measured at the same height.
				ideStr : layCasObj.ideStr, // What: Identifier String. Why: The state names its case. How: This reuses the case's name.
				patStr : layCasObj.patStr, // What: Path String. Why: The state opens the case's route. How: This reuses the case's path.
				widNum : widCurNum,        // What: Width Number. Why: The width is what this test varies. How: This sizes the viewport to the loop's width.

				...( layCasObj.menBoo ? { actFun : async ( actPagObj ) => { await actPagObj.getByRole( 'button', { name : 'Toggle menu' } ).click(); } } : {} ) // What: Menu Action Spread. Why: Only a menu case opens the menu. How: This adds the toggle click as the state's action for such a case.


			} );

			expect( await curPagObj.evaluate( layProFun ) ).toEqual( [] ); // What: No Layout Problems Assertion. Why: The width passes only with nothing spilling or overlapping. How: This compares the problems with an empty list, so a failure prints each one.


		} );


	}


}

// #endregion Module Init


