


// #region Imports

import { expect } from '@playwright/test'; // What: Expect. Why: Each check passes only when the listing shows what its choices ask for. How: This asserts on what each check reads, such as the cards and the address.
import { test   } from '@playwright/test'; // What: Test. Why: Each way of narrowing the listing is its own test. How: This declares them.

// #endregion Imports



/**
 * filter.spec.ts = Filter Spec
 *
 * @summary
 * Checks the Places page's search and its town and kind filters in whichever
 * engine the project runs. Each choice narrows the cards to the places that
 * match it, updates the count, and is kept in the address, and an address
 * that already carries choices opens the listing with them applied. The home
 * page's hero search opens the listing searched. The cards sort by name or
 * by town, forward or reversed, kept in the address too. A starting point,
 * a town or the visitor's shared position, shows each card's distance and
 * offers a distance limit and a distance sort, a refused position saying
 * so. "Clear" resets the search, both filters, and the limit, keeping the
 * order and the starting point, stays disabled while there's nothing to
 * clear, and, like every choice, leaves the page where it is. A search
 * nothing matches swaps the cards for a note whose button brings every
 * place back.
 * The checks read their search words, towns, and kinds from the page, so
 * they hold as the listings change.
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

const CAR_SEL_STR = '[class*="plaCarArt"]'; // What: Card Selector String. Why: The checks count and read the place cards. How: This matches a card by its CSS module class, whose name Vite keeps inside the hashed class.
const DIS_SEL_STR = '[class*="carDisPar"]'; // What: Distance Selector String. Why: A card with a starting point says how far away its place is. How: This matches that line by its CSS module class, whose name Vite keeps inside the hashed class.
const MET_SEL_STR = '[class*="carMetPar"]'; // What: Meta Selector String. Why: A card names its town and its kinds on its meta line. How: This matches that line by its CSS module class, whose name Vite keeps inside the hashed class.
const NAM_SEL_STR = '[class*="carNamHea"]'; // What: Name Selector String. Why: A search is made from a card's own name. How: This matches a card's heading by its CSS module class, whose name Vite keeps inside the hashed class.

// #endregion Constants



// #region Helpers

const colComFun = new Intl.Collator( 'en', { numeric : true, sensitivity : 'base' } ).compare; // What: Collator Compare Function. Why: The listing sorts its names and towns ignoring case and accents, with numbers by value, so the checks compare them the same way. How: This builds that English comparison.
const disMilFun = ( disTexStr : string ) : number => ( disTexStr.includes( 'Under' ) ? 0 : Number( disTexStr.match( /[0-9.]+/ )?.[ 0 ] ) ); // What: Distance Miles Function. Why: The checks compare the cards' distances as numbers. How: This reads the miles from a card's distance line, an under-a-tenth line counting as 0.
const norTexFun = ( rawTexStr : string ) : string => rawTexStr.normalize( 'NFD' ).replace( /\p{Diacritic}/gu, '' ).toLowerCase(); // What: Normalize Text Function. Why: The listing's search ignores case and accents, so a card is compared with a search word the same way. How: This splits accents from their letters, drops them, and lowercases the rest.

// #endregion Helpers



// #region Module Init

test.use( { reducedMotion : 'reduce' } ); // What: Reduced Motion Use. Why: The page's entrance fade would otherwise still be running as the first checks read it. How: This makes every page in this file match prefers-reduced-motion: reduce.



test( 'a search narrows the cards to the ones holding its words and is kept in the address', async ( { page : curPagObj } ) => { // What: Search Test. Why: A visitor looking for one place should see only what matches, at an address they can share. How: This searches for the first card's name and checks the address, the count, and that every card left holds every word.


	await curPagObj.goto( '/places' ); // What: Places Page Navigation. Why: The search lives on the Places page. How: This loads it.


	const carLocObj = curPagObj.locator( CAR_SEL_STR );  // What: Card Locator Object. Why: The checks count and read the cards. How: This finds every place card.
	const staLocObj = curPagObj.getByRole( 'status' );   // What: Status Locator Object. Why: The count is told through the page's status region. How: This finds it by its role.


	await expect( carLocObj.first() ).toBeVisible(); // What: Cards Shown Assertion. Why: The cards are counted only once the page has drawn them. How: This waits for the first card.


	const allCouNum = await carLocObj.count();                                                           // What: All Count Number. Why: The narrowed listing is compared with the whole. How: This counts the cards with nothing chosen.
	const queTexStr = ( await carLocObj.first().locator( NAM_SEL_STR ).textContent() ?? '' ).trim();     // What: Query Text String. Why: A search made from a real place's name is sure to match something. How: This reads the first card's name.
	const queWorArr = norTexFun( queTexStr ).split( /\s+/ );                                             // What: Query Word Array. Why: The search matches a place that holds every word, wherever each sits. How: This splits the name into its words, normalized.


	await expect( staLocObj ).toHaveText( `Showing all ${ allCouNum } places` ); // What: Whole Count Assertion. Why: With nothing chosen the count names every place. How: This checks the status region's words.

	await curPagObj.getByRole( 'searchbox', { name : 'Search' } ).fill( queTexStr ); // What: Search Fill Call. Why: This is the action under test. How: This types the name into the search field.

	await expect( curPagObj ).toHaveURL( ( curUrlObj ) => curUrlObj.pathname === '/places' && curUrlObj.searchParams.get( 'q' ) === queTexStr ); // What: Searched Address Assertion. Why: The search should be kept in the address. How: This waits until the address carries the name as its q.
	await expect( staLocObj ).toHaveText( /^Showing [0-9]+ of [0-9]+ places$/ );                                                                 // What: Narrowed Status Assertion. Why: The cards are read only once the search has applied. How: This waits until the status region gives a count out of the whole.


	const matTexArr = await carLocObj.allTextContents(); // What: Matched Text Array. Why: Every card left has to match the search. How: This reads each remaining card's text.


	expect( matTexArr.length ).toBeGreaterThan( 0 );                                                                                                // What: Some Match Assertion. Why: The place the name came from has to be found. How: This checks at least one card is left.
	expect( matTexArr.length ).toBeLessThan( allCouNum );                                                                                           // What: Narrowed Assertion. Why: A search that left every card wouldn't show any narrowing. How: This checks fewer cards are left than the whole.
	expect( matTexArr.filter( ( matTexStr ) => !queWorArr.every( ( queWorStr ) => norTexFun( matTexStr ).includes( queWorStr ) ) ) ).toEqual( [] ); // What: Every Card Matches Assertion. Why: A card missing one of the words shouldn't be shown. How: This lists the cards whose text lacks a word and checks there are none.

	await expect( staLocObj ).toHaveText( `Showing ${ matTexArr.length } of ${ allCouNum } places` ); // What: Narrowed Count Assertion. Why: The count has to follow the cards. How: This checks the status region names the cards left out of the whole.


} );



for ( const [ filLabStr, filParStr ] of [ [ 'Town', 'town' ], [ 'Kind of food or place', 'kind' ] ] ) { // What: Filter Loop. Why: The town filter and the kind filter each narrow the listing their own way. How: This declares one test per filter, pairing its label with its name in the address.


	test( `the "${ filLabStr }" filter narrows the cards to its choice and is kept in the address`, async ( { page : curPagObj } ) => { // What: Filter Test. Why: A visitor staying in one town, or hungry for one thing, should see only what fits, at an address they can share. How: This chooses the filter's first real option and checks the address, the count, and that every card left names the choice on its meta line.


		await curPagObj.goto( '/places' ); // What: Places Page Navigation. Why: The filters live on the Places page. How: This loads it.


		const carLocObj = curPagObj.locator( CAR_SEL_STR );                    // What: Card Locator Object. Why: The checks count and read the cards. How: This finds every place card.
		const filSelObj = curPagObj.getByLabel( filLabStr, { exact : true } ); // What: Filter Select Object. Why: The choice is made in the filter's own menu. How: This finds it by its exact label, since the footer's "Towns" list holds the word "Town" too.


		await expect( carLocObj.first() ).toBeVisible(); // What: Cards Shown Assertion. Why: The cards are counted only once the page has drawn them. How: This waits for the first card.


		const allCouNum = await carLocObj.count();                                        // What: All Count Number. Why: The narrowed listing is compared with the whole. How: This counts the cards with nothing chosen.
		const optNamStr = ( await filSelObj.locator( 'option' ).allTextContents() )[ 1 ]; // What: Option Name String. Why: The check chooses something the filter really offers. How: This reads the words of the option after the first, which chooses nothing.


		await filSelObj.selectOption( { label : optNamStr } ); // What: Option Select Call. Why: This is the action under test. How: This chooses the option by its words.

		await expect( curPagObj ).toHaveURL( ( curUrlObj ) => curUrlObj.pathname === '/places' && curUrlObj.searchParams.get( filParStr ) === optNamStr ); // What: Filtered Address Assertion. Why: The choice should be kept in the address. How: This waits until the address carries the option under the filter's name.
		await expect( curPagObj.getByRole( 'status' ) ).toHaveText( /^Showing [0-9]+ of [0-9]+ places$/ );                                                 // What: Narrowed Status Assertion. Why: The cards are read only once the choice has applied. How: This waits until the status region gives a count out of the whole.


		const metTexArr = await carLocObj.locator( MET_SEL_STR ).allTextContents(); // What: Meta Text Array. Why: Every card left has to carry the choice. How: This reads each remaining card's meta line, its town and kinds joined by dots.


		expect( metTexArr.length ).toBeGreaterThan( 0 );                                                                         // What: Some Match Assertion. Why: The filter only offers choices some place carries. How: This checks at least one card is left.
		expect( metTexArr.length ).toBeLessThan( allCouNum );                                                                    // What: Narrowed Assertion. Why: A choice that left every card wouldn't show any narrowing. How: This checks fewer cards are left than the whole.
		expect( metTexArr.filter( ( metTexStr ) => !metTexStr.trim().split( ' · ' ).includes( optNamStr ) ) ).toEqual( [] );     // What: Every Card Matches Assertion. Why: A card from another town, or without the kind, shouldn't be shown. How: This lists the meta lines that don't name the choice among their parts and checks there are none.

		await expect( curPagObj.getByRole( 'status' ) ).toHaveText( `Showing ${ metTexArr.length } of ${ allCouNum } places` ); // What: Narrowed Count Assertion. Why: The count has to follow the cards. How: This checks the status region names the cards left out of the whole.


	} );


}



test( 'an address that carries a search, a town, and a kind opens the listing with all three applied', async ( { page : curPagObj } ) => { // What: Address Choices Test. Why: A shared or bookmarked address, or a town link elsewhere on the site, should open the listing as it was narrowed. How: This reads a real place's name, town, and first kind, loads the listing with all three in its address, and checks the fields hold them and the place is among the cards.


	await curPagObj.goto( '/places' ); // What: Places Page Navigation. Why: The choices are read from a real card first. How: This loads the whole listing.


	const firCarObj = curPagObj.locator( CAR_SEL_STR ).first(); // What: First Card Object. Why: Its place is one the three choices together are sure to match. How: This finds the listing's first card.


	const metParArr = ( await firCarObj.locator( MET_SEL_STR ).textContent() ?? '' ).trim().split( ' · ' ); // What: Meta Part Array. Why: The card's town and kinds become the address's choices. How: This splits its meta line at the dots, the town first, then each kind.
	const plaNamStr = ( await firCarObj.locator( NAM_SEL_STR ).textContent() ?? '' ).trim();                // What: Place Name String. Why: The card's name becomes the address's search. How: This reads the card's heading.


	expect( metParArr.length ).toBeGreaterThan( 1 ); // What: Kind Found Assertion. Why: The address needs a kind as well as a town. How: This checks the meta line holds at least one part after the town.

	await curPagObj.goto( `/places?${ new URLSearchParams( { kind : metParArr[ 1 ], q : plaNamStr, town : metParArr[ 0 ] } ).toString() }` ); // What: Narrowed Address Navigation. Why: This is the navigation under test. How: This loads the listing afresh with the three choices encoded in its address.

	await expect( curPagObj.getByRole( 'searchbox', { name : 'Search' } ) ).toHaveValue( plaNamStr );         // What: Search Filled Assertion. Why: The search field should show the address's search. How: This checks its value.
	await expect( curPagObj.getByLabel( 'Town', { exact : true } ) ).toHaveValue( metParArr[ 0 ] );           // What: Town Chosen Assertion. Why: The town menu should show the address's town. How: This checks its value.
	await expect( curPagObj.getByLabel( 'Kind of food or place' ) ).toHaveValue( metParArr[ 1 ] );            // What: Kind Chosen Assertion. Why: The kind menu should show the address's kind. How: This checks its value.
	await expect( curPagObj.locator( NAM_SEL_STR ).filter( { hasText : plaNamStr } ).first() ).toBeVisible(); // What: Place Shown Assertion. Why: The place the choices came from matches all three. How: This checks a card with its name shows.
	await expect( curPagObj.getByRole( 'status' ) ).toHaveText( /^Showing [0-9]+ of [0-9]+ places$/ );        // What: Narrowed Status Assertion. Why: The count should say the listing is narrowed. How: This checks the status region gives a count out of the whole.
	await expect( curPagObj.getByRole( 'button', { exact : true, name : 'Clear' } ) ).toBeEnabled();          // What: Clear Ready Assertion. Why: Choices from the address can be cleared like any others. How: This checks the "Clear" button is enabled.


} );



for ( const [ queTexStr, desPatStr ] of [ [ 'pizza', '/places?q=pizza' ], [ 'ice cream', '/places?q=ice%20cream' ], [ '', '/places' ] ] ) { // What: Hero Search Loop. Why: The home page's search hands its words to the listing, and an empty one just opens the listing. How: This declares one test per search, pairing the words typed with the address they should open.


	test( `the home hero's search for "${ queTexStr }" opens ${ desPatStr }`, async ( { page : curPagObj } ) => { // What: Hero Search Test. Why: A visitor who searches from the home page should land on the listing already searched. How: This types the words into the hero's search, submits it, and checks the address and the listing's own search field.


		await curPagObj.goto( '/' ); // What: Home Page Navigation. Why: The hero's search lives on the home page. How: This loads it.

		await curPagObj.getByRole( 'searchbox', { name : 'Search places' } ).fill( queTexStr ); // What: Hero Search Fill Call. Why: The words are what the listing should open with. How: This types them into the hero's search field.

		await curPagObj.evaluate( () => document.fonts.ready ); // What: Fonts Ready Wait. Why: Text set in a fallback font takes different room, so a web font arriving just as the button is pressed could move it from under the pointer, and one WebKit run's press of "Search" did nothing. How: This waits until the fonts the drawn page uses have loaded.

		await curPagObj.getByRole( 'button', { exact : true, name : 'Search' } ).click(); // What: Hero Search Submit Call. Why: This is the action under test. How: This presses the hero's "Search" button.

		await expect( curPagObj ).toHaveURL( desPatStr );                                                 // What: Destination Assertion. Why: The search should open the listing with its words in the address. How: This waits for the address to change.
		await expect( curPagObj.getByRole( 'searchbox', { name : 'Search' } ) ).toHaveValue( queTexStr ); // What: Search Carried Assertion. Why: The listing should show the search it opened with. How: This checks the listing's search field holds the words.


	} );


}



test( '"Clear" resets the search and both filters, and stays disabled with nothing to clear', async ( { page : curPagObj } ) => { // What: Clear Test. Why: A visitor should get back to the whole listing in one press, and the button shouldn't offer itself when there's nothing to reset. How: This checks "Clear" starts disabled, makes a search and both choices, presses it, and checks the address, the fields, the count, the cards, and focus.


	await curPagObj.goto( '/places' ); // What: Places Page Navigation. Why: The filters live on the Places page. How: This loads it.


	const carLocObj = curPagObj.locator( CAR_SEL_STR );                                    // What: Card Locator Object. Why: The checks count the cards. How: This finds every place card.
	const cleButObj = curPagObj.getByRole( 'button', { exact : true, name : 'Clear' } );   // What: Clear Button Object. Why: The button is read before and after it's pressed. How: This finds it by its exact words.
	const kinSelObj = curPagObj.getByLabel( 'Kind of food or place' );                     // What: Kind Select Object. Why: A kind is chosen and later checked reset. How: This finds the kind menu by its label.
	const seaInpObj = curPagObj.getByRole( 'searchbox', { name : 'Search' } );             // What: Search Input Object. Why: A search is typed and later checked reset. How: This finds the search field by its role and label.
	const towSelObj = curPagObj.getByLabel( 'Town', { exact : true } );                    // What: Town Select Object. Why: A town is chosen and later checked reset. How: This finds the town menu by its exact label.


	await expect( carLocObj.first() ).toBeVisible(); // What: Cards Shown Assertion. Why: The cards are counted only once the page has drawn them. How: This waits for the first card.


	const allCouNum = await carLocObj.count(); // What: All Count Number. Why: Clearing should bring every card back. How: This counts the cards with nothing chosen.


	await expect( cleButObj ).toBeDisabled(); // What: Idle Clear Assertion. Why: With nothing chosen there's nothing to clear. How: This checks the button starts disabled.

	await seaInpObj.fill( 'a' ); // What: Search Fill Call. Why: A search is one of the choices to clear. How: This types a letter into the search field.

	await towSelObj.selectOption( { index : 1 } ); // What: Town Select Call. Why: A town is one of the choices to clear. How: This chooses the option after "Every town".
	await kinSelObj.selectOption( { index : 1 } ); // What: Kind Select Call. Why: A kind is one of the choices to clear. How: This chooses the option after "Every kind".

	await expect( curPagObj ).toHaveURL( ( curUrlObj ) => [ 'kind', 'q', 'town' ].every( ( parNamStr ) => curUrlObj.searchParams.has( parNamStr ) ) ); // What: Chosen Address Assertion. Why: All three choices have to be in place before they're cleared. How: This waits until the address carries each of them.
	await expect( cleButObj ).toBeEnabled(); // What: Clear Ready Assertion. Why: With choices made, the button offers to clear them. How: This checks it's enabled.

	await cleButObj.click(); // What: Clear Click Call. Why: This is the action under test. How: This presses "Clear".

	await expect( curPagObj ).toHaveURL( '/places' );                                                         // What: Clean Address Assertion. Why: Clearing should take every choice out of the address. How: This waits until the address is the listing's plain path.
	await expect( seaInpObj ).toHaveValue( '' );                                                              // What: Search Reset Assertion. Why: The search should be emptied. How: This checks the search field's value.
	await expect( towSelObj ).toHaveValue( '' );                                                              // What: Town Reset Assertion. Why: The town menu should return to "Every town". How: This checks its value is empty.
	await expect( kinSelObj ).toHaveValue( '' );                                                              // What: Kind Reset Assertion. Why: The kind menu should return to "Every kind". How: This checks its value is empty.
	await expect( curPagObj.getByRole( 'status' ) ).toHaveText( `Showing all ${ allCouNum } places` );        // What: Whole Count Assertion. Why: The count should name every place again. How: This checks the status region's words.
	await expect( carLocObj ).toHaveCount( allCouNum );                                                       // What: Cards Back Assertion. Why: Every card should be back. How: This counts the cards again.
	await expect( seaInpObj ).toBeFocused();                                                                  // What: Search Focus Assertion. Why: The button disables itself as it clears, so focus has to move to a control that's still there. How: This checks the search field holds focus.
	await expect( cleButObj ).toBeDisabled();                                                                 // What: Idle Again Assertion. Why: With everything cleared there's nothing left to clear. How: This checks the button is disabled again.


} );



test( "the cards start in name order, and sorting by town gathers each town's places, kept in the address", async ( { page : curPagObj } ) => { // What: Sort Test. Why: A visitor should find the places alphabetical, or each town's together, at an address they can share. How: This checks the names start sorted, chooses "Town" in "Sort by", and checks the address and that the towns run in order with each town's names sorted.


	await curPagObj.goto( '/places' ); // What: Places Page Navigation. Why: The sort lives on the Places page. How: This loads it.


	const namLocObj = curPagObj.locator( NAM_SEL_STR ); // What: Name Locator Object. Why: The order is read from the cards' names. How: This finds every card's heading.


	await expect( namLocObj.first() ).toBeVisible(); // What: Cards Shown Assertion. Why: The names are read only once the page has drawn them. How: This waits for the first card.


	const namTexArr = ( await namLocObj.allTextContents() ).map( ( namTexStr ) => namTexStr.trim() ); // What: Name Text Array. Why: The starting order is checked against a sorted copy. How: This reads every card's name.


	expect( namTexArr ).toEqual( [ ...namTexArr ].sort( colComFun ) ); // What: Name Order Assertion. Why: The listing's default order is by name. How: This checks the names already read as a sorted copy of themselves.

	await curPagObj.getByLabel( 'Sort by' ).selectOption( { label : 'Town' } ); // What: Town Sort Call. Why: This is the action under test. How: This chooses "Town" in the "Sort by" menu.

	await expect( curPagObj ).toHaveURL( ( curUrlObj ) => curUrlObj.searchParams.get( 'sort' ) === 'town' ); // What: Sorted Address Assertion. Why: The order should be kept in the address. How: This waits until the address carries town as its sort.


	const ordProFun = async () : Promise< string[] > => { // What: Order Problems Function. Why: The cards reorder a moment after the address changes, so the check reads them until they settle. How: This reads each card's town and name and lists every neighboring pair out of town order, or out of name order within one town.


		const rowParArr = await curPagObj.locator( CAR_SEL_STR ).evaluateAll( ( carEleArr, selStrArr ) => carEleArr.map( ( carEleObj ) => selStrArr.map( ( selStr ) => carEleObj.querySelector( selStr )?.textContent?.trim() ?? '' ) ), [ MET_SEL_STR, NAM_SEL_STR ] ); // What: Row Pair Array. Why: Each card's town and name are read together. How: This reads each card's meta line and name in one pass.



		return rowParArr.slice( 1 ).flatMap( ( [ metTexStr, namTexStr ], rowIndNum ) => { // What: Problems Return. Why: An empty list means the order is right. How: This compares each card with the one before it.


			const preTowStr = rowParArr[ rowIndNum ][ 0 ].split( ' · ' )[ 0 ];       // What: Previous Town String. Why: The town is the meta line's first part. How: This reads the card before's town.
			const towComNum = colComFun( preTowStr, metTexStr.split( ' · ' )[ 0 ] ); // What: Town Compare Number. Why: The towns should run in order. How: This compares the two cards' towns.



			return towComNum > 0 || ( towComNum === 0 && colComFun( rowParArr[ rowIndNum ][ 1 ], namTexStr ) > 0 ) ? [ `"${ namTexStr }" follows "${ rowParArr[ rowIndNum ][ 1 ] }" out of order` ] : []; // What: Problem Return. Why: A card in an earlier town, or before its neighbor's name within one town, is out of order. How: This returns a finding for it, or nothing.


		} );


	};



	await expect.poll( ordProFun ).toEqual( [] ); // What: Town Order Assertion. Why: Each town's places should sit together, the towns in order and each town's places by name. How: This reads the cards until no neighboring pair is out of order.


} );



test( '"Reverse order" runs the order backward, kept in the address, and a second press restores it', async ( { page : curPagObj } ) => { // What: Reverse Test. Why: A visitor may want the list from Z to A, and pressing again should undo it. How: This reads the names, presses "Reverse order", checks the toggle, the address, and the names reversed, then presses it again and checks all three are back.


	await curPagObj.goto( '/places' ); // What: Places Page Navigation. Why: The toggle lives on the Places page. How: This loads it.


	const namLocObj = curPagObj.locator( NAM_SEL_STR );                              // What: Name Locator Object. Why: The order is read from the cards' names. How: This finds every card's heading.
	const revButObj = curPagObj.getByRole( 'button', { name : 'Reverse order' } );   // What: Reverse Button Object. Why: The toggle is pressed and its state read. How: This finds it by its words.


	await expect( namLocObj.first() ).toBeVisible(); // What: Cards Shown Assertion. Why: The names are read only once the page has drawn them. How: This waits for the first card.


	const namTexArr = ( await namLocObj.allTextContents() ).map( ( namTexStr ) => namTexStr.trim() ); // What: Name Text Array. Why: The reversed order is compared with the starting one. How: This reads every card's name.


	await expect( revButObj ).toHaveAttribute( 'aria-pressed', 'false' ); // What: Forward Toggle Assertion. Why: The order starts forward. How: This checks the toggle starts unpressed.

	await revButObj.click(); // What: Reverse Click Call. Why: This is the action under test. How: This presses "Reverse order".

	await expect( curPagObj ).toHaveURL( ( curUrlObj ) => curUrlObj.searchParams.get( 'dir' ) === 'desc' ); // What: Reversed Address Assertion. Why: The reversed order should be kept in the address. How: This waits until the address carries desc as its dir.
	await expect( revButObj ).toHaveAttribute( 'aria-pressed', 'true' );                                    // What: Reversed Toggle Assertion. Why: Screen reader users should hear the order is reversed. How: This checks the toggle reads as pressed.
	await expect( namLocObj ).toHaveText( [ ...namTexArr ].reverse() );                                     // What: Reversed Names Assertion. Why: The cards should run backward. How: This checks the names read in the reverse of their starting order.

	await revButObj.click(); // What: Forward Click Call. Why: A second press should undo the first. How: This presses "Reverse order" again.

	await expect( curPagObj ).toHaveURL( '/places' );                     // What: Forward Address Assertion. Why: The default order shouldn't linger in the address. How: This waits until the address is the listing's plain path.
	await expect( revButObj ).toHaveAttribute( 'aria-pressed', 'false' ); // What: Forward Again Assertion. Why: The toggle should read as unpressed again. How: This checks its state.
	await expect( namLocObj ).toHaveText( namTexArr );                    // What: Forward Names Assertion. Why: The cards should be back in their starting order. How: This checks the names.


} );



test( 'an address with a sort and a reversed order opens the listing that way, and an unknown sort falls back to name', async ( { page : curPagObj } ) => { // What: Address Sort Test. Why: A shared or bookmarked address should open in its order, and a mistyped one shouldn't leave the menu blank. How: This loads the listing sorted by town and reversed, checks the menu, the toggle, and that the first card is in the last town, then loads an unknown sort and checks the menu shows "Name".


	await curPagObj.goto( '/places?sort=town&dir=desc' ); // What: Sorted Address Navigation. Why: This is the navigation under test. How: This loads the listing with a town sort and a reversed order in its address.

	await expect( curPagObj.getByLabel( 'Sort by' ) ).toHaveValue( 'town' );                                             // What: Town Chosen Assertion. Why: The menu should show the address's sort. How: This checks its value.
	await expect( curPagObj.getByRole( 'button', { name : 'Reverse order' } ) ).toHaveAttribute( 'aria-pressed', 'true' ); // What: Reversed Toggle Assertion. Why: The toggle should show the address's order. How: This checks it reads as pressed.


	const towTexArr = await curPagObj.getByLabel( 'Town', { exact : true } ).locator( 'option' ).allTextContents(); // What: Town Text Array. Why: The last town alphabetically should lead a reversed town sort. How: This reads the town filter's options, which list every town in order after "Every town".


	await expect( curPagObj.locator( MET_SEL_STR ).first() ).toHaveText( new RegExp( `^\\s*${ towTexArr[ towTexArr.length - 1 ] } · ` ) ); // What: Last Town First Assertion. Why: A reversed town sort starts with the last town. How: This checks the first card's meta line opens with that town.

	await curPagObj.goto( '/places?sort=price' ); // What: Unknown Sort Navigation. Why: A stale or mistyped sort shouldn't break the listing. How: This loads the listing with a sort it doesn't offer.

	await expect( curPagObj.getByLabel( 'Sort by' ) ).toHaveValue( 'name' ); // What: Name Fallback Assertion. Why: The listing should fall back to its default order. How: This checks the menu shows "Name".


} );



test( '"Clear" keeps the chosen order while it resets the search and both filters', async ( { page : curPagObj } ) => { // What: Clear Keeps Order Test. Why: The order is how the visitor likes to read the list, not a choice that narrows it. How: This loads the listing searched and sorted by town, presses "Clear", and checks the address keeps only the sort.


	await curPagObj.goto( '/places?q=a&sort=town' ); // What: Searched Sorted Navigation. Why: Clearing needs a search to reset and an order to keep. How: This loads the listing with both in its address.

	await curPagObj.getByRole( 'button', { exact : true, name : 'Clear' } ).click(); // What: Clear Click Call. Why: This is the action under test. How: This presses "Clear".

	await expect( curPagObj ).toHaveURL( '/places?sort=town' );                // What: Kept Order Address Assertion. Why: The search should go and the order stay. How: This waits until the address carries only the sort.
	await expect( curPagObj.getByLabel( 'Sort by' ) ).toHaveValue( 'town' );   // What: Kept Order Menu Assertion. Why: The menu should still show the order. How: This checks its value.


} );



test( 'a choice and "Clear" leave the page where it is', async ( { page : curPagObj } ) => { // What: Kept Position Test. Why: Each choice rewrites the address, and the page jumping to its top on every one would lose the visitor's place in the panel. How: This scrolls the "Town" menu to the middle of a phone's screen, chooses a town, then presses "Clear", and checks the page hasn't moved after each.


	await curPagObj.setViewportSize( { height : 844, width : 390 } ); // What: Phone Viewport Call. Why: On a phone the panel sits below the header, so the page has to scroll to reach it. How: This sets a phone's size.

	await curPagObj.goto( '/places' ); // What: Places Page Navigation. Why: The panel lives on the Places page. How: This loads it.


	const towSelObj = curPagObj.getByLabel( 'Town', { exact : true } ); // What: Town Select Object. Why: A choice in it rewrites the address. How: This finds the menu by its exact label, since the footer's "Towns" list holds the word "Town" too.


	await towSelObj.evaluate( ( towSelEle ) => towSelEle.scrollIntoView( { behavior : 'instant', block : 'center' } ) ); // What: Center Scroll Call. Why: The page has to be scrolled down for a jump to the top to show. How: This brings the menu to the middle of the screen.

	await curPagObj.evaluate( () => new Promise( ( resProFun ) => requestAnimationFrame( () => requestAnimationFrame( resProFun ) ) ) ); // What: Two Frame Wait. Why: The position is read once the scroll has settled. How: This waits two animation frames.


	const scrTopNum = await curPagObj.evaluate( () => window.scrollY ); // What: Scroll Top Number. Why: The page should stay at this position. How: This reads how far down it is.


	expect( scrTopNum ).toBeGreaterThan( 0 ); // What: Scrolled Assertion. Why: A page still at its top couldn't show a jump there. How: This checks the page is scrolled down.

	await towSelObj.selectOption( { label : 'Wheatland' } ); // What: Town Select Call. Why: A choice is one of the actions under test. How: This chooses Wheatland.

	await expect( curPagObj ).toHaveURL( ( curUrlObj ) => curUrlObj.searchParams.get( 'town' ) === 'Wheatland' ); // What: Town Address Assertion. Why: The position is read once the choice has reached the address. How: This waits until the address carries the town.

	await curPagObj.evaluate( () => new Promise( ( resProFun ) => requestAnimationFrame( () => requestAnimationFrame( resProFun ) ) ) ); // What: Two Frame Wait. Why: A jump would land with the next frame. How: This waits two animation frames.

	expect( await curPagObj.evaluate( () => window.scrollY ) ).toBe( scrTopNum ); // What: Choice Position Assertion. Why: A choice shouldn't move the page. How: This checks the page is where it was.

	await curPagObj.getByRole( 'button', { exact : true, name : 'Clear' } ).click(); // What: Clear Click Call. Why: Clearing is the other action under test. How: This presses "Clear".

	await expect( curPagObj ).toHaveURL( '/places' ); // What: Cleared Address Assertion. Why: The position is read once the clearing has reached the address. How: This waits until the address is the listing's plain path.

	await curPagObj.evaluate( () => new Promise( ( resProFun ) => requestAnimationFrame( () => requestAnimationFrame( resProFun ) ) ) ); // What: Two Frame Wait. Why: A jump would land with the next frame. How: This waits two animation frames.

	expect( await curPagObj.evaluate( () => window.scrollY ) ).toBe( scrTopNum ); // What: Clear Position Assertion. Why: Clearing shouldn't move the page either. How: This checks the page is where it was.


} );



test( "choosing a town shows each card's road distance, and the distance sort puts the nearest first", async ( { page : curPagObj } ) => { // What: Town Distance Test. Why: A visitor staying in one town wants to know how far each place is by road, nearest first. How: This chooses Wheatland in "From", checks the address, the status line, and that every card shows a distance, then sorts by distance and checks the distances never go down.


	await curPagObj.goto( '/places' ); // What: Places Page Navigation. Why: The starting point lives on the Places page. How: This loads it.


	const carLocObj = curPagObj.locator( CAR_SEL_STR ); // What: Card Locator Object. Why: Every card should gain a distance. How: This finds every place card.
	const disLocObj = curPagObj.locator( DIS_SEL_STR ); // What: Distance Locator Object. Why: The distances are read from the cards. How: This finds every card's distance line.


	await expect( carLocObj.first() ).toBeVisible(); // What: Cards Shown Assertion. Why: The cards are counted only once the page has drawn them. How: This waits for the first card.
	await expect( disLocObj ).toHaveCount( 0 );       // What: No Distance Assertion. Why: With no starting point there's nothing to measure from. How: This checks no card shows a distance.

	await curPagObj.getByLabel( 'From' ).selectOption( { label : 'Wheatland' } ); // What: From Select Call. Why: This is the action under test. How: This chooses Wheatland in the "From" menu.

	await expect( curPagObj ).toHaveURL( ( curUrlObj ) => curUrlObj.searchParams.get( 'from' ) === 'Wheatland' ); // What: From Address Assertion. Why: A town starting point should be kept in the address. How: This waits until the address carries Wheatland as its from.
	await expect( curPagObj.getByText( 'Measuring by road from Wheatland’s center.' ) ).toBeVisible();          // What: Road Status Assertion. Why: The visitor should know the distances follow the roads. How: This checks the status line names the town.
	await expect( disLocObj ).toHaveCount( await carLocObj.count() );                                               // What: Every Distance Assertion. Why: Every place has a road distance from every town. How: This checks each card shows one.

	await curPagObj.getByLabel( 'Sort by' ).selectOption( { label : 'Distance' } ); // What: Distance Sort Call. Why: The nearest places should come first. How: This chooses "Distance" in the "Sort by" menu, which a starting point adds.

	await expect( curPagObj ).toHaveURL( ( curUrlObj ) => curUrlObj.searchParams.get( 'sort' ) === 'distance' ); // What: Distance Sort Address Assertion. Why: The order should be kept in the address. How: This waits until the address carries distance as its sort.

	await expect.poll( async () => ( await disLocObj.allTextContents() ).map( disMilFun ).filter( ( disMilNum, disIndNum, disMilArr ) => disIndNum > 0 && disMilNum < disMilArr[ disIndNum - 1 ] ) ).toEqual( [] ); // What: Nearest First Assertion. Why: Each card should be as far as the one before it or farther. How: This reads the distances until no card is nearer than the one before it.


} );



test( '"Distance" waits in "Sort by" for a starting point, and choosing a town after load keeps "Reverse order" on one line', async ( { page : curPagObj } ) => { // What: Distance Option Test. Why: The distance sort means nothing without a starting point, and Firefox wrapped "Reverse order" when the option was added after the page loaded. How: This checks the option starts disabled and the button's height, chooses a town, and checks the option is enabled and the button's height hasn't changed.


	await curPagObj.goto( '/places' ); // What: Places Page Navigation. Why: The menu lives on the Places page. How: This loads it with no starting point.


	const disOptObj = curPagObj.getByLabel( 'Sort by' ).locator( 'option[value="distance"]' ); // What: Distance Option Object. Why: The option's state is under test. How: This finds it by its value.
	const revButObj = curPagObj.getByRole( 'button', { name : 'Reverse order' } );              // What: Reverse Button Object. Why: The button should keep its height. How: This finds it by its name.


	await expect( disOptObj ).toBeDisabled(); // What: Waiting Option Assertion. Why: There's nothing to measure from yet. How: This checks the option is disabled.


	const butHeiNum = ( await revButObj.boundingBox() )!.height; // What: Button Height Number. Why: The button's height before the choice is the one to keep. How: This reads it. // What: Non-Null Note. Why: The button is shown, so it has a box. How: The check above waited for the page.


	await curPagObj.getByLabel( 'From' ).selectOption( { label : 'Wheatland' } ); // What: From Select Call. Why: This is the action under test. How: This chooses Wheatland after the page has loaded.

	await expect( disOptObj ).toBeEnabled(); // What: Ready Option Assertion. Why: With a starting point, the distance sort can be chosen. How: This checks the option is enabled.

	expect( ( await revButObj.boundingBox() )!.height ).toBe( butHeiNum ); // What: Kept Height Assertion. Why: The button's words should stay on one line. How: This checks its height hasn't changed. // What: Non-Null Note. Why: The button is still shown, so it has a box. How: Choosing a town doesn't hide it.


} );



test( 'the "Within" menu waits for a starting point, keeps only the places in reach, and is reset by "Clear"', async ( { page : curPagObj } ) => { // What: Within Test. Why: A visitor may only want places close by, and the limit means nothing without somewhere to measure from. How: This checks the menu starts disabled, chooses Wheatland and 10 miles, checks the address, the count, and every card's distance, then presses "Clear" and checks the limit goes while the town stays.


	await curPagObj.goto( '/places' ); // What: Places Page Navigation. Why: The limit lives on the Places page. How: This loads it.


	const carLocObj = curPagObj.locator( CAR_SEL_STR );  // What: Card Locator Object. Why: The limit narrows the cards. How: This finds every place card.
	const witSelObj = curPagObj.getByLabel( 'Within' );  // What: Within Select Object. Why: The limit is chosen in its own menu. How: This finds it by its label.


	await expect( carLocObj.first() ).toBeVisible(); // What: Cards Shown Assertion. Why: The cards are counted only once the page has drawn them. How: This waits for the first card.


	const allCouNum = await carLocObj.count(); // What: All Count Number. Why: The narrowed listing is compared with the whole. How: This counts the cards with nothing chosen.


	await expect( witSelObj ).toBeDisabled(); // What: Waiting Limit Assertion. Why: There's nothing to measure from yet. How: This checks the menu starts disabled.

	await curPagObj.getByLabel( 'From' ).selectOption( { label : 'Wheatland' } ); // What: From Select Call. Why: A starting point makes the limit mean something. How: This chooses Wheatland.

	await expect( witSelObj ).toBeEnabled(); // What: Ready Limit Assertion. Why: With a starting point, the limit can be chosen. How: This checks the menu is enabled.

	await witSelObj.selectOption( { label : '10 miles' } ); // What: Within Select Call. Why: This is the action under test. How: This chooses "10 miles".

	await expect( curPagObj ).toHaveURL( ( curUrlObj ) => curUrlObj.searchParams.get( 'within' ) === '10' ); // What: Within Address Assertion. Why: The limit should be kept in the address. How: This waits until the address carries 10 as its within.
	await expect( curPagObj.getByRole( 'status' ) ).toHaveText( /^Showing [0-9]+ of [0-9]+ places$/ ); // What: Narrowed Status Assertion. Why: The cards are read only once the limit has applied. How: This waits until the status region gives a count out of the whole.


	const disMilArr = ( await curPagObj.locator( DIS_SEL_STR ).allTextContents() ).map( disMilFun ); // What: Distance Miles Array. Why: Every card left has to be within reach. How: This reads each remaining card's miles.


	expect( disMilArr.length ).toBeGreaterThan( 0 );                                 // What: Some Match Assertion. Why: Wheatland's own places are within 10 miles of it. How: This checks at least one card is left.
	expect( disMilArr.length ).toBeLessThan( allCouNum );                            // What: Narrowed Assertion. Why: A limit that left every card wouldn't show any narrowing. How: This checks fewer cards are left than the whole.
	expect( disMilArr.filter( ( disMilNum ) => disMilNum > 10 ) ).toEqual( [] );     // What: Every Card In Reach Assertion. Why: A place farther than the limit shouldn't be shown. How: This lists the distances past 10 miles and checks there are none.

	await curPagObj.getByRole( 'button', { exact : true, name : 'Clear' } ).click(); // What: Clear Click Call. Why: The limit is one of the choices "Clear" resets. How: This presses "Clear".

	await expect( curPagObj ).toHaveURL( '/places?from=Wheatland' ); // What: Kept Town Address Assertion. Why: The limit should go and the starting point stay. How: This waits until the address carries only the town.
	await expect( carLocObj ).toHaveCount( allCouNum );               // What: Cards Back Assertion. Why: Every card should be back. How: This counts the cards again.


} );



test( '"My location" measures in a straight line from the shared position, which never goes into the address', async ( { page : curPagObj } ) => { // What: My Location Test. Why: A visitor out and about should get the places nearest them, without their position landing in a link they might share. How: This shares a position at Hermitage's center, chooses "My location", and checks the status line, the menu, a Hermitage place's distance, and the address.


	await curPagObj.context().grantPermissions( [ 'geolocation' ] );                          // What: Location Grant Call. Why: The browser asks the visitor before sharing a position, and a test can't answer. How: This lets the page have it.
	await curPagObj.context().setGeolocation( { latitude : 37.94142, longitude : -93.31631 } ); // What: Location Set Call. Why: The distances are checked against a known spot. How: This places the visitor at Hermitage's center.

	await curPagObj.goto( '/places' ); // What: Places Page Navigation. Why: The starting point lives on the Places page. How: This loads it.

	await curPagObj.getByLabel( 'From' ).selectOption( { label : 'My location' } ); // What: My Location Select Call. Why: This is the action under test. How: This chooses "My location".

	await expect( curPagObj.getByText( 'Measuring in a straight line from your location, which stays on this device.' ) ).toBeVisible();                     // What: Straight Line Status Assertion. Why: The visitor should know the distances are straight lines and their position isn't sent anywhere. How: This checks the status line.
	await expect( curPagObj.getByLabel( 'From' ) ).toHaveValue( 'here' );                                                                                    // What: Menu Kept Assertion. Why: The menu should show what was chosen. How: This checks it holds "My location".
	await expect( curPagObj.locator( CAR_SEL_STR ).filter( { hasText : 'Hermitage Coffee Shop' } ).locator( DIS_SEL_STR ) ).toHaveText( 'Under 0.1 miles away' ); // What: Nearby Place Assertion. Why: A place a few steps from the position should read as right there. How: This checks Hermitage Coffee Shop's card shows under a tenth of a mile.
	await expect( curPagObj ).toHaveURL( '/places' );                                                                                                        // What: Private Address Assertion. Why: The visitor's position must never go into the address. How: This checks the address is still the listing's plain path.


} );



test( 'a refused location says so, and leaves no starting point', async ( { page : curPagObj } ) => { // What: Refused Location Test. Why: A visitor who says no, or whose browser blocks it, should be told what to do instead. How: This makes the browser refuse the position, chooses "My location", and checks the status line, the menu, and that no card shows a distance.


	await curPagObj.addInitScript( () => { // What: Refusal Script Call. Why: Each engine handles a permission prompt differently, so the refusal is made the same everywhere. How: This replaces the position request with one that answers as the browser does when the visitor refuses.


		navigator.geolocation.getCurrentPosition = ( _sucCalFun, errCalFun ) => errCalFun?.( { code : 1, message : 'User denied Geolocation', PERMISSION_DENIED : 1, POSITION_UNAVAILABLE : 2, TIMEOUT : 3 } as GeolocationPositionError ); // What: Refused Request Assignment. Why: The page should meet a refusal. How: This calls the error callback with the permission denied code. // What: Type Assertion Note. Why: A refusal is a browser-made error object, which a script can't build. How: The cast reads the plain object, which holds every field the page reads, as one.


	} );

	await curPagObj.goto( '/places' ); // What: Places Page Navigation. Why: The starting point lives on the Places page. How: This loads it with the refusal in place.

	await curPagObj.getByLabel( 'From' ).selectOption( { label : 'My location' } ); // What: My Location Select Call. Why: This is the action under test. How: This chooses "My location".

	await expect( curPagObj.getByText( 'Your browser didn’t share your location, so choose a town instead.' ) ).toBeVisible(); // What: Refused Status Assertion. Why: The visitor should learn why there are no distances and what to do. How: This checks the status line.
	await expect( curPagObj.getByLabel( 'From' ) ).toHaveValue( '' );                                                               // What: Menu Reset Assertion. Why: There's no starting point after a refusal. How: This checks the menu is back on "Anywhere".
	await expect( curPagObj.locator( DIS_SEL_STR ) ).toHaveCount( 0 );                                                               // What: No Distance Assertion. Why: Nothing can be measured without a position. How: This checks no card shows a distance.


} );



test( 'an address with a town, a limit, and a distance sort opens the listing that way, and an unknown town is ignored', async ( { page : curPagObj } ) => { // What: Address Distance Test. Why: A shared or bookmarked address should open measured as it was, and a mistyped town shouldn't break the page. How: This loads a measured address and checks the menus, then loads an unknown town and checks the menus fall back.


	await curPagObj.goto( '/places?from=Wheatland&within=5&sort=distance' ); // What: Measured Address Navigation. Why: This is the navigation under test. How: This loads the listing measured from Wheatland, within 5 miles, nearest first.

	await expect( curPagObj.getByLabel( 'From' ) ).toHaveValue( 'Wheatland' );    // What: Town Chosen Assertion. Why: The menu should show the address's town. How: This checks its value.
	await expect( curPagObj.getByLabel( 'Within' ) ).toHaveValue( '5' );          // What: Limit Chosen Assertion. Why: The menu should show the address's limit. How: This checks its value.
	await expect( curPagObj.getByLabel( 'Sort by' ) ).toHaveValue( 'distance' );  // What: Distance Chosen Assertion. Why: The menu should show the address's sort. How: This checks its value.

	await curPagObj.goto( '/places?from=Atlantis&within=5&sort=distance' ); // What: Unknown Town Navigation. Why: A stale or mistyped town shouldn't count as a starting point. How: This loads the listing from a town the guide doesn't list.

	await expect( curPagObj.getByLabel( 'From' ) ).toHaveValue( '' );         // What: Anywhere Fallback Assertion. Why: An unknown town is no starting point. How: This checks the menu shows "Anywhere".
	await expect( curPagObj.getByLabel( 'Within' ) ).toBeDisabled();          // What: Waiting Limit Assertion. Why: With no starting point the limit waits. How: This checks the menu is disabled.
	await expect( curPagObj.getByLabel( 'Sort by' ) ).toHaveValue( 'name' );  // What: Name Fallback Assertion. Why: A distance sort needs a starting point. How: This checks the menu falls back to "Name".


} );



test( 'a search nothing matches shows the empty note, whose button brings every place back', async ( { page : curPagObj } ) => { // What: Empty Result Test. Why: A visitor whose search finds nothing should be told so and offered a way back, not left with a blank page. How: This searches for letters no place holds and checks the note and the count, then presses "Show every place" and checks the listing is whole again.


	await curPagObj.goto( '/places' ); // What: Places Page Navigation. Why: The search lives on the Places page. How: This loads it.


	const carLocObj = curPagObj.locator( CAR_SEL_STR ); // What: Card Locator Object. Why: The checks count the cards. How: This finds every place card.


	await expect( carLocObj.first() ).toBeVisible(); // What: Cards Shown Assertion. Why: The cards are counted only once the page has drawn them. How: This waits for the first card.


	const allCouNum = await carLocObj.count(); // What: All Count Number. Why: The button should bring every card back. How: This counts the cards with nothing chosen.


	await curPagObj.getByRole( 'searchbox', { name : 'Search' } ).fill( 'zzzz' ); // What: Search Fill Call. Why: The search has to match nothing. How: This types four letters no place holds in a row.

	await expect( curPagObj.getByText( 'No places match those choices. Try fewer words, another town or kind, or a longer distance.' ) ).toBeVisible(); // What: Empty Note Assertion. Why: The visitor should learn nothing matched and what to try. How: This checks the note shows.
	await expect( curPagObj.getByRole( 'status' ) ).toHaveText( `Showing 0 of ${ allCouNum } places` );                              // What: Zero Count Assertion. Why: The count should say nothing matched. How: This checks the status region's words.
	await expect( carLocObj ).toHaveCount( 0 );                                                                                      // What: No Cards Assertion. Why: The note takes the cards' place. How: This checks no card is left.

	await curPagObj.getByRole( 'button', { name : 'Show every place' } ).click(); // What: Show All Click Call. Why: This is the way back the note offers. How: This presses "Show every place".

	await expect( curPagObj ).toHaveURL( '/places' );                                             // What: Clean Address Assertion. Why: The search should leave the address. How: This waits until the address is the listing's plain path.
	await expect( carLocObj ).toHaveCount( allCouNum );                                           // What: Cards Back Assertion. Why: Every card should be back. How: This counts the cards again.
	await expect( curPagObj.getByRole( 'searchbox', { name : 'Search' } ) ).toBeFocused();        // What: Search Focus Assertion. Why: The button left with the note, so focus has to move to a control that's still there. How: This checks the search field holds focus.


} );

// #endregion Module Init


