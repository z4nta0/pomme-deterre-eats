


// #region Imports

import { expect      } from '@playwright/test';      // What: Expect. Why: Each check passes only with no problems found. How: This asserts each problem list is empty.
import { FIL_STA_ARR } from '../support/places.ts';  // What: Filtered State Array. Why: A chosen town narrows the listing's cards and their count, a state a visitor reaches. How: This lists the Places states with a town chosen, one per width.
import { INV_STA_ARR } from '../support/contact.ts'; // What: Invalid State Array. Why: The Contact form after a refused empty send is a state a visitor reaches. How: This lists the Contact states after that send, one per width.
import { opeStaFun   } from '../support/states.ts';  // What: Open State Function. Why: Each check opens and settles its state first. How: This loads it and waits for it.
import { RES_STA_ARR } from '../support/contact.ts'; // What: Result State Array. Why: The Contact form's thank-you and error are states a visitor reaches too. How: This lists the Contact states with the form sent, one per result and width.
import { SOR_STA_ARR } from '../support/places.ts';  // What: Sorted State Array. Why: A chosen order reorders the listing's cards and fills its reverse toggle, a state a visitor reaches. How: This lists the sorted Places states.
import { STA_REC_ARR } from '../support/states.ts';  // What: State Record Array. Why: Every page state is checked. How: This lists them.
import { test        } from '@playwright/test';      // What: Test. Why: Each check of each state is its own test. How: This declares them.


import type { Page } from '@playwright/test'; // What: Page. Why: The helpers that drive the page take a Playwright page, while those that run inside it take none. How: This types the driving helpers' page parameters.

// #endregion Imports



/**
 * scripted.spec.ts = Scripted Spec
 *
 * @summary
 * The accessibility checks axe-core can't make, run on every page state in
 * whichever engine the project runs. Names: every link and button in the
 * accessibility tree has a name, and no name carries a decorative glyph such
 * as an arrow or an emoji, and a link that opens a new tab says so. Images: no
 * image's alt text runs past 100 characters, where WAVE starts warning.
 * Fields: every shown text field has a label and placeholder text. Keyboard:
 * no element uses a positive tabindex, and a Tab walk from the top of the page
 * reaches its end without getting trapped, never moves backwards through the
 * document, and lands only on stops that are on screen, not covered by
 * anything else, and visibly changed by focus. Reflow: at 320px wide, WCAG's
 * narrowest reflow width, nothing scrolls sideways. Motion: with reduced
 * motion requested, nothing animates or transitions for longer than 1ms from
 * the moment the page starts loading, and nothing is left running or waiting
 * once the state has opened. A failing names, images, fields, keyboard, or
 * motion check lists the problems it found, most of them by element.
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

const ALL_STA_ARR = [ ...STA_REC_ARR, ...RES_STA_ARR, ...FIL_STA_ARR, ...SOR_STA_ARR, ...INV_STA_ARR ]; // What: All State Array. Why: Every check runs on every page state, the Contact form's thank-you, error, and refused send and a listing narrowed to one town included. How: This joins the shared states with the result, filtered, and invalid states, in that order.
const ALT_MAX_NUM = 100;                                                                // What: Alternative Maximum Number. Why: Alt text past 100 characters is read as a long passage, and WAVE flags it. How: This is the most characters an image's alt text may hold.
const GLY_DEC_REG = /[←↑→↓·•]|\p{Extended_Pictographic}/u;                              // What: Glyph Decorative Regular Expression. Why: A decorative glyph inside a name is read aloud as noise, such as right arrow. How: This matches the arrows and dots a decorative glyph would add to a name, plus any emoji or pictograph.
const REF_WID_NUM = 320;                                                                // What: Reflow Width Number. Why: WCAG's reflow criterion asks for no sideways scrolling at 320 CSS pixels, the width of 1,280px at 400% zoom. How: This is the viewport width the reflow check opens each state at.
const REF_STA_ARR = ALL_STA_ARR.map( ( staRecObj ) => ( { ...staRecObj, ideStr : staRecObj.ideStr.replace( /-(desktop|phone)/, '' ), widNum : REF_WID_NUM } ) ).filter( ( staRecObj, staIndNum, staLisArr ) => staLisArr.findIndex( ( othRecObj ) => othRecObj.ideStr === staRecObj.ideStr ) === staIndNum ); // What: Reflow State Array. Why: A state's desktop and phone rows open the same page once both are narrowed to the reflow width, and checking it twice only slows the run. How: This copies each state at the reflow width under its name without the width word, such as contact-sent, and keeps the first state of each name.
const TAB_EXT_NUM = 20;                                                                 // What: Tab Extra Number. Why: A keyboard trap would otherwise keep the walk going forever, while a long page such as the listing has well over a hundred stops. How: This is how many Tab presses the walk is allowed beyond the number of stops the page says Tab should reach.
const TAB_HIN_REG = /in a new tab\)/;                                                   // What: Tab Hint Regular Expression. Why: A link that opens a new tab has to say so in its announced name. How: This matches the note's closing words, such as "(opens in a new tab)".

// #endregion Constants



// #region Helpers

// #region altProFun

/**
 * altProFun = Alternative Problems Function
 *
 * @summary
 * Reads the alt text of every image on the page and returns one line for
 * each whose text runs past ALT_MAX_NUM characters, naming the image by its
 * file and giving the count. It expects the state already open and settled.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param curPagObj - Current Page Object: The page whose images are read.
 *
 * @returns A promise that resolves with one line per problem.
 *
 * @example
 * ```ts
 * altProFun(page) // => [ 'image "a.webp" has 141 characters of alt text' ]
 * ```
 *
*/

async function altProFun ( curPagObj : Page ) : Promise< string[] > {


	return curPagObj.evaluate( ( altMaxNum ) => { // What: Alternative Problems Return. Why: The images have to be read where they're drawn, in the page. How: This runs the reading in the page with the limit and hands back its lines.


		const proLisArr : string[] = []; // What: Problem List Array. Why: Every problem found should be reported together. How: This collects one line per problem.


		for ( const imaCurEle of document.querySelectorAll( 'img' ) ) { // What: Image Loop. Why: Every image's alt text is checked, shown or not, since a screen reader may reach any of them. How: This walks the page's images.


			const altLenNum = [ ...imaCurEle.alt ].length; // What: Alternative Length Number. Why: The limit counts characters as a reader sees them. How: This counts the alt text's characters, an emoji or a curly quote as one.


			if ( altLenNum > altMaxNum ) proLisArr.push( `image "${ imaCurEle.src.split( '/' ).pop()!.split( '?' )[ 0 ] }" has ${ altLenNum } characters of alt text` ); // What: Long Alternative Push. Why: An image whose alt text runs past the limit is a problem. How: This adds a line naming its file and its count. // What: Non-Null Note. Why: Splitting a string always gives at least one part. How: The last part is the file's name.


		}



		return proLisArr;


	}, ALT_MAX_NUM );


}

// #endregion altProFun



// #region fieProFun

/**
 * fieProFun = Field Problems Function
 *
 * @summary
 * Reads the text fields the page is showing, its text areas and its inputs
 * of a typed kind such as text, email, or search, and returns one line for
 * each that has no label or no placeholder text. A field counts as shown
 * when it's drawn with a size, isn't hidden or inert, and is in the Tab
 * order, which leaves out a spam honeypot. It expects the state already
 * open and settled.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param curPagObj - Current Page Object: The page whose fields are read.
 *
 * @returns A promise that resolves with one line per problem.
 *
 * @example
 * ```ts
 * fieProFun(page) // => [ 'input "conNamInp" has no placeholder text' ]
 * ```
 *
*/

async function fieProFun ( curPagObj : Page ) : Promise< string[] > {


	return curPagObj.evaluate( () => { // What: Field Problems Return. Why: The fields have to be read where they're drawn, in the page. How: This runs the reading in the page and hands back its lines.


		const TEX_TYP_ARR = [ 'email', 'number', 'password', 'search', 'tel', 'text', 'url' ]; // What: Text Type Array. Why: Only an input a person types words or numbers into takes placeholder text. How: This lists those input types.

		const proLisArr : string[] = []; // What: Problem List Array. Why: Every problem found should be reported together. How: This collects one line per problem.


		for ( const fieCurEle of document.querySelectorAll< HTMLInputElement | HTMLTextAreaElement >( 'input, textarea' ) ) { // What: Field Loop. Why: Every text field on the page is checked. How: This walks the page's inputs and text areas.


			const isaTexBoo = fieCurEle instanceof HTMLTextAreaElement || TEX_TYP_ARR.includes( fieCurEle.type );                  // What: Is-A Text Boolean. Why: A checkbox, a radio button, and a hidden field take no placeholder. How: This is true for a text area and for an input of a typed kind.
			const isaShoBoo = fieCurEle.getClientRects().length > 0 && fieCurEle.checkVisibility( { visibilityProperty : true } ); // What: Is-A Shown Boolean. Why: A field nobody can see or reach, such as a honeypot, isn't part of the form a visitor fills in. How: This is true when the field is drawn with a size and isn't hidden.


			if ( !isaTexBoo || !isaShoBoo || fieCurEle.tabIndex < 0 || fieCurEle.closest( '[inert]' ) ) continue; // What: Field Skip Guard. Why: Only the text fields a visitor fills in are judged, and a spam honeypot, clipped out of view and kept out of the Tab order, isn't one. How: This moves on from any other kind of field, from one taken out of the Tab order, and from one inside an inert part of the page.



			const fieNamStr = `${ fieCurEle.tagName.toLowerCase() } "${ fieCurEle.id || fieCurEle.name }"`;                                          // What: Field Name String. Why: A problem line has to say which field it's about. How: This joins the field's tag with its ID, or its name where it has no ID.
			const hasLabBoo = fieCurEle.labels!.length > 0 || fieCurEle.hasAttribute( 'aria-label' ) || fieCurEle.hasAttribute( 'aria-labelledby' ); // What: Has Label Boolean. Why: Placeholder text never stands in for a field's label. How: This is true when a label element points at the field or it carries an accessible name of its own. // What: Non-Null Note. Why: A text input or a text area always has a labels list, which is null only for a hidden input. How: The guard above has already left hidden fields out.


			if ( !hasLabBoo ) proLisArr.push( `${ fieNamStr } has no label` ); // What: Label Problem Push. Why: A field without a label is a problem. How: This adds its line.



			if ( !fieCurEle.placeholder.trim() ) proLisArr.push( `${ fieNamStr } has no placeholder text` ); // What: Placeholder Problem Push. Why: Every text field shows an example or a hint. How: This adds a line for a field whose placeholder is missing or blank.


		}



		return proLisArr;


	} );


}

// #endregion fieProFun



// #region motRecFun

/**
 * motRecFun = Motion Recorder Function
 *
 * @summary
 * Readies a page to record its motion, before any of its own script runs, on
 * the window's __motRecArr, where a check reads it back. Every CSS animation
 * that starts, every CSS transition that begins, and every animation a script
 * starts through Element.animate is recorded as one line naming the element
 * by its tag and first class, what moves, and how long it lasts after its
 * delay, but only when the duration and delay together pass 1ms. Under
 * reduced motion every variant turns its motion off, which fires no event at
 * all, or shortens it to .01ms for a handler that waits on its end, so the
 * list should stay empty. A CSS duration or delay is read from the element's
 * computed lists at the animation name's or transition property's place in
 * them, and a script's from its timing options.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param curPagObj - Current Page Object: The page to ready.
 *
 * @returns A promise that settles once the recorder is in place, with no
 *          value.
 *
 * @example
 * ```ts
 * motRecFun(page) // => Promise<void>
 * ```
 *
*/

async function motRecFun ( curPagObj : Page ) : Promise< void > {


	await curPagObj.addInitScript( () => { // What: Motion Recorder Script. Why: A finite entrance has ended by the time the state settles, so the motion has to be caught as it starts. How: This listens for every animation and transition from before the page's own script runs, and records each one that lasts longer than 1ms.


		const winRecObj = window as unknown as { __motRecArr : string[] }; // What: Window Record Object. Why: The record is kept where the test can read it back. How: This views the window with its motion list. // What: Type Assertion Note. Why: The window has no such field in its type. How: The as names the one this script adds.


		winRecObj.__motRecArr = []; // What: Motion List Assignment. Why: Each page starts with nothing recorded. How: This sets an empty list.


		const entRecFun = ( tarCurEle : Element, pseEleStr : string, namValStr : string, durMilNum : number, delMilNum : number ) => { // What: Entry Record Function. Why: Each kind of motion is recorded the same way. How: This adds a line naming the element, what moves, its duration, and its delay, when the two together pass 1ms.


			if ( durMilNum + delMilNum > 1 ) winRecObj.__motRecArr.push( `${ tarCurEle.tagName.toLowerCase() }${ tarCurEle.classList.length ? `.${ tarCurEle.classList[ 0 ] }` : '' }${ pseEleStr } plays ${ namValStr } for ${ durMilNum.toLocaleString( 'en-US' ) }ms after a ${ delMilNum.toLocaleString( 'en-US' ) }ms delay` ); // What: Lasting Motion Check. Why: A .01ms variant only exists so an end event fires, and isn't motion anyone sees. How: This records the motion only when its duration and delay together pass 1ms.


		};



		const timMilFun = ( timValStr : string ) => ( timValStr.trim().endsWith( 'ms' ) ? parseFloat( timValStr ) : parseFloat( timValStr ) * 1000 ) || 0; // What: Time Milliseconds Function. Why: A computed duration or delay reads in seconds or milliseconds. How: This turns one into milliseconds, or 0 when it can't be read.



		const lisMilFun = ( lisValStr : string, indValNum : number ) => { // What: List Milliseconds Function. Why: An element running several animations or transitions lists their timings in matching comma lists. How: This reads the time at one place in the list, repeating the list when it's shorter, as CSS does.


			const lisValArr = lisValStr.split( ',' ); // What: List Value Array. Why: Each animation or transition has its own entry. How: This splits the computed list at its commas.



			return timMilFun( lisValArr[ indValNum % lisValArr.length ] ); // What: List Time Return. Why: The caller needs the entry at the motion's place. How: This converts that entry, wrapping around a shorter list.


		};



		document.addEventListener( 'animationstart', ( aniEveObj ) => { // What: Animation Start Listener. Why: A CSS animation that ignores reduced motion fires this as it begins. How: This listens on the document in the capture phase, so every element's animation reaches it, and records the animation with its computed timing.


			const aniTarEle = aniEveObj.target as Element;                                                             // What: Animation Target Element. Why: The record names the element that moves. How: This reads the event's target. // What: Type Assertion Note. Why: An event's target is typed as a plain event target. How: An animation event always fires on an element.
			const styCurObj = getComputedStyle( aniTarEle, aniEveObj.pseudoElement || null );                          // What: Style Current Object. Why: The animation's timing is in the element's computed style. How: This reads it, from the pseudo-element when the animation runs on one.
			const namIndNum = Math.max( styCurObj.animationName.split( ', ' ).indexOf( aniEveObj.animationName ), 0 ); // What: Name Index Number. Why: The duration and delay lists follow the order of the names. How: This finds the animation's place in the name list, or the first place when it isn't there.


			entRecFun( aniTarEle, aniEveObj.pseudoElement, aniEveObj.animationName, lisMilFun( styCurObj.animationDuration, namIndNum ), lisMilFun( styCurObj.animationDelay, namIndNum ) ); // What: Animation Record Call. Why: The animation is recorded when it lasts. How: This passes its element, name, duration, and delay.


		}, true ); // What: Capture Phase Flag. Why: The recorder has to see an animation's start ahead of the handlers on the page's elements that could stop the event. How: This registers the animation listener for the capture phase.



		document.addEventListener( 'transitionrun', ( traEveObj ) => { // What: Transition Run Listener. Why: A CSS transition that ignores reduced motion fires this as soon as it's created, before any delay. How: This listens on the document in the capture phase and records the transition with its computed timing.


			const traTarEle = traEveObj.target as Element; // What: Transition Target Element. Why: The record names the element that moves. How: This reads the event's target. // What: Type Assertion Note. Why: An event's target is typed as a plain event target. How: A transition event always fires on an element.
			const styCurObj = getComputedStyle( traTarEle, traEveObj.pseudoElement || null );                                                                                                // What: Style Current Object. Why: The transition's timing is in the element's computed style. How: This reads it, from the pseudo-element when the transition runs on one.
			const proIndNum = Math.max( styCurObj.transitionProperty.split( ', ' ).findIndex( ( proValStr ) => proValStr === 'all' || traEveObj.propertyName.startsWith( proValStr ) ), 0 ); // What: Property Index Number. Why: The duration and delay lists follow the order of the properties. How: This finds the first listed property that is all, the property itself, or a shorthand it starts with, or the first place when none is.


			entRecFun( traTarEle, traEveObj.pseudoElement, traEveObj.propertyName, lisMilFun( styCurObj.transitionDuration, proIndNum ), lisMilFun( styCurObj.transitionDelay, proIndNum ) ); // What: Transition Record Call. Why: The transition is recorded when it lasts. How: This passes its element, property, duration, and delay.


		}, true ); // What: Capture Phase Flag. Why: The recorder has to see a transition's run ahead of the handlers on the page's elements that could stop the event. How: This registers the transition listener for the capture phase.



		const oriAniFun = Element.prototype.animate; // What: Original Animate Function. Why: A script's own animations fire no CSS event, so the browser's animate is wrapped. How: This keeps the real one to call through to.


		Element.prototype.animate = function ( keyFraObj, timOptObj ) { // What: Animate Wrapper Function. Why: Motion a script drives has to honor reduced motion too. How: This records each script animation with its timing options, then starts it as normal.


			const aniDelNum = typeof timOptObj === 'number' ? 0 : Number( timOptObj?.delay ) || 0;            // What: Animation Delay Number. Why: A delay alone still holds a change back. How: This reads the options' delay, which a bare number never sets, or 0.
			const aniDurNum = typeof timOptObj === 'number' ? timOptObj : Number( timOptObj?.duration ) || 0; // What: Animation Duration Number. Why: The duration is the motion's length. How: This reads a bare number as the duration, otherwise the options' duration, or 0 for none or auto.


			entRecFun( this, '', 'a script animation', aniDurNum, aniDelNum ); // What: Script Animation Record Call. Why: The animation is recorded when it lasts. How: This passes the element animated, a generic label, its duration, and its delay.



			return oriAniFun.call( this, keyFraObj, timOptObj ); // What: Animation Start Return. Why: The page's own animation still has to run and hand back its animation. How: This calls the real animate with the same arguments.


		};


	} );


}

// #endregion motRecFun



// #region namProFun

/**
 * namProFun = Name Problems Function
 *
 * @summary
 * Reads the page's accessibility tree, the same tree a screen reader reads,
 * and returns a problem for every link or button with no name, for every one
 * whose name contains a decorative glyph that should have been hidden, and
 * for every shown link that opens a new tab without saying so in its name.
 * Elements hidden from assistive technology don't appear in the tree, so the
 * decorative elements hidden from it are never counted. A tree with no link or
 * button at all is a problem too, since every page shows at least the bar's
 * brand link.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param curPagObj - Current Page Object: The page to read.
 *
 * @returns A promise that resolves with every naming problem found.
 * @see {@link proLisArr}
 *
 * @example
 * ```ts
 * namProFun(page) // => [ '- button has no name' ]
 * ```
 *
*/

async function namProFun ( curPagObj : Page ) : Promise< string[] > {


	const ariSnaStr = await curPagObj.locator( 'body' ).ariaSnapshot();    // What: ARIA Snapshot String. Why: The accessibility tree shows each control's role and announced name. How: This reads the body's tree as text, one node per line.
	const conLinArr = ariSnaStr.match( /- (link|button)\b[^\n]*/g ) || []; // What: Control Line Array. Why: Only links and buttons are checked here. How: This keeps every tree line for one of those roles.

	const proLisArr : string[] = []; // What: Problem List Array. Why: Every problem should be reported, not just the first. How: This collects them.


	if ( !conLinArr.length ) proLisArr.push( 'the accessibility tree lists no link or button' ); // What: Empty Tree Check. Why: A snapshot that yields no controls, such as after a change to its format, would pass without checking any name, while every state shows at least the bar's brand link. How: This records a problem when no link or button line is found.



	for ( const conLinStr of conLinArr ) { // What: Control Line Loop. Why: Each link and button is judged on its own. How: This reads each line's name and records what's wrong with it.


		const conNamStr = ( conLinStr.match( /"([^"]*)"/ ) || [] )[ 1 ] || ''; // What: Control Name String. Why: The announced name sits in quotes after the role. How: This takes the quoted text, or an empty name when there's none.


		if ( !conNamStr.trim() ) proLisArr.push( `${ conLinStr } has no name` ); // What: Missing Name Check. Why: A control with no name is announced as just its role. How: This records the line when its name is empty.

		else if ( GLY_DEC_REG.test( conNamStr ) ) proLisArr.push( `${ conLinStr } has a decorative glyph in its name` ); // What: Glyph Name Check. Why: A decorative arrow in a name is read aloud. How: This records the line when its name contains one.


	}



	const tabLinArr = await curPagObj.locator( 'a[target="_blank"]' ).all(); // What: Tab Link Array. Why: A link that opens a new tab has to say so in its name. How: This lists every link with a blank target.


	for ( const tabLinObj of tabLinArr ) { // What: Tab Link Loop. Why: Each new tab link is judged on its own. How: This reads each shown link's announced name and records one that doesn't mention the new tab.


		if ( !await tabLinObj.isVisible() ) continue; // What: Hidden Link Guard. Why: A link out of sight, such as one in the closed phone menu, isn't announced. How: This skips it.



		const tabSnaStr = ( await tabLinObj.ariaSnapshot() ).split( '\n' )[ 0 ]; // What: Tab Snapshot String. Why: The link's own tree line holds its role and announced name. How: This reads the link's tree and keeps its first line.


		if ( tabSnaStr.startsWith( '- link' ) && !TAB_HIN_REG.test( tabSnaStr ) ) proLisArr.push( `${ tabSnaStr } opens a new tab without saying so` ); // What: Tab Hint Check. Why: A screen reader user should know before a new tab opens. How: This records a link whose tree line names it without the note.


	}



	return proLisArr; // What: Problem List Return. Why: The test prints whatever was found. How: This hands back every problem collected.


}

// #endregion namProFun



// #region scrSetFun

/**
 * scrSetFun = Scroll Settled Function
 *
 * @summary
 * Runs inside the page and resolves once the page has stopped scrolling,
 * meaning its scroll position hasn't changed for 15 frames in a row (about a
 * quarter of a second), or after 2 seconds at most. WebKit scrolls a focused
 * text field into view a few frames after focusing it rather than at once,
 * so measuring a stop straight after the Tab press would find it still off
 * screen. Passed to Playwright's evaluate, so it can't read anything from
 * this file.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param void - This function takes no parameters.
 *
 * @returns A promise that settles once scrolling has stopped, with no value.
 *
 * @example
 * ```ts
 * page.evaluate(scrSetFun) // => Promise<void>
 * ```
 *
*/

function scrSetFun () : Promise< void > {


	return new Promise( ( resSetFun ) => { // What: Settle Promise Return. Why: The walk waits on the page's frames. How: This resolves from inside a frame loop once scrolling has stopped.


		const staTimNum = performance.now(); // What: Start Time Number. Why: A page that never stops scrolling shouldn't hang the walk. How: This records when the wait began.

		let preScrNum = scrollY; // What: Previous Scroll Number. Why: Each frame is compared with the one before. How: This holds the last frame's scroll position.
		let staFraNum = 0;       // What: Stable Frame Number. Why: Scrolling has settled only after several unchanged frames. How: This counts them in a row.


		const fraCheFun = () => { // What: Frame Check Function. Why: Scrolling is judged once per frame. How: This counts unchanged frames and resolves after 15 of them or 2 seconds.


			staFraNum = scrollY === preScrNum ? staFraNum + 1 : 0; // What: Stable Frame Update. Why: Any movement restarts the count. How: This adds one for an unchanged frame and resets it otherwise.

			preScrNum = scrollY; // What: Previous Scroll Update. Why: The next frame is compared with this one. How: This stores this frame's position.



			if ( staFraNum >= 15 || performance.now() - staTimNum > 2000 ) { resSetFun(); return; } // What: Settled Guard. Why: The wait ends once scrolling has stopped, or after 2 seconds. How: This resolves the promise and stops the loop.



			requestAnimationFrame( fraCheFun ); // What: Next Frame Call. Why: Scrolling is checked again next frame. How: This schedules the check.


		};


		requestAnimationFrame( fraCheFun ); // What: First Frame Call. Why: The loop starts on the next frame. How: This schedules the first check.


	} );


}

// #endregion scrSetFun



type StoInfTyp = { // What: Stop Information Type. Why: The keyboard walk judges each stop outside the page. How: This describes what the page reports about one stop.


	covBoo : boolean, // What: Covered Boolean. Why: A stop hidden behind another element can't be seen while focused. How: This is true when something else sits on top of the stop's center.
	desStr : string,  // What: Description String. Why: A problem should name the element a person would recognize. How: This joins the stop's tag with its label, ID, or text.
	indBoo : boolean, // What: Indicator Boolean. Why: A keyboard user has to see where focus is. How: This is true when focusing the stop changes how it looks.
	ordNum : number,  // What: Order Number. Why: Focus order is compared with document order. How: This is the stop's position among every element in the page.
	visBoo : boolean  // What: Visible Boolean. Why: A stop off screen leaves a keyboard user lost. How: This is true when the stop has a size and overlaps the viewport.


};

// #region stoInfFun

/**
 * stoInfFun = Stop Information Function
 *
 * @summary
 * Runs inside the page after each Tab press and describes the focused stop, or
 * returns null once focus has left the page: onto the body, to nothing, or out
 * of the document entirely. (Firefox does none of these after its last stop,
 * which {@link keyProFun} handles.) The focus indicator is judged by blurring
 * the stop for a moment and comparing the styles a focus indicator usually
 * changes (outline, shadow, border, background, color, and underline), then
 * focusing it again so the walk continues from it. Coverage is judged by
 * asking which element sits at the center of the stop's first line box:
 * anything other than the stop or one of its own descendants means the stop is
 * hidden behind it. Passed to Playwright's evaluate, so it can't read anything
 * from this file.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param void - This function takes no parameters.
 *
 * @returns The stop's description, or null when the walk has ended.
 *
 * @example
 * ```ts
 * page.evaluate(stoInfFun) // => { covBoo, desStr, indBoo, ordNum, visBoo }
 * ```
 *
*/

function stoInfFun () : StoInfTyp | null {


	const actCurEle = document.activeElement as HTMLElement | null; // What: Active Current Element. Why: The stop is whatever holds focus after the press. How: This reads the focused element. // What: Type Assertion Note. Why: activeElement types as Element, which has no blur or focus. How: Every element that can hold focus on this site is an HTMLElement.

	const actBodBoo = actCurEle === document.body; // What: Active Body Boolean. Why: Focus resting on the body means no stop holds it. How: This compares the focused element with the body.
	const actMisBoo = !actCurEle;                  // What: Active Missing Boolean. Why: Some engines report no focused element at all once focus leaves. How: This is true when there is none.
	const docBluBoo = !document.hasFocus();        // What: Document Blurred Boolean. Why: Focus can leave for the browser's own interface. How: This is true when the document no longer has focus.

	const walDonBoo = actMisBoo || actBodBoo || docBluBoo; // What: Walk Done Boolean. Why: Any of the three means the walk has left the page. How: This combines them.


	if ( walDonBoo ) return null; // What: Walk End Guard. Why: Focus on the body, nowhere, or outside the document means the walk has left the page. How: This returns null to end the walk.



	const sigStyFun = () => { // What: Signature Style Function. Why: A focus indicator is a change in the outline, shadow, border, background, color, or underline between focused and unfocused. How: This reads the stop's styles as one string to compare.


		const styCurObj = getComputedStyle( actCurEle ); // What: Style Current Object. Why: The stop's styles are compared as they're drawn now. How: This reads its computed styles.



		return [ styCurObj.outlineStyle, styCurObj.outlineWidth, styCurObj.outlineColor, styCurObj.boxShadow, styCurObj.borderColor, styCurObj.backgroundColor, styCurObj.color, styCurObj.textDecorationLine ].join( '|' ); // What: Signature Return. Why: Two looks compare as one string. How: This joins every style a focus indicator usually changes.


	};


	const focSigStr = sigStyFun(); // What: Focused Signature String. Why: The stop's look while focused is the first half of the comparison. How: This reads it before anything changes.


	actCurEle.blur(); // What: Stop Blur Call. Why: The unfocused look is the other half of the comparison. How: This removes focus for a moment.


	const bluSigStr = sigStyFun(); // What: Blurred Signature String. Why: The stop's unfocused look completes the comparison. How: This reads the same styles after the blur.


	actCurEle.focus(); // What: Stop Refocus Call. Why: The walk continues from this stop. How: This puts focus back where the Tab press left it.


	const recCurObj = actCurEle.getClientRects()[ 0 ] || actCurEle.getBoundingClientRect();                                    // What: Rect Current Object. Why: A focused stop has to be on screen and uncovered, and a link wrapped onto two lines has a box around both whose center can fall on the words beside it. How: This measures the stop's first line box, or its whole box when it draws none.
	const topCurEle = document.elementFromPoint( recCurObj.left + recCurObj.width / 2, recCurObj.top + recCurObj.height / 2 ); // What: Top Current Element. Why: Whatever is drawn on top at the stop's center is what a person sees there. How: This asks the page which element sits at that point.



	const ariLabStr = actCurEle.getAttribute( 'aria-label' ); // What: ARIA Label String. Why: A stop's own label names it best. How: This reads its aria-label, or null.
	const eleIdeStr = actCurEle.id;                           // What: Element Identifier String. Why: A form field without a label is still recognizable by its ID. How: This reads the stop's ID, empty when it has none.
	const eleTexStr = actCurEle.textContent;                  // What: Element Text String. Why: A link or button is usually named by its text. How: This reads the stop's text.

	const stoLabStr = ariLabStr || eleIdeStr || eleTexStr || ''; // What: Stop Label String. Why: A problem should name the stop the way a person would recognize it. How: This takes the label, then the ID, then the text, then nothing.


	const botBelBoo = recCurObj.bottom > 0;        // What: Bottom Below Boolean. Why: A stop entirely above the viewport is off screen. How: This is true when its bottom edge sits below the viewport's top.
	const heiPosBoo = recCurObj.height > 0;        // What: Height Positive Boolean. Why: A stop with no height can't be seen. How: This is true when it has some height.
	const lefInsBoo = recCurObj.left < innerWidth; // What: Left Inside Boolean. Why: A stop entirely right of the viewport is off screen. How: This is true when its left edge sits inside the viewport's width.
	const rigInsBoo = recCurObj.right > 0;         // What: Right Inside Boolean. Why: A stop entirely left of the viewport is off screen. How: This is true when its right edge sits past the viewport's left.
	const topAboBoo = recCurObj.top < innerHeight; // What: Top Above Boolean. Why: A stop entirely below the viewport is off screen. How: This is true when its top edge sits above the viewport's bottom.
	const widPosBoo = recCurObj.width > 0;         // What: Width Positive Boolean. Why: A stop with no width can't be seen. How: This is true when it has some width.

	const visStoBoo = botBelBoo && heiPosBoo && lefInsBoo && rigInsBoo && topAboBoo && widPosBoo; // What: Visible Stop Boolean. Why: A focused stop has to be on screen. How: This is true when it has a size and overlaps the viewport.



	return { // What: Stop Information Return. Why: The walk judges each stop outside the page. How: This hands back the stop's coverage, description, indicator, position, and visibility.


		covBoo : !!topCurEle && !actCurEle.contains( topCurEle ),                               // What: Covered Boolean. Why: The stop is hidden when something else is on top of it. How: This is true when the top element at its center is neither the stop nor inside it.
		desStr : `${ actCurEle.tagName.toLowerCase() } "${ stoLabStr.trim().slice( 0, 40 ) }"`, // What: Description String. Why: A problem should name the element a person would recognize. How: This joins the tag with the first 40 characters of its label, ID, or text.
		indBoo : focSigStr !== bluSigStr,                                                       // What: Indicator Boolean. Why: A keyboard user has to see where focus is. How: This is true when focusing the stop changes how it looks.
		ordNum : Array.prototype.indexOf.call( document.querySelectorAll( '*' ), actCurEle ),   // What: Order Number. Why: Focus order is compared with document order. How: This is the stop's position among every element in the page.
		visBoo : visStoBoo                                                                      // What: Visible Boolean. Why: A stop off screen leaves a keyboard user lost. How: This reads whether the stop has a size and overlaps the viewport.


	};


}

// #endregion stoInfFun



// #region tabStoFun

/**
 * tabStoFun = Tab Stops Function
 *
 * @summary
 * Runs inside the page, before the Tab walk to size its cap and once it ends,
 * and lists every element a Tab press should reach: links with an address,
 * buttons, and form fields, plus anything else given a tabindex of 0 or more,
 * leaving out what's disabled, inert, or not drawn. Each one is described the
 * way {@link stoInfFun} describes a stop, with its position among every
 * element in the page. Passed to Playwright's evaluate, so it can't read
 * anything from this file.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param void - This function takes no parameters.
 *
 * @returns The description and position of every element Tab should reach.
 *
 * @example
 * ```ts
 * page.evaluate(tabStoFun) // => [ { desStr, ordNum }, ... ]
 * ```
 *
*/

function tabStoFun () : Pick< StoInfTyp, 'desStr' | 'ordNum' >[] {


	const allEleArr = [ ...document.querySelectorAll( '*' ) ]; // What: All Element Array. Why: A stop's position is its place among every element, as the walk reads it. How: This lists every element in document order.



	return [ ...document.querySelectorAll< HTMLElement >( 'a[href], button, input, select, textarea, [tabindex]' ) ].filter( ( tabCurEle ) => tabCurEle.tabIndex >= 0 && !tabCurEle.matches( ':disabled' ) && !tabCurEle.closest( '[inert]' ) && tabCurEle.checkVisibility( { visibilityProperty : true } ) ).map( ( tabCurEle ) => ( { desStr : `${ tabCurEle.tagName.toLowerCase() } "${ ( tabCurEle.getAttribute( 'aria-label' ) || tabCurEle.id || tabCurEle.textContent || '' ).trim().slice( 0, 40 ) }"`, ordNum : allEleArr.indexOf( tabCurEle ) } ) ); // What: Tab Stops Return. Why: The walk compares the stops it reached with every one it should have. How: This keeps the focusable elements that are enabled, outside any inert layer, and drawn, and describes each by its tag and its label, ID, or text, with its position.


}

// #endregion tabStoFun



// #region keyProFun

/**
 * keyProFun = Keyboard Problems Function
 *
 * @summary
 * Walks the page with the Tab key from wherever focus rests once the state has
 * opened, the top of the page unless the state's action moved focus, and
 * returns every problem: any element with a positive tabindex, which overrides
 * the document order, and every stop that comes earlier in the document than
 * the stop before it, sits off screen, is covered by something else, or looks
 * the same focused and unfocused. The walk ends when focus leaves the page,
 * comes back to the first stop, or stays on the same stop after a press, which
 * is how Firefox leaves its last stop; one that hasn't ended within
 * TAB_EXT_NUM presses more than the page has stops for Tab to reach counts as
 * a keyboard trap, and one that ends before reaching any stop is a problem
 * too. Since a trap that cycles back to the first stop or holds focus on one
 * stop ends the walk the same way, every element from the first stop on that
 * {@link tabStoFun} says Tab should reach but the walk never did is a problem
 * as well. WebKit only tabs to links with Alt held, the way Safari does by
 * default, so the walk presses Alt+Tab there. It expects reduced motion
 * already requested, so the page jumps to each stop instead of gliding and
 * focus styles appear at once. A stop read as off screen or covered straight
 * after its press is read again once scrolling has settled, so a stop is
 * reported only for where it ends up. A link's place is judged by its first
 * line, so one that wraps onto a second line isn't measured at the middle of
 * the box around both.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param curPagObj - Current Page Object: The page to walk.
 * @param engNamStr - Engine Name String: The browser the project runs in.
 *
 * @returns A promise that resolves with every keyboard problem found.
 * @see {@link proLisArr}
 *
 * @example
 * ```ts
 * keyProFun(page, 'webkit') // => [ 'input "email" has no visible ...' ]
 * ```
 *
*/

async function keyProFun ( curPagObj : Page, engNamStr : string ) : Promise< string[] > {


	const posTabNum = await curPagObj.locator( '[tabindex]' ).evaluateAll( ( tabEleArr ) => tabEleArr.filter( ( tabCurEle ) => Number( tabCurEle.getAttribute( 'tabindex' ) ) > 0 ).length ); // What: Positive Tab-Index Number. Why: A positive tabindex pulls an element ahead of the document order. How: This counts every element carrying one.
	const reaOrdSet = new Set< number >(); // What: Reached Order Set. Why: A trap leaves some stops unreached, which the walk can only tell by remembering where it has been. How: This holds the position of every stop the walk reaches.
	const tabKeyStr = engNamStr === 'webkit' ? 'Alt+Tab' : 'Tab'; // What: Tab Key String. Why: WebKit skips links on a plain Tab, the way Safari does by default. How: This picks Alt+Tab there and Tab everywhere else.
	const tabMaxNum = ( await curPagObj.evaluate( tabStoFun ) ).length + TAB_EXT_NUM; // What: Tab Maximum Number. Why: A keyboard trap would otherwise keep the walk going forever. How: This caps the walk at the number of stops the page says Tab should reach before the walk starts, plus TAB_EXT_NUM more presses.

	const proLisArr : string[] = posTabNum ? [ `${ posTabNum } element(s) use a positive tabindex` ] : []; // What: Problem List Array. Why: Every problem should be reported, not just the first. How: This starts with the positive tabindex count, when there is one, and collects the rest during the walk.

	let firOrdNum = -1; // What: First Order Number. Why: Focus coming back to the first stop means the walk went all the way around, and the stops before it were never part of the walk. How: This holds the first stop's position among every element, -1 until a stop is reached.
	let preOrdNum = -1; // What: Previous Order Number. Why: Each stop must come later in the document than the last. How: This holds the previous stop's position among every element.


	for ( let tabCouNum = 0; tabCouNum < tabMaxNum; tabCouNum++ ) { // What: Tab Walk Loop. Why: Every stop is checked in the order a keyboard user meets it. How: This presses Tab once per pass, up to the cap.


		await curPagObj.keyboard.press( tabKeyStr ); // What: Tab Press Call. Why: Each pass moves focus to the next stop. How: This presses the engine's Tab key.


		const firInfObj = await curPagObj.evaluate( stoInfFun );                    // What: First Information Object. Why: Most stops are already on screen and uncovered straight after the press, and waiting on every one of them would slow a long page's walk. How: This runs stoInfFun in the page at once.
		const neeSetBoo = !!firInfObj && ( !firInfObj.visBoo || firInfObj.covBoo ); // What: Needs Settling Boolean. Why: Some engines scroll a focused field into view a few frames late, so a stop read as off screen or covered may only be on its way. How: This is true for a stop the first reading found off screen or covered, the checks staying inline since the later two read a stop only once there is one.


		if ( neeSetBoo ) await curPagObj.evaluate( scrSetFun ); // What: Scroll Settled Wait. Why: The stop is judged where it ends up. How: This waits until the page has stopped scrolling.



		const stoInfObj = neeSetBoo ? await curPagObj.evaluate( stoInfFun ) : firInfObj;                  // What: Stop Information Object. Why: The stop is described and measured inside the page. How: This runs stoInfFun there again for a stop that needed settling, and keeps the first reading otherwise.
		const walEndBoo = !stoInfObj || stoInfObj.ordNum === firOrdNum || stoInfObj.ordNum === preOrdNum; // What: Walk Ended Boolean. Why: Focus leaving the page, coming back around, or staying put means every stop was visited. How: This checks each in turn, the later two only once a stop exists, so the chain stays inline. // What: Firefox Walk End Note. Why: Firefox moves focus out to its own interface after the last stop but still reports that stop as focused. How: Focus staying on the same stop after a press is read as the walk leaving the page.


		if ( walEndBoo && firOrdNum < 0 ) return [ ...proLisArr, 'the Tab walk reached no stop' ]; // What: Empty Walk Guard. Why: A walk that ends before its first stop has checked nothing. How: This returns the problems with one more, ending the walk.



		if ( walEndBoo ) return [ ...proLisArr, ...( await curPagObj.evaluate( tabStoFun ) ).filter( ( tabStoObj ) => tabStoObj.ordNum >= firOrdNum && !reaOrdSet.has( tabStoObj.ordNum ) ).map( ( tabStoObj ) => `${ tabStoObj.desStr } is never reached by Tab` ) ]; // What: Walk End Guard. Why: A walk that ends has found every problem the stop checks look for, but a trap that wraps around or holds focus on one stop ends it too, leaving later stops unreached. How: This returns the problems, ending the walk, with one more for every element from the first stop on that Tab should reach but never did.



		if ( firOrdNum < 0 ) firOrdNum = stoInfObj.ordNum; // What: First Stop Record. Why: The walk ends if focus comes back to it. How: This remembers the first stop's position.

		reaOrdSet.add( stoInfObj.ordNum ); // What: Reached Stop Record. Why: The stops reached are compared with every one Tab should reach once the walk ends. How: This adds this stop's position.



		if ( stoInfObj.ordNum <= preOrdNum ) proLisArr.push( `${ stoInfObj.desStr } comes before the previous stop in the document` ); // What: Order Check. Why: Focus should move forward through the page. How: This records a stop that jumps backwards.



		const fraStoBoo = stoInfObj.desStr.startsWith( 'iframe ' ); // What: Frame Stop Boolean. Why: Focus inside a frame belongs to the frame's own document, a place's Google map, which the walk can't read and the site doesn't style. How: This is true when the stop is a frame.



		if ( !fraStoBoo && !stoInfObj.visBoo ) proLisArr.push( `${ stoInfObj.desStr } is focused but not on screen` ); // What: On Screen Check. Why: A keyboard user can't act on what they can't see. How: This records a stop with no size or outside the viewport, a frame aside.

		else if ( !fraStoBoo && stoInfObj.covBoo ) proLisArr.push( `${ stoInfObj.desStr } is focused but covered by another element` ); // What: Covered Check. Why: A stop hidden behind something else can't be seen either. How: This records an on-screen stop with another element on top of it, a frame aside.



		if ( !fraStoBoo && !stoInfObj.indBoo ) proLisArr.push( `${ stoInfObj.desStr } has no visible focus indicator` ); // What: Indicator Check. Why: A keyboard user has to see where focus is. How: This records a stop that looks the same focused and unfocused, a frame aside.



		preOrdNum = stoInfObj.ordNum; // What: Previous Order Update. Why: The next stop is compared with this one. How: This stores this stop's position.


	}



	proLisArr.push( `focus never left the page within ${ tabMaxNum.toLocaleString( 'en-US' ) } presses, a likely keyboard trap` ); // What: Trap Record Call. Why: A keyboard user must always be able to Tab away. How: The loop returns as soon as the walk ends, so reaching this line means it never did.



	return proLisArr; // What: Problem List Return. Why: The test prints whatever was found. How: This hands back every problem collected.


}

// #endregion keyProFun

// #endregion Helpers



// #region Module Init

test.describe.configure( { mode : 'parallel' } ); // What: Parallel Mode Call. Why: Each test opens its own state in its own page, so none depends on another, and the keyboard walks are slow. How: This lets the file's tests spread across the workers.



for ( const staRecObj of ALL_STA_ARR ) { // What: State Test Loop. Why: The names, fields, keyboard, and motion checks run on every page state. How: This declares each of those checks once per state.


	test( `${ staRecObj.ideStr } names every link and button cleanly`, async ( { page : curPagObj } ) => { // What: Names Test. Why: Every link and button must be announced by a clean name. How: This opens the state and checks its accessibility tree.


		await opeStaFun( curPagObj, staRecObj ); // What: State Open Call. Why: The tree should be read with the state settled. How: This loads and settles it.

		expect( await namProFun( curPagObj ) ).toEqual( [] ); // What: No Name Problems Assertion. Why: The state passes only with clean names. How: This compares the problems with an empty list, so a failure prints each one.


	} );



	test( `${ staRecObj.ideStr } keeps every image's alt text to ${ ALT_MAX_NUM } characters`, async ( { page : curPagObj } ) => { // What: Alt Text Test. Why: Long alt text is tiring to hear and flagged by WAVE, which the pages' checks by hand caught one at a time. How: This opens the state, reads its images' alt text, and fails on any over the limit.


		await opeStaFun( curPagObj, staRecObj ); // What: State Open Call. Why: The check should see the state settled. How: This loads and settles it.

		expect( await altProFun( curPagObj ) ).toEqual( [] ); // What: No Alt Text Problems Assertion. Why: The state passes only when every image's alt text fits. How: This compares the problem lines with an empty list, so a failure prints each one.


	} );



	test( `${ staRecObj.ideStr } gives every shown text field a label and placeholder text`, async ( { page : curPagObj } ) => { // What: Field Test. Why: An empty form should show what each box expects, and name each box for screen readers. How: This opens the state, reads its shown text fields, and fails on any missing a label or placeholder text.


		await opeStaFun( curPagObj, staRecObj ); // What: State Open Call. Why: The check should see the state settled. How: This loads and settles it.

		expect( await fieProFun( curPagObj ) ).toEqual( [] ); // What: No Field Problems Assertion. Why: The state passes only when every shown text field has both. How: This compares the problem lines with an empty list, so a failure prints each one.


	} );



	test( `${ staRecObj.ideStr } walks cleanly with the keyboard`, async ( { browserName : engNamStr, page : curPagObj } ) => { // What: Keyboard Test. Why: Everything has to be usable without a mouse. How: This opens the state under reduced motion and walks it with Tab.


		test.slow(); // What: Slow Test Mark. Why: A full walk measures every stop and can run past the default 30 second timeout when the machine is busy. How: This triples this test's timeout.

		await curPagObj.emulateMedia( { reducedMotion : 'reduce' } ); // What: Reduced Motion Emulation. Why: A smooth scroll or a focus transition still running would be measured halfway. How: This makes the page match prefers-reduced-motion, which turns both off.

		await opeStaFun( curPagObj, staRecObj ); // What: State Open Call. Why: The walk should start from the state settled. How: This loads and settles it.

		expect( await keyProFun( curPagObj, engNamStr ) ).toEqual( [] ); // What: No Keyboard Problems Assertion. Why: The state passes only when every stop is reachable, in order, on screen, uncovered, and visibly focused. How: This compares the problems with an empty list, so a failure prints each one.


	} );



	test( `${ staRecObj.ideStr } plays no motion under reduced motion`, async ( { page : curPagObj } ) => { // What: Reduced Motion Test. Why: Visitors who ask for less motion shouldn't see the page animate. How: This requests reduced motion, records every lasting animation and transition from the start of the load, opens the state, and lists anything that played or is still waiting to.


		await curPagObj.emulateMedia( { reducedMotion : 'reduce' } ); // What: Reduced Motion Emulation. Why: The preference has to be set before the page loads. How: This makes the page match prefers-reduced-motion: reduce.

		await motRecFun( curPagObj ); // What: Motion Recorder Call. Why: An entrance or the state's own action, such as the menu's slide, ends before the state settles, so it has to be caught as it starts. How: This records every lasting animation and transition from before the page's own script runs.

		await opeStaFun( curPagObj, staRecObj ); // What: State Open Call. Why: Entrance animations and the state's own action are the motion being checked. How: This loads the state and runs its action.

		expect( await curPagObj.evaluate( () => ( window as unknown as { __motRecArr : string[] } ).__motRecArr ) ).toEqual( [] ); // What: No Motion Played Assertion. Why: The state passes only when nothing animated or transitioned for longer than 1ms while it opened. How: This compares the recorded motion with an empty list, so a failure prints each one. // What: Type Assertion Note. Why: The window has no such field in its type. How: motRecFun's script set it.
		expect( await curPagObj.evaluate( () => document.getAnimations().filter( ( aniCurObj ) => ( Number( aniCurObj.effect?.getTiming().duration ) || 0 ) > 1 ).map( ( aniCurObj ) => ( aniCurObj as CSSAnimation ).animationName || ( aniCurObj as CSSTransition ).transitionProperty || 'script animation' ) ) ).toEqual( [] ); // What: No Motion Left Assertion. Why: A CSS animation whose delay hasn't run out fires no start event yet, so the recorder can't see it. How: This lists every animation or transition the page still holds that lasts longer than 1ms, which should be none. // What: Type Assertion Note. Why: getAnimations returns plain Animation objects, which don't type their CSS names. How: Each one is read as a CSS animation, then a CSS transition, falling back to a generic label when neither name exists.


	} );


}



for ( const staRecObj of REF_STA_ARR ) { // What: Reflow Test Loop. Why: Reflow is judged once per state, whichever width its row names. How: This declares one reflow check per state narrowed to the reflow width.


	test( `${ staRecObj.ideStr } reflows at ${ REF_WID_NUM }px without scrolling sideways`, async ( { page : curPagObj } ) => { // What: Reflow Test. Why: Zoomed-in visitors read in one column without scrolling sideways. How: This opens the state at the reflow width and compares the page's scroll width with its visible width.


		await opeStaFun( curPagObj, staRecObj ); // What: Narrow State Open Call. Why: Reflow is judged at WCAG's narrowest width. How: This opens the state, whose row already carries the reflow width.

		expect( await curPagObj.evaluate( () => document.documentElement.scrollWidth - document.documentElement.clientWidth ) ).toBeLessThanOrEqual( 0 ); // What: No Sideways Scroll Assertion. Why: The page passes only when nothing reaches past the viewport's width. How: This subtracts the visible width from the scrollable width, which stays at zero without sideways scrolling.


	} );


}

// #endregion Module Init


