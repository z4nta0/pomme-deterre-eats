


// #region Imports

import { expect } from '@playwright/test'; // What: Expect. Why: Each check passes only when a page's raw HTML names what the page loads. How: This asserts on the files each page requests.
import { test   } from '@playwright/test'; // What: Test. Why: Each page and width is its own test. How: This declares them.

// #endregion Imports



/**
 * preloads.spec.ts = Preloads Spec
 *
 * @summary
 * Checks that the built site's raw pages ask early for what each page needs,
 * which PageSpeed reads as how soon its largest paint can start. Each raw
 * page is opened at the address Netlify serves it from, and every script and
 * stylesheet the page requests has to be named in the raw HTML, rather than
 * found only once the app's script has run, with none fetched twice. The
 * built rewrite rules have to serve each raw page at its address, ahead of
 * the catch-all. Home, at a phone's width and wider ones, has to fetch
 * exactly one copy of its hero's photo, the one its raw page preloads for
 * that width.
 *
 * Sections:
 *  - Constants
 *  - Module Init
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const HER_WID_ARR = [ [ 390, 'phone' ], [ 480, 'phone' ], [ 500, 'medium' ], [ 1280, 'small' ] ] as const; // What: Hero Width Array. Why: A phone gets the photo's portrait copy, and a wider screen the whole photo, at the size it needs. How: Each row pairs a screen width with the copy it should fetch, with the switch's own width and one just past it, 500px rather than 481px, since WebKit on a computer takes its scrollbar out of the width it measures. // What: Type Assertion Note. Why: Without it each row widens to one mixed list, so the width and the name lose their own types. How: The rows are fixed pairs.
const PRE_URL_STR = 'http://localhost:5208';                                                                  // What: Preview URL String. Why: The raw pages are written by the build, which only the preview server serves. How: This is its address.

const RAW_PAG_ARR = [ // What: Raw Page Array. Why: Each kind of page has its own raw page. How: Each row pairs an address with the file Netlify serves there, one place standing for them all.


	[ '/about', '/pages/about.html' ],                           // What: About Row. Why: About loads its own code. How: This names its raw page.
	[ '/contact', '/pages/contact.html' ],                       // What: Contact Row. Why: Contact loads its own code. How: This names its raw page.
	[ '/places', '/pages/places.html' ],                         // What: Places Row. Why: The listing loads its own code. How: This names its raw page.
	[ '/places/pomme-de-ritas', '/places/pomme-de-ritas.html' ], // What: Place Row. Why: A place's page loads its own code and the place's detail. How: This names one place's raw page.
	[ '/privacy', '/pages/privacy.html' ]                        // What: Privacy Row. Why: Privacy loads its own code. How: This names its raw page.


];

// #endregion Constants



// #region Module Init

for ( const [ patStr, rawPatStr ] of RAW_PAG_ARR ) { // What: Raw Page Loop. Why: Every raw page has to ask for its own page's files. How: This declares one test per row.


	test( `${ patStr } names every script and stylesheet it loads in its raw page`, async ( { page : curPagObj, request : reqConObj } ) => { // What: Page Files Test. Why: A file found only once the app's script has run starts loading a step late on a slow phone. How: This opens the raw page at its address and compares the files it requests with the ones its HTML names.


		const rawHtmStr = await ( await reqConObj.get( `${ PRE_URL_STR }${ rawPatStr }` ) ).text();      // What: Raw HTML String. Why: The browser can only start early on what the raw page names. How: This fetches the built file.
		const redTexStr = await ( await reqConObj.get( `${ PRE_URL_STR }/_redirects` ) ).text();         // What: Redirects Text String. Why: The raw page is only served at its address through a rewrite rule. How: This fetches the built rules.
		const rulLisArr = redTexStr.split( '\n' ).map( ( linCurStr ) => linCurStr.trim().split( /\s+/ ) ); // What: Rule List Array. Why: Each rule is checked by its fields. How: This splits each line into them.

		const reqFilArr : string[] = []; // What: Request File Array. Why: Every file the page loads is compared. How: This collects each script's and stylesheet's path.


		curPagObj.on( 'request', ( reqCurObj ) => { if ( /\/assets\/.*\.(css|js)$/.test( reqCurObj.url() ) ) reqFilArr.push( new URL( reqCurObj.url() ).pathname ); } ); // What: Request Listener. Why: The page's requests show what it loads. How: This records the built scripts and stylesheets.

		await curPagObj.route( `${ PRE_URL_STR }${ patStr }`, ( rouCurObj ) => rouCurObj.fulfill( { body : rawHtmStr, contentType : 'text/html' } ) ); // What: Rewrite Route Call. Why: The preview server doesn't read Netlify's rules, so it would serve index.html here. How: This answers the address with its raw page, as Netlify does.

		await curPagObj.goto( `${ PRE_URL_STR }${ patStr }` ); // What: Page Open Call. Why: The page loads its files as a visitor's would. How: This opens the address.

		await expect( curPagObj.locator( '#main h1' ) ).toBeVisible(); // What: Page Shown Assertion. Why: Every file the page needs has loaded once it shows. How: This waits for its heading.

		expect( reqFilArr.length ).toBeGreaterThan( 0 );                                                                                                // What: Files Found Assertion. Why: An empty list would pass the checks below without proving anything. How: This checks some files were requested.
		expect( reqFilArr.filter( ( filPatStr ) => !rawHtmStr.includes( filPatStr ) ) ).toEqual( [] );                                                  // What: Named Files Assertion. Why: A file the raw page leaves out loads late. How: This checks the raw page names every one.
		expect( reqFilArr.filter( ( filPatStr, filIndNum ) => reqFilArr.indexOf( filPatStr ) !== filIndNum ) ).toEqual( [] );                            // What: Single Fetch Assertion. Why: A preload the app can't reuse would fetch its file twice. How: This checks no file was requested again.
		expect( rulLisArr.findIndex( ( rulFieArr ) => rulFieArr.join( ' ' ) === `${ patStr } ${ rawPatStr } 200` ) ).toBeGreaterThanOrEqual( 0 );        // What: Rule Found Assertion. Why: Without its rule the address would serve index.html. How: This checks the built rules hold it.
		expect( rulLisArr.findIndex( ( rulFieArr ) => rulFieArr[ 0 ] === patStr ) ).toBeLessThan( rulLisArr.findIndex( ( [ rulPatStr ] ) => rulPatStr === '/*' ) ); // What: Rule Order Assertion. Why: Netlify uses the first rule that matches, so the catch-all has to come later. How: This compares their places.


	} );


}



for ( const [ scrWidNum, copNamStr ] of HER_WID_ARR ) { // What: Hero Width Loop. Why: The right copy depends on the screen's width. How: This declares one test per row.


	test( `the home page fetches only the ${ copNamStr } copy of its photo at ${ scrWidNum.toLocaleString( 'en-US' ) }px wide`, async ( { page : curPagObj, request : reqConObj } ) => { // What: Hero Photo Test. Why: A preload that names a different copy than the page shows would have a phone download two photos. How: This opens Home at the width and checks the photos it requests.


		const rawHtmStr = await ( await reqConObj.get( PRE_URL_STR ) ).text(); // What: Raw HTML String. Why: The photo has to be named in the raw page to load early. How: This fetches Home's built page.

		const phoFilArr : string[] = []; // What: Photo File Array. Why: Every copy the page fetches is checked. How: This collects each one's path.


		curPagObj.on( 'request', ( reqCurObj ) => { if ( reqCurObj.url().includes( '/lake-sunrise' ) ) phoFilArr.push( new URL( reqCurObj.url() ).pathname ); } ); // What: Photo Listener. Why: The page's requests show which copies it fetches. How: This records each request for the hero's photo.

		await curPagObj.setViewportSize( { height : 823, width : scrWidNum } ); // What: Viewport Size Call. Why: The copy is chosen by width. How: This sets the row's width before the page opens.

		await curPagObj.goto( PRE_URL_STR ); // What: Home Open Call. Why: The photo loads as a visitor's would. How: This opens Home.

		await expect.poll( () => curPagObj.locator( '#main section img' ).first().evaluate( ( herImaEle : HTMLImageElement ) => herImaEle.complete && herImaEle.naturalWidth > 0 ) ).toBe( true ); // What: Photo Loaded Assertion. Why: Every request for the photo has gone out once it has loaded. How: This waits until the hero's image is complete.

		expect( phoFilArr ).toHaveLength( 1 );                         // What: Single Photo Assertion. Why: A second copy, or the same one twice, wastes a phone's data. How: This checks exactly one request was made.
		expect( phoFilArr[ 0 ] ).toContain( `sunrise-${ copNamStr }-` ); // What: Right Copy Assertion. Why: Each width should get the copy cut for it. How: This checks the copy's name.
		expect( rawHtmStr ).toContain( phoFilArr[ 0 ] );               // What: Preloaded Photo Assertion. Why: The photo is the page's largest paint. How: This checks the raw page names it.


	} );


}

// #endregion Module Init


