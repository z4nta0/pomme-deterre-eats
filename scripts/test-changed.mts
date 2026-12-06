


// #region Imports

import { execFileSync } from 'node:child_process'; // What: Execute File Sync. Why: The changes are read from git. How: This runs a git command and returns what it prints.
import { readdirSync  } from 'node:fs';            // What: Read Directory Sync. Why: Each place with a page has one detail file, and the tests live in folders. How: This lists a folder.
import { readFileSync } from 'node:fs';            // What: Read File Sync. Why: The test files name each page's tests, and a changed file is read for its rows. How: This reads a file.
import { spawnSync    } from 'node:child_process'; // What: Spawn Sync. Why: The chosen tests run through Playwright, printing as they go. How: This runs it and waits for it to finish.

// #endregion Imports



/**
 * test-changed.mts = Change-Based Test Runner
 *
 * @summary
 * Runs the tests a branch's changes can reach, which is what npm test does.
 * It reads every file the branch changes against main, committed or not.
 * A change limited to listed places (a detail file, a photo or logo, a row
 * in the listings table, the image map, a test row, or a baseline) runs
 * every suite on those places' pages, on Home and Places, which show their
 * cards, and on About when the listings table changed, since About counts
 * the places, along with every test that isn't tied to one page. Only the
 * other pages' own tests are left out. A change to the guide's notes, the
 * design scripts, or the project's scripts runs nothing, and any other
 * change runs every suite, the same as npm run test:full. Arguments after
 * the script, such as --workers=2, are passed on to Playwright.
 *
 * Sections:
 *  - Constants
 *  - Module State
 *  - Helpers
 *  - Module Init
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const DET_DIR_STR = 'src/core/details/';                                                                                                                  // What: Details Directory String. Why: Each place with a page has one detail file there. How: This is the folder's path from the project root.
const IMA_FIL_STR = 'src/ui/place-images.ts';                                                                                                             // What: Images File String. Why: The image map holds one entry per place. How: This is its path.
const NON_SIT_REG = /^(?:[^/]+\.md|\.gitignore|design\/|scripts\/)/;                                                                                      // What: Non-Site Regular Expression. Why: Notes, the design scripts, and the project's scripts never reach the built site. How: This matches their paths, which the run ignores.
const PLA_FIL_STR = 'src/core/places.ts';                                                                                                                 // What: Places File String. Why: The listings table holds one row per place. How: This is its path.
const PLA_REC_REG = /^src\/(?:core\/details\/|assets\/places\/)|^public\/previews\/|^tests\/rendering\/baselines\//;                                      // What: Place Record Regular Expression. Why: A place's detail, images, preview card, and baselines are named for it. How: This matches the folders whose files name their place.
const ROW_FIL_ARR = [ IMA_FIL_STR, PLA_FIL_STR, 'public/sitemap.xml', 'src/core/place-details.ts', 'tests/seo/head.spec.ts', 'tests/support/states.ts' ]; // What: Row File Array. Why: These files hold a row or entry per place, so a change to one place's row reaches only that place. How: This lists them for the row check.

// #endregion Constants



// #region Module State

const BAS_REF_STR = execFileSync( 'git', [ 'merge-base', 'HEAD', 'main' ], { encoding : 'utf8' } ).trim(); // What: Base Reference String. Why: A branch's changes are counted from where it left main. How: This reads the commit the branch and main share.
const PAS_ARG_ARR = process.argv.slice( 2 );                                                               // What: Pass Arguments Array. Why: A run may need Playwright's own options, such as fewer workers. How: This keeps every argument given after the script.
const SLU_LIS_ARR = readdirSync( DET_DIR_STR ).map( ( filNamStr ) => filNamStr.replace( /\.json$/, '' ) ); // What: Slug List Array. Why: Only a place with a page has tests of its own. How: This lists the detail files' names, which are the places' slugs.

const CHA_FIL_ARR = [ // What: Changed File Array. Why: The run is chosen from every file the branch changes. How: This joins the files changed since the base, committed or not, with new files git doesn't track yet.


	...execFileSync( 'git', [ 'diff', '--name-only', BAS_REF_STR ], { encoding : 'utf8' } ).split( '\n' ),                      // What: Changed Tracked Spread. Why: Committed, staged, and unstaged changes all count. How: This lists every tracked file that differs from the base.
	...execFileSync( 'git', [ 'ls-files', '--others', '--exclude-standard' ], { encoding : 'utf8' } ).split( '\n' ) // What: Untracked File Spread. Why: A new file not yet added still changes the site. How: This lists the files git doesn't track and doesn't ignore.


].filter( ( filNamStr ) => filNamStr !== '' );

const IDE_PAT_MAP = new Map< string, string >(); // What: Identifier Path Map. Why: A test is named by its case, and each spec names a place's case its own way. How: This maps every case name the test files give to the path it opens.



for ( const tesFilStr of readdirSync( 'tests', { recursive : true, encoding : 'utf8' } ).filter( ( filNamStr ) => filNamStr.endsWith( '.ts' ) && !filNamStr.startsWith( 'output' ) ) ) { // What: Test File Loop. Why: Every spec and helper may list cases. How: This reads each TypeScript file under tests, leaving out the test output.


	for ( const casMatArr of readFileSync( `tests/${ tesFilStr }`, 'utf8' ).matchAll( /ideStr *: *'([a-z0-9-]+)'[^}\n]*patStr *: *'([^']+)'/g ) ) { // What: Case Row Loop. Why: Each one-line case row names a case and its path. How: This records every pair.


		IDE_PAT_MAP.set( casMatArr[ 1 ], casMatArr[ 2 ] );                                  // What: Case Name Set. Why: Most tests use the case's name as written. How: This maps it to its path.
		IDE_PAT_MAP.set( casMatArr[ 1 ].replace( /-(?:desktop|phone)/, '' ), casMatArr[ 2 ] ); // What: Widthless Name Set. Why: The reflow test names a state without its width, since it sets its own. How: This maps the name with its width word dropped to the same path.


	}


}

// #endregion Module State



// #region Helpers

// #region filSluFun

/**
 * filSluFun = File Slug Function
 *
 * @summary
 * Finds the place a file is named for, such as a place's photo, logo, detail
 * file, or rendering baseline. A detail file and an image start with the
 * place's slug, while a baseline starts with its case name, which some specs
 * shorten, so a file under tests is looked up through the case names the
 * tests give.
 * The longest slug that fits wins, so a slug that begins another place's
 * slug can't claim its files.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param filPatStr - File Path String: The changed file's path from the
 *                    project root.
 *
 * @returns The place's slug, or null when the file names no place with a
 *          page, such as Home's baseline.
 *
 * @example
 * ```ts
 * filSluFun('src/assets/places/254-cafe-logo.svg') // => '254-cafe'
 * ```
 *
*/

function filSluFun ( filPatStr : string ) : string | null {


	const basNamStr = filPatStr.split( '/' ).pop()!; // What: Base Name String. Why: Only the file's own name says which place it's for. How: This drops the folders. // What: Non-Null Note. Why: Splitting a string always gives at least one part. How: The last part is the file's name.



	for ( const [ ideCurStr, patCurStr ] of filPatStr.startsWith( 'tests/' ) ? [ ...IDE_PAT_MAP ].sort( ( entOneArr, entTwoArr ) => entTwoArr[ 0 ].length - entOneArr[ 0 ].length ) : [] ) { // What: Case Name Loop. Why: A baseline is named for its case, longest names first so a shorter one can't claim a longer one's file, while a place's image or detail file, whose slug can begin like a case's name (Home Town Diner's photos and Home's case), is never read as a baseline. How: This returns the slug of the first case whose name begins a test file's name, and skips the cases for any other file.


		if ( basNamStr.startsWith( `${ ideCurStr }-` ) ) return patCurStr.startsWith( '/places/' ) ? patCurStr.slice( 8 ) : null; // What: Case Match Return. Why: A baseline belongs to its case's page. How: This returns the place's slug, or null for a page that isn't a place's.


	}



	return [ ...SLU_LIS_ARR ].sort( ( sluOneStr, sluTwoStr ) => sluTwoStr.length - sluOneStr.length ).find( ( sluCurStr ) => basNamStr.startsWith( `${ sluCurStr }-` ) || basNamStr === `${ sluCurStr }.json` ) ?? null; // What: Slug Match Return. Why: A detail file or an image starts with its place's slug. How: This returns the longest slug the name starts with, or null.


}

// #endregion filSluFun



// #region texSluFun

/**
 * texSluFun = Text Slugs Function
 *
 * @summary
 * Finds the places with pages that a stretch of text names: quoted on their
 * own, as a key or a slug value, in a path, such as an image's or a page's,
 * or as a detail file's name.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param texCurStr - Text Current String: The text to search.
 *
 * @returns The slugs the text names, in the detail folder's order.
 *
 * @example
 * ```ts
 * texSluFun("sluStr : '254-cafe',") // => [ '254-cafe' ]
 * ```
 *
*/

function texSluFun ( texCurStr : string ) : string[] {


	return SLU_LIS_ARR.filter( ( sluCurStr ) => [ `'${ sluCurStr }'`, `/${ sluCurStr }.json`, `places/${ sluCurStr }` ].some( ( neeCurStr ) => texCurStr.includes( neeCurStr ) ) ); // What: Named Slugs Return. Why: A place is named by its slug in quotes, in a path, or in its detail file's name. How: This keeps each slug the text names one of those ways.


}

// #endregion texSluFun



// #region rowSluFun

/**
 * rowSluFun = Row Slugs Function
 *
 * @summary
 * Finds the places a change to a file of per-place rows reaches, such as the
 * listings table. Each changed stretch of the file has to name a place,
 * either in its own lines or in the row or entry it sits in, which is found
 * by walking up to the nearest line that opens a row one tab in. A stretch
 * that names no place, such as a change to a type or a helper, means the
 * change isn't limited to places.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param filPatStr - File Path String: The changed file's path from the
 *                    project root.
 *
 * @returns The slugs the change names, or null when some changed stretch
 *          names none.
 *
 * @example
 * ```ts
 * rowSluFun('src/core/places.ts') // => [ '254-cafe' ]
 * ```
 *
*/

function rowSluFun ( filPatStr : string ) : string[] | null {


	const difTexStr = execFileSync( 'git', [ 'diff', '-U0', BAS_REF_STR, '--', filPatStr ], { encoding : 'utf8' } ); // What: Difference Text String. Why: Each changed stretch is judged on its own. How: This reads the file's changes with no lines of context.
	const filLinArr = readFileSync( filPatStr, 'utf8' ).split( '\n' );                                                   // What: File Line Array. Why: A changed line's row is found in the file as it is now. How: This reads its lines.
	const sluFouArr : string[] = [];                                                                                      // What: Slugs Found Array. Why: Every place the change names is run. How: This collects them.



	for ( const hunTexStr of difTexStr.split( /^(?=@@ )/m ).filter( ( texCurStr ) => texCurStr.startsWith( '@@ ' ) ) ) { // What: Hunk Loop. Why: Each changed stretch has to name a place. How: This walks the diff's hunks.


		const addTexStr = hunTexStr.split( '\n' ).filter( ( linCurStr ) => linCurStr.startsWith( '+' ) ).join( '\n' ); // What: Added Text String. Why: Only the changed lines say what changed, while the hunk's heading may quote any nearby line. How: This keeps the lines git marks as added.
		const remTexStr = hunTexStr.split( '\n' ).filter( ( linCurStr ) => linCurStr.startsWith( '-' ) ).join( '\n' ); // What: Removed Text String. Why: A removed line can name a place as much as an added one. How: This keeps the lines git marks as removed.

		const difSluArr = texSluFun( addTexStr + remTexStr ).filter( ( sluCurStr ) => addTexStr.split( sluCurStr ).length !== remTexStr.split( sluCurStr ).length ); // What: Differing Slugs Array. Why: A line listing every place, such as the detail lookup, changes for the one place added to it. How: This keeps the places named a different number of times before and after.

		const chaTexStr = difSluArr.length > 0 ? difSluArr.map( ( sluCurStr ) => `'${ sluCurStr }'` ).join( ' ' ) : addTexStr + remTexStr; // What: Changed Text String. Why: The stretch is judged by the places it changes, or by everything it names when it changes the same places on both sides. How: This holds the differing places quoted, or else the changed lines.
		const linNumNum = Number( /^@@ -\S+ \+(\d+)/.exec( hunTexStr )![ 1 ] );                                     // What: Line Number Number. Why: The stretch's row is found from where it sits. How: This reads the line the hunk starts at in the file as it is now. // What: Non-Null Note. Why: Every hunk opens with its line numbers. How: The pattern always matches a hunk's first line.

		let rowTexStr = ''; // What: Row Text String. Why: A changed field's place is named elsewhere in its row. How: This holds the row's lines once found, empty when the stretch names its own place or sits outside every row.



		for ( let rowIndNum = Math.min( linNumNum, filLinArr.length ) - 1; rowIndNum >= 0 && texSluFun( chaTexStr ).length === 0; rowIndNum-- ) { // What: Row Opening Loop. Why: A stretch that names no place may sit inside a row that does. How: This walks up from the stretch toward the file's top, only when the stretch names no place itself.


			if ( /^\t\}/.test( filLinArr[ rowIndNum ] ) && rowIndNum < linNumNum - 1 ) break; // What: Row End Guard. Why: Passing another row's end means the stretch sits between rows. How: This stops the walk.



			if ( /^\t(?:\{|'[^']+' : \{)/.test( filLinArr[ rowIndNum ] ) ) { // What: Row Opening Check. Why: The row's own lines name its place. How: This gathers them from the opening line to the row's end, unless the line is a whole row of its own.


				const endIndNum = filLinArr.findIndex( ( linCurStr, linIndNum ) => linIndNum > rowIndNum && /^\t\}/.test( linCurStr ) ); // What: End Index Number. Why: The row ends at its closing line. How: This finds the first closing line below its opening.

				rowTexStr = /\}/.test( filLinArr[ rowIndNum ] ) ? '' : filLinArr.slice( rowIndNum, endIndNum + 1 ).join( '\n' ); // What: Row Text Assignment. Why: The row's lines name its place, while a one-line row above the stretch is another row. How: This keeps the row's lines, or nothing for a one-line row.

				break;


			}


		}



		const hunSluArr = texSluFun( chaTexStr + rowTexStr ); // What: Hunk Slugs Array. Why: The places a stretch reaches are the ones it or its row names. How: This reads them from the changed lines and the row.



		if ( hunSluArr.length === 0 && !/sluStr : '/.test( chaTexStr + rowTexStr ) ) return null; // What: Unnamed Stretch Guard. Why: A stretch that names no place, and isn't a row for a place without a page, could reach any page. How: This returns null, which runs every suite.



		sluFouArr.push( ...hunSluArr ); // What: Slugs Found Push. Why: Every place the change names is run. How: This adds the stretch's places.


	}



	return sluFouArr;


}

// #endregion rowSluFun

// #endregion Helpers



// #region Module Init

let fulRunStr = '';    // What: Full Run String. Why: The report says what made a run full. How: This holds the first file that did, empty while the change stays limited to places.
let tabChaBoo = false; // What: Table Changed Boolean. Why: About counts the listed places, so it's run when the listings table changes. How: This is set when it does.

const SLU_RUN_SET = new Set< string >(); // What: Slug Run Set. Why: Each changed place's pages are run. How: This collects their slugs.



for ( const chaFilStr of CHA_FIL_ARR.filter( ( filNamStr ) => !NON_SIT_REG.test( filNamStr ) ) ) { // What: Changed File Loop. Why: Each file that reaches the site decides what runs. How: This sorts each one into a place's change or a shared one.


	if ( fulRunStr !== '' ) break; // What: Full Run Guard. Why: Once one file reaches every page, the rest can't narrow the run. How: This stops sorting.



	if ( ROW_FIL_ARR.includes( chaFilStr ) ) { // What: Row File Branch. Why: A change to a per-place file reaches only the places it names. How: This runs those places, or everything when a stretch names none.


		const rowSluArr = rowSluFun( chaFilStr ); // What: Row Slugs Array. Why: The change reaches the places its stretches name. How: This reads them, or null when one names none.



		if ( rowSluArr === null ) fulRunStr = chaFilStr; // What: Shared Row Change Branch. Why: A stretch naming no place could reach any page. How: This records the file as the reason for a full run.

		else rowSluArr.forEach( ( sluRowStr ) => SLU_RUN_SET.add( sluRowStr ) ); // What: Row Places Branch. Why: The change reaches the places it names. How: This adds each one to the run.



		if ( chaFilStr === PLA_FIL_STR ) tabChaBoo = true; // What: Table Change Check. Why: About counts the listed places. How: This runs About when the listings table changed.


	}

	else if ( /^tests\/rendering\/baselines\/(?:about|home|places)-/.test( chaFilStr ) ) { // What: Main Baseline Branch. Why: Home's and Places' baselines change with any card, and About's with the count of places. How: This runs About when its baseline changed, since Home and Places run anyway.


		if ( chaFilStr.includes( '/about-' ) ) tabChaBoo = true; // What: About Baseline Check. Why: About's look changed with the listings. How: This runs About when its baseline changed.


	}

	else if ( PLA_REC_REG.test( chaFilStr ) ) { // What: Place File Branch. Why: A place's own file reaches only that place. How: This runs the place the file is named for, or everything when it names none.


		const sluCurStr = filSluFun( chaFilStr ); // What: Slug Current String. Why: The file's name says which place it's for. How: This reads its slug, or null when it names no place with a page.



		if ( sluCurStr === null ) fulRunStr = chaFilStr; // What: Unnamed File Branch. Why: A file in a place folder that names no place could be shared. How: This records the file as the reason for a full run.

		else SLU_RUN_SET.add( sluCurStr ); // What: Named Place Branch. Why: The file reaches only its place. How: This adds the place to the run.


	}

	else fulRunStr = chaFilStr; // What: Shared File Branch. Why: Any other file can reach every page. How: This records the file as the reason for a full run.


}



const CON_ARG_ARR = [ 'playwright', 'test', '--config', 'tests/playwright.config.ts' ]; // What: Config Arguments Array. Why: Every run reads the suites' config. How: This starts Playwright with it.



if ( fulRunStr !== '' ) { // What: Full Run Branch. Why: A shared change can reach any page. How: This runs every suite.


	console.log( `${ fulRunStr } can reach every page, so every suite runs.` ); // What: Full Run Report. Why: The reader should know why the run is full. How: This names the file that made it so.

	process.exit( spawnSync( 'npx', [ ...CON_ARG_ARR, ...PAS_ARG_ARR ], { stdio : 'inherit' } ).status ?? 1 ); // What: Full Run Call. Why: A shared change gets the full suites. How: This runs Playwright with no filter and exits with its status.


}

else if ( SLU_RUN_SET.size === 0 && !tabChaBoo && !CHA_FIL_ARR.some( ( filNamStr ) => !NON_SIT_REG.test( filNamStr ) ) ) { // What: Empty Run Branch. Why: A change to notes or scripts alone reaches no page. How: This runs nothing.


	console.log( 'Nothing that reaches the site has changed, so no tests run. npm run test:full runs every suite.' ); // What: Empty Run Report. Why: The reader should know nothing ran on purpose. How: This says so and names the full run.


}

else { // What: Place Run Branch. Why: A change limited to places reaches their pages, Home, Places, and the tests tied to no one page. How: This leaves out every other page's own tests.


	const PAG_OFF_ARR = [ 'contact', 'menu', 'not-found', ...( tabChaBoo ? [] : [ 'about' ] ) ]; // What: Pages Off Array. Why: These pages show no place's card. How: This lists the main pages left out, About only when the listings table didn't change.
	const PLA_OFF_ARR = [ ...IDE_PAT_MAP ].filter( ( [ , patCurStr ] ) => patCurStr.startsWith( '/places/' ) && !SLU_RUN_SET.has( patCurStr.slice( 8 ) ) ).map( ( [ ideCurStr ] ) => ideCurStr ); // What: Places Off Array. Why: An unchanged place's page can't be reached by another place's change. How: This lists the case names of every other place's page.
	const ROU_OFF_ARR = [ ...( tabChaBoo ? [] : [ 'about' ] ), 'contact', 'no-such-page', 'places/no-such-place', ...SLU_LIS_ARR.filter( ( sluCurStr ) => !SLU_RUN_SET.has( sluCurStr ) ).map( ( sluCurStr ) => `places/${ sluCurStr }` ) ]; // What: Routes Off Array. Why: The SEO suite names each page's test by its path. How: This lists the paths of the pages left out.

	const OFF_PAT_STR = `\\.spec\\.ts (?:(?:${ [ ...PAG_OFF_ARR.map( ( pagCurStr ) => `${ pagCurStr }(?:-[a-z-]+)?` ), ...PLA_OFF_ARR ].join( '|' ) }) |/(?:${ ROU_OFF_ARR.join( '|' ) }) has the right head)`; // What: Off Pattern String. Why: Playwright leaves out the tests a pattern matches. How: This matches a test named for a left-out page's case or a left-out path's head.



	console.log( `Running the tests for ${ SLU_RUN_SET.size > 0 ? [ ...SLU_RUN_SET ].join( ', ' ) : 'the listing' }, Home, Places${ tabChaBoo ? ', About' : '' }, and the tests tied to no one page. npm run test:full runs every suite.` ); // What: Place Run Report. Why: The reader should know what the run covers. How: This names the places and pages it runs.

	process.exit( spawnSync( 'npx', [ ...CON_ARG_ARR, '--grep-invert', OFF_PAT_STR, ...PAS_ARG_ARR ], { stdio : 'inherit' } ).status ?? 1 ); // What: Place Run Call. Why: Only the reachable tests run. How: This runs Playwright leaving out the other pages' tests and exits with its status.


}

// #endregion Module Init


