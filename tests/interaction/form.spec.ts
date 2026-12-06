


// #region Imports

import { ERR_MES_STR } from '../support/contact.ts'; // What: Error Message String. Why: A failed send has to show this message. How: This is the error the page puts in its alert region.
import { expect      } from '@playwright/test';      // What: Expect. Why: Each check passes only when the form behaves as it should. How: This asserts on what the page shows and what was sent.
import { senForFun   } from '../support/contact.ts'; // What: Send Form Function. Why: The failed send and the return to the form start from a send that has ended. How: This fills the form, sends it with the root's POST answered at a given status, and waits for the result.
import { test        } from '@playwright/test';      // What: Test. Why: Each way of using the form is its own test. How: This declares them.


import type { Page } from '@playwright/test'; // What: Page. Why: The helper drives a Playwright page. How: This types its page parameter.

// #endregion Imports



/**
 * form.spec.ts = Form Spec
 *
 * @summary
 * Checks the Contact page's form in whichever engine the project runs. A
 * reason or a place named in the address fills the form in. The browser
 * checks the required fields and the email format before the form sends, so
 * an empty form or a malformed address never reaches Netlify, and a filled-in
 * form posts its fields form-encoded to the site's root as form contact, then
 * shows the thank-you with focus on its heading. A send the server fails
 * shows the error and keeps what was typed, and the thank-you's button brings
 * back an empty form with focus on its first field. Netlify isn't there in
 * testing, so the root's POST is answered here instead and counted.
 *
 * Sections:
 *  - Helpers
 *  - Module Init
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Helpers

// #region forOpeFun

/**
 * forOpeFun = Form Open Function
 *
 * @summary
 * Loads the Contact page with the root's POST answered by the test with an
 * empty success, and returns the bodies the form sent there, so each test can
 * check whether anything was sent and what.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param curPagObj - Current Page Object: The page to open the form on.
 *
 * @returns A promise that resolves with the list the sent bodies collect in,
 *          empty until the form sends.
 * @see {@link senBodArr}
 *
 * @example
 * ```ts
 * forOpeFun(page) // => Promise<string[]>
 * ```
 *
*/

async function forOpeFun ( curPagObj : Page ) : Promise< string[] > {


	const senBodArr : string[] = []; // What: Sent Body Array. Why: Each test checks whether the form sent anything, and what. How: This collects every body posted to the root.


	await curPagObj.route( ( urlCurObj ) => urlCurObj.pathname === '/', async ( rouCurObj ) => { // What: Root Route Handler. Why: Netlify Forms answers the root's POST on the live site, but not in testing. How: This answers a POST with an empty success and records its body, and lets any other request to the root through.


		if ( rouCurObj.request().method() !== 'POST' ) return rouCurObj.continue(); // What: Other Request Guard. Why: Only the form's POST needs answering. How: This lets any other request to the root through untouched.



		senBodArr.push( rouCurObj.request().postData() ?? '' ); // What: Sent Body Record. Why: The test checks what the form sent. How: This keeps the POST's body.

		await rouCurObj.fulfill( { body : '', status : 200 } ); // What: Success Answer Call. Why: The form shows its thank-you only on an ok reply. How: This answers with an empty 200, a successful send.


	} );


	await curPagObj.goto( '/contact' ); // What: Contact Page Navigation. Why: The form lives on the Contact page. How: This loads it.

	await curPagObj.evaluate( () => document.fonts.ready ); // What: Fonts Ready Wait. Why: Text set in a fallback font sits at a different height, so the fonts arriving can move a control out from under a click on its way. How: This waits until the fonts the page uses have loaded.



	return senBodArr; // What: Sent Body Return. Why: Each test reads what was sent. How: This hands back the list the handler fills.


}

// #endregion forOpeFun

// #endregion Helpers



// #region Module Init

test.use( { reducedMotion : 'reduce' } ); // What: Reduced Motion Use. Why: The thank-you's fade would otherwise still be running when the checks read it. How: This makes every page in this file match prefers-reduced-motion: reduce.



for ( const reaIdeStr of [ 'add', 'update', 'tip', 'question' ] ) { // What: Reason Loop. Why: The address can choose any of the reasons the form offers. How: This declares one test per reason, by the value the address names it with.


	test( `a "${ reaIdeStr }" reason and a place in the address fill the form in`, async ( { page : curPagObj } ) => { // What: Filled From Address Test. Why: An owner who follows a card's link shouldn't have to choose the reason or type the place again. How: This loads Contact with the reason and a place in its address and checks the menu and the place field hold them.


		await curPagObj.goto( `/contact?reason=${ reaIdeStr }&place=${ encodeURIComponent( 'Test Diner & Grill' ) }` ); // What: Contact Page Navigation. Why: The address is what fills the form. How: This loads Contact with the reason and an encoded place name.

		await curPagObj.evaluate( () => document.fonts.ready ); // What: Fonts Ready Wait. Why: Text set in a fallback font sits at a different height, so the fonts arriving can move a control out from under a click on its way. How: This waits until the fonts the page uses have loaded.

		await expect( curPagObj.getByLabel( 'What’s this about?' ) ).toHaveValue( reaIdeStr );           // What: Reason Chosen Assertion. Why: The reason in the address should be the one chosen. How: This checks the menu's value.
		await expect( curPagObj.getByLabel( 'Place name' ) ).toHaveValue( 'Test Diner & Grill' );        // What: Place Filled Assertion. Why: The place in the address should be typed in already. How: This checks the place field's value, decoded.
		await expect( curPagObj.getByPlaceholder( 'John' ) ).toHaveValue( '' );                          // What: Name Empty Assertion. Why: The address fills only the reason and the place. How: This checks the name field is still empty.


	} );


}



test( "a reason the form doesn't offer leaves the menu unchosen", async ( { page : curPagObj } ) => { // What: Unknown Reason Test. Why: A mistyped or outdated address shouldn't choose a reason the menu doesn't have. How: This loads Contact with a made-up reason and checks the menu still shows "Choose one" while the place field is empty.


	await curPagObj.goto( '/contact?reason=nonsense' ); // What: Contact Page Navigation. Why: The address carries a reason the form doesn't offer. How: This loads Contact with it.

	await curPagObj.evaluate( () => document.fonts.ready ); // What: Fonts Ready Wait. Why: Text set in a fallback font sits at a different height, so the fonts arriving can move a control out from under a click on its way. How: This waits until the fonts the page uses have loaded.

	await expect( curPagObj.getByLabel( 'What’s this about?' ) ).toHaveValue( '' ); // What: Reason Unchosen Assertion. Why: The menu should fall back to its first option. How: This checks its value is empty, the value of "Choose one".
	await expect( curPagObj.getByLabel( 'Place name' ) ).toHaveValue( '' );         // What: Place Empty Assertion. Why: No place was named. How: This checks the place field is empty.


} );



test( 'an empty form stays put and sends nothing', async ( { page : curPagObj } ) => { // What: Empty Form Test. Why: A blank message shouldn't reach Netlify or show a thank-you. How: This presses "Send message" on the empty form and checks that nothing was sent and the form is still there.


	const senBodArr = await forOpeFun( curPagObj ); // What: Sent Body Array. Why: The check needs to know whether anything was sent. How: This opens the form with the root's POST answered and counted.


	await curPagObj.getByRole( 'button', { name : 'Send message' } ).click(); // What: Send Click Call. Why: The empty form is submitted. How: This presses "Send message".

	await expect( curPagObj.getByPlaceholder( 'John' ) ).toBeFocused();                                       // What: First Invalid Field Assertion. Why: The browser stops a form with an empty required field and points to it. How: This checks focus moved to the empty name field.
	await expect( curPagObj.getByRole( 'heading', { name : 'Message sent. Thank you!' } ) ).toHaveCount( 0 ); // What: No Thank-You Assertion. Why: The visitor shouldn't be told an empty form was sent. How: This checks the thank-you never appeared.

	expect( senBodArr ).toEqual( [] ); // What: Nothing Sent Assertion. Why: An empty form must never reach Netlify. How: This checks no POST was made.


} );



test( 'a malformed email stays put and sends nothing', async ( { page : curPagObj } ) => { // What: Malformed Email Test. Why: A message with an unreachable reply address shouldn't be sent. How: This fills in the name, a bad email, a reason, and a message, presses "Send message", and checks that nothing was sent.


	const senBodArr = await forOpeFun( curPagObj ); // What: Sent Body Array. Why: The check needs to know whether anything was sent. How: This opens the form with the root's POST answered and counted.


	await curPagObj.getByPlaceholder( 'John' ).fill( 'Test Visitor' );            // What: Name Fill Call. Why: Only the email should be wrong. How: This fills in a name.
	await curPagObj.getByPlaceholder( 'you@example.com' ).fill( 'not-an-email' ); // What: Bad Email Fill Call. Why: The address has no @, so it isn't an email. How: This fills it in.

	await curPagObj.getByLabel( 'What’s this about?' ).selectOption( 'question' ); // What: Reason Select Call. Why: Only the email should be wrong. How: This chooses "Ask a question".

	await curPagObj.getByPlaceholder( 'For a new place' ).fill( 'Hello.' ); // What: Message Fill Call. Why: Only the email should be wrong. How: This fills in a message, finding its box by the opening words of its placeholder.

	await curPagObj.getByRole( 'button', { name : 'Send message' } ).click(); // What: Send Click Call. Why: The form with the bad email is submitted. How: This presses "Send message".

	await expect( curPagObj.getByPlaceholder( 'you@example.com' ) ).toBeFocused(); // What: Bad Email Focus Assertion. Why: The browser stops the form at the malformed address. How: This checks focus moved to the email field.

	expect( senBodArr ).toEqual( [] ); // What: Nothing Sent Assertion. Why: A bad address must never reach Netlify. How: This checks no POST was made.


} );



test( 'a filled-in form sends to Netlify and shows the thank-you with focus on its heading', async ( { page : curPagObj } ) => { // What: Sent Form Test. Why: A valid message has to reach Netlify as form contact and thank the visitor, without focus falling to the page as the form leaves. How: This fills the form, presses "Send message", and checks the thank-you, where focus sits, and the posted fields.


	const senBodArr = await forOpeFun( curPagObj ); // What: Sent Body Array. Why: The check reads what was sent. How: This opens the form with the root's POST answered and counted.


	await curPagObj.getByPlaceholder( 'John' ).fill( 'Test Visitor' );                   // What: Name Fill Call. Why: Every required field is filled. How: This fills in a name.
	await curPagObj.getByPlaceholder( 'you@example.com' ).fill( 'visitor@example.com' ); // What: Email Fill Call. Why: Every required field is filled. How: This fills in a reserved example address.

	await curPagObj.getByLabel( 'What’s this about?' ).selectOption( 'question' ); // What: Reason Select Call. Why: Every required field is filled, the reason menu included. How: This chooses "Ask a question".

	await curPagObj.getByLabel( 'Place name' ).fill( 'Test Diner' );        // What: Place Fill Call. Why: The optional place should be sent when it's given. How: This fills in a place name.
	await curPagObj.getByPlaceholder( 'For a new place' ).fill( 'Hello.' ); // What: Message Fill Call. Why: Every required field is filled. How: This fills in a message, finding its box by the opening words of its placeholder.

	await curPagObj.getByRole( 'button', { name : 'Send message' } ).click(); // What: Send Click Call. Why: The valid form is submitted. How: This presses "Send message".

	await expect( curPagObj.getByRole( 'heading', { name : 'Message sent. Thank you!' } ) ).toBeVisible(); // What: Thank-You Assertion. Why: The visitor should learn the message went out. How: This checks the thank-you's heading shows.
	await expect( curPagObj.getByRole( 'heading', { name : 'Message sent. Thank you!' } ) ).toBeFocused(); // What: Thank-You Focus Assertion. Why: The button that held focus left with the form, so focus has to move to what replaced it. How: This checks the thank-you's heading holds focus.
	await expect( curPagObj.getByRole( 'button', { name : 'Send message' } ) ).toHaveCount( 0 );           // What: Form Replaced Assertion. Why: The thank-you takes the form's place. How: This checks the send button is gone.

	expect( senBodArr ).toHaveLength( 1 ); // What: One Send Assertion. Why: The message should be sent exactly once. How: This checks a single POST was made.


	const senParObj = new URLSearchParams( senBodArr[ 0 ] ); // What: Sent Parameters Object. Why: The body's fields are checked one by one. How: This parses the form-encoded body.


	expect( [ 'form-name', 'email', 'name', 'reason', 'place', 'message' ].map( ( fieNamStr ) => senParObj.get( fieNamStr ) ) ).toEqual( [ 'contact', 'visitor@example.com', 'Test Visitor', 'Ask a question', 'Test Diner', 'Hello.' ] ); // What: Sent Fields Assertion. Why: Netlify matches the form by its name and reads the fields by theirs. How: This checks the form name, the email, the name, the reason's words, the place, and the message came through.


} );



test( 'a failed send shows the error and keeps the form as it was filled', async ( { page : curPagObj } ) => { // What: Failed Send Test. Why: A visitor whose message didn't go out has to be told, and shouldn't lose what they typed. How: This sends the form with the root's POST answered by a 500 and checks the error, the kept name, the send button, and that no thank-you shows.


	await curPagObj.goto( '/contact' ); // What: Contact Page Navigation. Why: The form lives on the Contact page. How: This loads it.

	await curPagObj.evaluate( () => document.fonts.ready ); // What: Fonts Ready Wait. Why: Text set in a fallback font sits at a different height, so the fonts arriving can move a control out from under a click on its way. How: This waits until the fonts the page uses have loaded.

	await senForFun( curPagObj, 500 ); // What: Failed Send Call. Why: The check starts from a send the server failed. How: This fills the form, sends it with the POST answered by a 500, and waits for the error.

	await expect( curPagObj.getByRole( 'alert' ) ).toHaveText( ERR_MES_STR );                                 // What: Error Shown Assertion. Why: The visitor should learn the message didn't send and how else to reach the guide. How: This checks the alert region holds the error.
	await expect( curPagObj.getByPlaceholder( 'John' ) ).toHaveValue( 'Test Visitor' );                       // What: Name Kept Assertion. Why: A failed send shouldn't cost the visitor their typing. How: This checks the name field still holds the name the helper filled in.
	await expect( curPagObj.getByRole( 'button', { name : 'Send message' } ) ).toBeEnabled();                 // What: Send Ready Assertion. Why: The visitor should be able to try again. How: This checks the send button is back to its resting words and enabled.
	await expect( curPagObj.getByRole( 'button', { name : 'Send message' } ) ).toBeFocused();                 // What: Send Focus Assertion. Why: Focus should stay on a control rather than fall to the page. How: This checks the send button holds focus.
	await expect( curPagObj.getByRole( 'heading', { name : 'Message sent. Thank you!' } ) ).toHaveCount( 0 ); // What: No Thank-You Assertion. Why: The visitor shouldn't be told a failed message was sent. How: This checks the thank-you never appeared.


} );



test( 'the "Send another message" button brings back an empty form with focus on its first field', async ( { page : curPagObj } ) => { // What: Form Return Test. Why: A visitor with more to say should get a fresh form, and focus shouldn't fall to the page as the thank-you leaves. How: This sends the form, presses "Send another message", and checks the form is back, empty, with focus on the name field.


	await curPagObj.goto( '/contact?reason=add' ); // What: Contact Page Navigation. Why: The form should come back empty even when the address chose a reason the first time. How: This loads Contact with a reason in its address.

	await curPagObj.evaluate( () => document.fonts.ready ); // What: Fonts Ready Wait. Why: Text set in a fallback font sits at a different height, so the fonts arriving can move a control out from under a click on its way. How: This waits until the fonts the page uses have loaded.

	await senForFun( curPagObj, 200 ); // What: Sent Form Call. Why: The check starts from the thank-you. How: This fills the form, sends it with the POST answered by a 200, and waits for the thank-you.

	await curPagObj.getByRole( 'button', { name : 'Send another message' } ).click(); // What: Return Click Call. Why: This is the action under test. How: This presses the thank-you's button.

	await expect( curPagObj.getByPlaceholder( 'John' ) ).toBeFocused();                                       // What: First Field Focus Assertion. Why: The button that held focus left with the thank-you, so focus has to move to the form's first field. How: This checks the name field holds focus.
	await expect( curPagObj.getByPlaceholder( 'John' ) ).toHaveValue( '' );                                   // What: Name Empty Assertion. Why: The new message starts blank. How: This checks the name field is empty.
	await expect( curPagObj.getByLabel( 'What’s this about?' ) ).toHaveValue( '' );                           // What: Reason Unchosen Assertion. Why: The new message starts with no reason chosen. How: This checks the menu's value is empty.
	await expect( curPagObj.getByRole( 'heading', { name : 'Message sent. Thank you!' } ) ).toHaveCount( 0 ); // What: Thank-You Gone Assertion. Why: The form takes the thank-you's place. How: This checks its heading is gone.


} );

// #endregion Module Init


