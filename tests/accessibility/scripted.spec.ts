


// #region Imports

import { expect      } from '@playwright/test';     // What: Expect. Why: A state passes only with no problems found. How: This asserts the problem list is empty.
import { opeStaFun   } from '../support/states.ts'; // What: Open State Function. Why: Each state has to be opened and settled before it's checked. How: This loads it and waits for it.
import { STA_REC_ARR } from '../support/states.ts'; // What: State Record Array. Why: Every page state is checked. How: This lists them.
import { test        } from '@playwright/test';     // What: Test. Why: Each state is its own test. How: This declares them.


import type { Page } from '@playwright/test'; // What: Page. Why: The field helper drives a Playwright page. How: This types its page parameter.

// #endregion Imports



/**
 * scripted.spec.ts = Scripted Spec
 *
 * @summary
 * The accessibility checks axe can't make, run on every page state in
 * whichever engine the project runs. Each kind of check, such as the one on
 * a form's text fields, collects its findings as short lines and passes only
 * when it found none.
 *
 * Sections:
 *  - Helpers
 *  - Module Init
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Helpers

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

// #endregion Helpers



// #region Module Init

for ( const staRecObj of STA_REC_ARR ) { // What: State Test Loop. Why: Every page state must pass each scripted check. How: This declares the checks once per state.


	test( `${ staRecObj.ideStr } gives every shown text field a label and placeholder text`, async ( { page : curPagObj } ) => { // What: Field Test. Why: An empty form should show what each box expects, and name each box for screen readers. How: This opens the state, reads its shown text fields, and fails on any missing a label or placeholder text.


		await opeStaFun( curPagObj, staRecObj ); // What: State Open Call. Why: The check should see the state settled. How: This loads and settles it.

		expect( await fieProFun( curPagObj ) ).toEqual( [] ); // What: No Field Problems Assertion. Why: The state passes only when every shown text field has both. How: This compares the problem lines with an empty list, so a failure prints each one.


	} );


}

// #endregion Module Init


