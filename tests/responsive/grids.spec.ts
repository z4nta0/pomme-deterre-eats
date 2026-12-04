


// #region Imports

import { expect    } from '@playwright/test';     // What: Expect. Why: Each width passes only when every card grid keeps its rows. How: This asserts on what each check collects from the page.
import { opeStaFun } from '../support/states.ts'; // What: Open State Function. Why: Each width is measured settled. How: This loads the page and waits for it.
import { test      } from '@playwright/test';     // What: Test. Why: Each page at each width is its own test. How: This declares them.

// #endregion Imports



/**
 * grids.spec.ts = Grids Spec
 *
 * @summary
 * Checks the Card Grids rule on every page with a grid of cards, in whichever
 * engine the project runs: at each width, a grid's visible items are grouped
 * into rows by where their tops land, every row has to hold the same number
 * of items, and that number has to be the column count the grid's breakpoints
 * give the width. The Places listing follows the rule's centered odd card
 * exception instead, since its cards change with the filters: every row but
 * the last is full, and an odd last card sits centered at the others' width,
 * the room left of it within 2px of the room right of it, measured against
 * the grid's own content box. At a few widths it's checked again under each
 * town and each kind its filters offer. Groups of buttons that stack are
 * checked the same way, and wherever a grid's items sit in one column, they
 * have to share a width. The widths are the responsive suite's, a pixel
 * beside each breakpoint included, since a grid changes its column count
 * there. A wrapping row of chips, such as the footer's town links, isn't a
 * grid of cards, so it's left out. Adapted from tech-geek-dev.
 *
 * Sections:
 *  - Types
 *  - Constants
 *  - Helpers
 *  - Module Init
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Types

type GriCasTyp = { // What: Grid Case Type. Why: Each grid is found and judged the same way. How: This names the grid, its page, its module class, its column counts, and how its rows are judged.


	cenBoo : boolean,  // What: Centered Boolean. Why: The Places listing may leave an odd last card, which has to sit centered at the others' width. How: This is true for that grid, and false for every grid that keeps even rows.
	colArr : number[], // What: Column Array. Why: Rows that are merely even could hide a grid stuck at one column count. How: This lists the grid's column count at 480px wide and below, from there to 640px, from there to 960px, and above 960px, in that order.
	filBoo : boolean,  // What: Filter Boolean. Why: Only a grid the page's filters change needs checking under each choice. How: This is true for that grid.
	griStr : string,   // What: Grid String. Why: The grid is found by its module class, whose hashed name keeps the source name between underscores. How: This names that class.
	ideStr : string,   // What: Identifier String. Why: A problem should name the grid in plain words. How: This opens each of its problem entries.
	pagStr : string    // What: Page String. Why: Each test opens one page and checks the grids on it. How: This names the page's case.


};

// #endregion Types



// #region Constants

type FilCasTyp = { labStr : string, parStr : string }; // What: Filter Case Type. Why: Each of the listing's filters is chosen the same way. How: This names the filter's label and the address parameter it writes.

const FIL_CAS_ARR : FilCasTyp[] = [ // What: Filter Case Array. Why: The listing's card count changes with each filter. How: Each row names a filter's label and the address parameter it writes.


	{ labStr : 'Town',                  parStr : 'town' }, // What: Town Filter Case. Why: A chosen town narrows the listing to that town's places. How: This names the "Town" select, which writes town.
	{ labStr : 'Kind of food or place', parStr : 'kind' }  // What: Kind Filter Case. Why: A chosen kind narrows the listing to the places carrying it. How: This names the "Kind of food or place" select, which writes kind.


];

const FIL_WID_ARR = [ 390, 768, 1280 ]; // What: Filter Width Array. Why: The listing has one layout at 640px wide and below and another above, so a few widths cover its filters. How: This lists one width with the cards stacked and two with them two across.



const GRI_CAS_ARR : GriCasTyp[] = [ // What: Grid Case Array. Why: Every grid of cards on the site is checked the same way. How: Each row names a grid, its page, its module class, its column counts, and how its rows are judged, in markup order.


	{ cenBoo : false, colArr : [ 1, 1, 1, 3 ], filBoo : false, griStr : 'steLisOrd', ideStr : 'steps list',     pagStr : 'home'           }, // What: Steps List Case. Why: The three How it works steps sit in a row above 960px wide, and stacked at 960px and below. How: This checks every row holds the same number.
	{ cenBoo : false, colArr : [ 1, 1, 2, 3 ], filBoo : false, griStr : 'picGriDiv', ideStr : 'picks grid',     pagStr : 'home'           }, // What: Picks Grid Case. Why: Home picks four places, showing three across above 960px wide, all four two by two from 960px down, and stacked at 640px and below. How: This checks every row of the shown cards holds the same number.
	{ cenBoo : false, colArr : [ 1, 1, 2, 2 ], filBoo : false, griStr : 'ownActDiv', ideStr : 'owners buttons', pagStr : 'home'           }, // What: Home Owners Buttons Case. Why: The owners band's two buttons sit side by side above 640px wide, and stack at 640px and below, where they should match in width. How: This checks their rows and, once stacked, their widths.
	{ cenBoo : true,  colArr : [ 1, 1, 2, 2 ], filBoo : true,  griStr : 'resGriDiv', ideStr : 'results grid',   pagStr : 'places'         }, // What: Results Grid Case. Why: The listing's cards change with the filters, so the rule's centered odd card exception allows one last card alone, centered. How: This checks the full rows, the last row's centering, and the cards' widths, under each filter at the filter widths.
	{ cenBoo : false, colArr : [ 1, 1, 2, 2 ], filBoo : false, griStr : 'herActDiv', ideStr : 'hero buttons',   pagStr : 'place-254-cafe' }, // What: Hero Buttons Case. Why: A place's hero sets its two buttons side by side above 640px wide, and stacks them at 640px and below, where long words stop fitting. How: This checks the buttons' rows at each width.
	{ cenBoo : false, colArr : [ 1, 1, 1, 2 ], filBoo : false, griStr : 'visGriDiv', ideStr : 'visit panels',   pagStr : 'place-254-cafe' }, // What: Visit Panels Case. Why: A place's Visit section sets its two panels side by side above 960px wide, and stacks them at 960px and below. How: This checks the panels' rows at each width.
	{ cenBoo : false, colArr : [ 1, 1, 1, 1 ], filBoo : false, griStr : 'aboSidAsi', ideStr : 'sidebar panels', pagStr : 'about'          }, // What: Sidebar Panels Case. Why: About's three panels stack in one column, beside the prose or below it. How: This checks each sits on its own row at one width.
	{ cenBoo : false, colArr : [ 3, 3, 3, 3 ], filBoo : false, griStr : 'facLisDes', ideStr : 'facts list',     pagStr : 'about'          }, // What: Facts List Case. Why: The guide's three figures are equal tiles in one row. How: This checks one row holds all three.
	{ cenBoo : false, colArr : [ 1, 1, 1, 1 ], filBoo : false, griStr : 'ownActDiv', ideStr : 'owners buttons', pagStr : 'about'          }, // What: About Owners Buttons Case. Why: The owners panel's two buttons stack, each as wide as the panel has room for. How: This checks each sits on its own row at one width.
	{ cenBoo : false, colArr : [ 1, 1, 1, 1 ], filBoo : false, griStr : 'conNotAsi', ideStr : 'note cards',     pagStr : 'contact'        }, // What: Note Cards Case. Why: Contact's two note cards stack in one column, beside the form or below it. How: This checks each sits on its own row at one width.
	{ cenBoo : false, colArr : [ 1, 2, 2, 2 ], filBoo : false, griStr : 'notActDiv', ideStr : 'buttons',        pagStr : 'not-found'      }  // What: Not Found Buttons Case. Why: The 404 page's two buttons sit side by side above 480px wide, and stack at 480px and below, where they should match in width. How: This checks their rows and, once stacked, their widths.


];



type PagCasTyp = { ideStr : string, patStr : string }; // What: Page Case Type. Why: Each test opens one page. How: This names the page and its path.

const PAG_CAS_ARR : PagCasTyp[] = [ // What: Page Case Array. Why: Only the pages holding a grid of cards or a group of stacking buttons are opened. How: Each row names a page and its path.


	{ ideStr : 'home',           patStr : '/'                }, // What: Home Case. Why: The home page holds the steps, the picks, and the owners band's buttons. How: This opens the home page.
	{ ideStr : 'places',         patStr : '/places'          }, // What: Places Case. Why: The Places page holds the results grid. How: This opens the listing.
	{ ideStr : 'place-254-cafe', patStr : '/places/254-cafe' }, // What: Place 254 Cafe Case. Why: A place's own page holds the hero's two buttons and the Visit section's two panels. How: This opens 254 Cafe's page.
	{ ideStr : 'about',          patStr : '/about'           }, // What: About Case. Why: The About page holds the sidebar's panels, figures, and buttons. How: This opens the About page.
	{ ideStr : 'contact',        patStr : '/contact'         }, // What: Contact Case. Why: The Contact page holds the note cards. How: This opens the Contact page.
	{ ideStr : 'not-found',      patStr : '/missing'         }  // What: Not Found Case. Why: The 404 page holds two buttons that stack. How: This opens an address the site doesn't have.


];



const WID_LIS_ARR = [ 280, 320, 360, 390, 440, 441, 480, 481, 640, 641, 768, 960, 961, 1280, 1439, 1440, 1920 ]; // What: Width List Array. Why: A grid changes its column count at the breakpoints. How: This lists the responsive suite's widths, the site's 440px, 480px, 640px, and 960px breakpoints with the pixel past each, and 1,440px with the pixel before it, included.

// #endregion Constants



// #region Helpers

type GriArgTyp = { casArr : GriCasTyp[], filStr : string, widStr : string }; // What: Grid Argument Type. Why: The page function can't read this file, so it takes what it checks as its argument. How: This names the grids to check, the filter choice in use, and the width for the problem entries.

// #region griProFun

/**
 * griProFun = Grid Problems Function
 *
 * @summary
 * Runs inside the page and returns a problem for each grid whose rows break
 * the Card Grids rule. Each grid is found by its module class, and its
 * visible children are grouped into rows by their rounded tops. A grid that
 * keeps even rows fails when any two rows hold different numbers of items. A
 * centered grid fails when a row before the last holds fewer items than the
 * fullest row, or when the room left of its last row differs by more than
 * 2px from the room right of it, measured inside the grid's padding. Either
 * kind fails when its fullest row holds a different number of items from the
 * case's column count for the breakpoint the browser reports, capped at the
 * items there are, and when the widths of a centered grid's items, or of
 * items sitting in one column, differ by more than a pixel. A missing grid
 * or one with no visible items is a problem too. Passed to Playwright's
 * evaluate, so it reads its grids from its argument rather than from this
 * file.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param griArgObj - Grid Argument Object: {@link GriArgTyp}
 *
 * @returns Every grid problem found.
 * @see {@link proLisArr}
 *
 * @example
 * ```ts
 * page.evaluate(griProFun, griArgObj) // => [ 'picks grid ...' ]
 * ```
 *
*/

function griProFun ( griArgObj : GriArgTyp ) : string[] {


	const breIndNum = [ 480, 640, 960 ].findIndex( ( breWidNum ) => matchMedia( `( max-width : ${ breWidNum }px )` ).matches ); // What: Breakpoint Index Number. Why: Each grid's column count depends on which of the site's breakpoints applies, and WebKit's Linux build measures its media queries without its scrollbar, a few pixels narrower than the window. How: This asks the browser for the first of the 480px, 640px, and 960px breakpoints the width falls under, or -1 above them all.

	const proLisArr : string[] = []; // What: Problem List Array. Why: Every grid's problems should be reported, not just the first. How: This collects them.


	for ( const griCasObj of griArgObj.casArr ) { // What: Grid Loop. Why: Every grid named for the page is checked. How: This judges each in turn.


		const griCurEle = document.querySelector( `[class*="_${ griCasObj.griStr }_"]` );                                                // What: Grid Current Element. Why: The grid's rows are measured from its items. How: This finds the grid by the source name inside its hashed module class.
		const labGriStr = `${ griCasObj.ideStr }${ griArgObj.filStr ? ` under "${ griArgObj.filStr }"` : '' } at ${ griArgObj.widStr }`; // What: Label Grid String. Why: A problem should say which grid, filter choice, and width it appeared at. How: This names the grid, the choice when one is in use, and the width.


		if ( !griCurEle ) { proLisArr.push( `${ labGriStr } is missing` ); continue; } // What: Missing Grid Guard. Why: A grid that can't be found can't keep its rows, and the check shouldn't pass by finding nothing. How: This records it and moves to the next grid.



		const carEleArr = [ ...griCurEle.children ].filter( ( carCurEle ) => carCurEle.getBoundingClientRect().width > 0 ); // What: Card Element Array. Why: A hidden child, such as the fourth pick above 960px wide, takes no place in a row. How: This keeps the grid's children that have width.


		if ( !carEleArr.length ) { proLisArr.push( `${ labGriStr } holds nothing visible` ); continue; } // What: Empty Grid Guard. Why: A grid with no items would pass without being checked. How: This records it and moves to the next grid.



		const rowTopMap = new Map< number, DOMRect[] >(); // What: Row Top Map. Why: Items in one row share a top. How: This groups each item's box under its rounded top.


		for ( const carCurEle of carEleArr ) { // What: Card Loop. Why: Every item belongs to one row. How: This files each item's box under its row.


			const carRecObj = carCurEle.getBoundingClientRect(); // What: Card Rect Object. Why: An item's row and edges come from its box. How: This measures it.
			const rowTopNum = Math.round( carRecObj.top );       // What: Row Top Number. Why: Items in one row can differ by a fraction of a pixel. How: This rounds the item's top to a whole pixel.


			rowTopMap.set( rowTopNum, [ ...( rowTopMap.get( rowTopNum ) ?? [] ), carRecObj ] ); // What: Row Add Call. Why: The item joins the row at its top. How: This appends its box to that row's list.


		}



		const rowRecArr = [ ...rowTopMap.entries() ].sort( ( oneEntArr, twoEntArr ) => oneEntArr[ 0 ] - twoEntArr[ 0 ] ).map( ( rowEntArr ) => rowEntArr[ 1 ] );       // What: Row Rect Array. Why: Rows are judged from top to bottom, the last one by its place. How: This lists each row's item boxes, ordered by their top.
		const rowCouArr = rowRecArr.map( ( rowCurArr ) => rowCurArr.length );                                                                                          // What: Row Count Array. Why: The rule compares how many items each row holds. How: This counts each row's items.
		const fulCouArr = griCasObj.cenBoo ? rowCouArr.slice( 0, -1 ) : rowCouArr;                                                                                     // What: Full Count Array. Why: Every row of an even grid has to be full, while a centered grid's last row may be short. How: This keeps every row's count, or every count but the last for a centered grid.
		const maxCouNum = Math.max( ...rowCouArr ); // What: Maximum Count Number. Why: A full row holds as many items as the fullest row. How: This finds the most items any row holds.
		const rowLisStr = rowCouArr.length > 2 ? `${ rowCouArr.slice( 0, -1 ).join( ', ' ) }, and ${ rowCouArr[ rowCouArr.length - 1 ] }` : rowCouArr.join( ' and ' ); // What: Row List String. Why: A problem should read as a phrase. How: This joins the counts with commas and "and".


		if ( fulCouArr.some( ( rowCouNum ) => rowCouNum !== maxCouNum ) ) proLisArr.push( `${ labGriStr } has rows of ${ rowLisStr }` ); // What: Full Row Check. Why: A row short of the others breaks the Card Grids rule, apart from the centered grid's last row. How: This records the row counts when a row that has to be full isn't.



		const colExpNum = Math.min( griCasObj.colArr[ breIndNum < 0 ? 3 : breIndNum ], carEleArr.length ); // What: Column Expected Number. Why: Each grid steps through its own column counts at the site's breakpoints, and a filter leaving fewer cards than columns can't fill the first row. How: This reads the case's count for the breakpoint that applies, its last count above them all, and caps it at the items there are.


		if ( maxCouNum !== colExpNum ) proLisArr.push( `${ labGriStr } has ${ maxCouNum } columns instead of ${ colExpNum }` ); // What: Column Step Check. Why: Rows that are merely even could hide a grid stuck at one column count. How: This records a fullest row holding a different number of items from the width's column count.



		const carWidArr = carEleArr.map( ( carCurEle ) => carCurEle.getBoundingClientRect().width ); // What: Card Width Array. Why: Items in one column, and a centered grid's cards, should match in width. How: This measures each item's width.
		const widDifNum = Math.max( ...carWidArr ) - Math.min( ...carWidArr );                       // What: Width Difference Number. Why: Matching items differ by no more than rounding. How: This measures how far the widest item is from the narrowest.

		const samWidBoo = griCasObj.cenBoo || maxCouNum === 1; // What: Same Width Boolean. Why: Only a centered grid's cards and items sitting in one column have to share a width, since a row of buttons may size each to its words. How: This is true for a centered grid or one whose fullest row holds one item.


		if ( samWidBoo && widDifNum > 1 ) proLisArr.push( `${ labGriStr } holds items whose widths differ by ${ Math.round( widDifNum ) }px` ); // What: Same Width Check. Why: Stacked buttons or cards of uneven widths look ragged, and a centered odd card should keep the others' width. How: This records the difference when it's more than a pixel.



		if ( !griCasObj.cenBoo ) continue; // What: Even Grid Guard. Why: Only the centered grid's last row is checked from here on. How: This moves on from every grid that keeps even rows.



		const griRecObj = griCurEle.getBoundingClientRect();                                                                    // What: Grid Rect Object. Why: The last row is centered within the grid. How: This measures the grid's box.
		const griStyObj = getComputedStyle( griCurEle );                                                                        // What: Grid Style Object. Why: The grid's padding sits outside its content box. How: This reads its computed styles.
		const conLefNum = griRecObj.left + griCurEle.clientLeft + parseFloat( griStyObj.paddingLeft );                          // What: Content Left Number. Why: The room left of the row is measured from the content box's edge. How: This is the grid's left edge inside its border and padding.
		const conRigNum = griRecObj.left + griCurEle.clientLeft + griCurEle.clientWidth - parseFloat( griStyObj.paddingRight ); // What: Content Right Number. Why: The room right of the row is measured to the content box's edge. How: This is the grid's right edge inside its border and padding.
		const lasRowArr = rowRecArr[ rowRecArr.length - 1 ];                                                                    // What: Last Row Array. Why: Only the last row may be short, so its centering is what's checked. How: This holds its item boxes.
		const lefSpaNum = Math.min( ...lasRowArr.map( ( carRecObj ) => carRecObj.left ) ) - conLefNum;                          // What: Left Space Number. Why: A centered row leaves the same room on each side. How: This measures the room left of the row's first card.
		const rigSpaNum = conRigNum - Math.max( ...lasRowArr.map( ( carRecObj ) => carRecObj.right ) );                         // What: Right Space Number. Why: A centered row leaves the same room on each side. How: This measures the room right of the row's last card.


		if ( Math.abs( lefSpaNum - rigSpaNum ) > 2 ) proLisArr.push( `${ labGriStr } has its last row ${ Math.round( lefSpaNum ) }px from the left and ${ Math.round( rigSpaNum ) }px from the right` ); // What: Centered Row Check. Why: A short last row has to sit centered under the rule's exception. How: This records the two rooms when they differ by more than 2px.


	}



	return proLisArr; // What: Problem List Return. Why: The test prints whatever was found. How: This hands back every problem collected.


}

// #endregion griProFun

// #endregion Helpers



// #region Module Init

test.describe.configure( { mode : 'parallel' } ); // What: Parallel Mode Call. Why: Each test opens its own state in its own page, so none depends on another, and run in sequence this file set the pace of the end of a run. How: This lets the file's tests spread across the workers.



for ( const pagCasObj of PAG_CAS_ARR ) { // What: Page Loop. Why: Every page with a grid of cards is checked. How: This declares each page's tests.


	const griCasArr = GRI_CAS_ARR.filter( ( griCasObj ) => griCasObj.pagStr === pagCasObj.ideStr ); // What: Grid Case Array. Why: Each test checks only the grids on its page. How: This keeps the rows naming the page.
	const filGriArr = griCasArr.filter( ( griCasObj ) => griCasObj.filBoo );                        // What: Filtered Grid Array. Why: Only a grid the filters change is checked again under each choice. How: This keeps the page's rows marked as filtered.


	for ( const widCurNum of WID_LIS_ARR ) { // What: Width Loop. Why: A grid's rows change with the width. How: This declares one test per width.


		test( `${ pagCasObj.ideStr } card grids keep their rows at ${ widCurNum.toLocaleString( 'en-US' ) }px`, async ( { page : curPagObj } ) => { // What: Grid Rows Test. Why: Every grid of cards should keep its rows at every width. How: This opens the page at the width, then checks its grids, and at the filter widths checks a filtered grid again under each filter choice.


			await curPagObj.emulateMedia( { reducedMotion : 'reduce' } ); // What: Reduced Motion Emulation. Why: Entrance animations don't change the rows, so waiting on them only slows the run. How: This makes the page match prefers-reduced-motion, which turns them off.

			await opeStaFun( curPagObj, { heiNum : 900, ideStr : pagCasObj.ideStr, patStr : pagCasObj.patStr, widNum : widCurNum } ); // What: Page Open Call. Why: The rows are measured settled. How: This opens the page's path at the width, with the same height for every width.


			const filCasArr = filGriArr.length && FIL_WID_ARR.includes( widCurNum ) ? FIL_CAS_ARR : [];                       // What: Filter Case Array. Why: The filters are walked only on a page with a filtered grid, at the filter widths. How: This holds the filters there, and nothing otherwise.
			const widLabStr = `${ widCurNum.toLocaleString( 'en-US' ) }px`;                                                   // What: Width Label String. Why: A problem should say its width the way a person reads it. How: This writes the width with a thousands separator.
			const proAllArr = await curPagObj.evaluate( griProFun, { casArr : griCasArr, filStr : '', widStr : widLabStr } ); // What: Problem All Array. Why: Every choice's problems should be reported together. How: This starts with the problems of the page's grids as loaded, with no filter chosen.


			for ( const filCasObj of filCasArr ) { // What: Filter Loop. Why: Each filter can change the grid's cards. How: This walks each filter's choices in turn.


				const filSelObj = curPagObj.getByLabel( filCasObj.labStr, { exact : true } );           // What: Filter Select Object. Why: Each choice is made in the filter's own select. How: This finds it by its exact label, since the footer's "Towns" list holds the word "Town" too.
				const optNamArr = ( await filSelObj.locator( 'option' ).allTextContents() ).slice( 1 ); // What: Option Name Array. Why: The grid has to keep its rows under each choice the filter offers. How: This reads every option's words but the first, which chooses nothing.


				expect( optNamArr.length ).toBeGreaterThan( 0 ); // What: Options Found Assertion. Why: A filter with no choices would pass without being checked. How: This requires at least one option after the first.


				for ( const optNamStr of optNamArr ) { // What: Option Loop. Why: Each choice leaves a different number of cards. How: This chooses each option in turn and checks the filtered grid.


					await filSelObj.selectOption( { label : optNamStr } ); // What: Option Select Call. Why: The grid has to be checked with the choice made. How: This chooses the option by its words.

					await expect( curPagObj ).toHaveURL( ( curUrlObj ) => curUrlObj.searchParams.get( filCasObj.parStr ) === optNamStr ); // What: Filtered Address Assertion. Why: The grid is read only once the choice has applied, which the page records in its address. How: This waits until the filter's parameter holds the option.

					await curPagObj.evaluate( () => new Promise( ( resFun ) => requestAnimationFrame( () => requestAnimationFrame( resFun ) ) ) ); // What: Two Frame Wait. Why: The filtered cards should be drawn before they're measured. How: This waits two animation frames.

					proAllArr.push( ...await curPagObj.evaluate( griProFun, { casArr : filGriArr, filStr : optNamStr, widStr : widLabStr } ) ); // What: Problem Record Call. Why: Each choice's problems join the test's list. How: This checks the filtered grid with the choice and width it's reported under.


				}



				await filSelObj.selectOption( { index : 0 } ); // What: Filter Reset Call. Why: The next filter should be walked on its own. How: This chooses the select's first option, which chooses nothing.


			}



			expect( proAllArr ).toEqual( [] ); // What: No Grid Problems Assertion. Why: The width passes only when every grid keeps its rows. How: This compares the problems with an empty list, so a failure prints each one.


		} );


	}


}

// #endregion Module Init


