


// #region Imports

import { detLooFun   } from '../core/place-details.ts'; // What: Detail Lookup Function. Why: A place's page content is found by its slug. How: usePlaDetFun looks the address's slug up with it.
import { PLA_REC_ARR } from '../core/places.ts';        // What: Place Record Array. Why: A place's page also reads its listing record. How: usePlaDetFun finds the record with the address's slug.
import { useMatch    } from 'react-router';             // What: Use Match. Why: The bar and the app root sit outside the routes, so they can't read a route's parameters. How: This matches the address against a place page's path.


import type { PlaDetTyp } from '../core/place-details.ts'; // What: Place Detail Type. Why: The hook hands back a place's detail. How: This types it.
import type { PlaRecTyp } from '../core/places.ts';        // What: Place Record Type. Why: The hook hands back a place's listing record. How: This types it.

// #endregion Imports



/**
 * place-theme.ts = Place Theme
 *
 * @summary
 * What the shared parts of the site need to dress themselves for a place's
 * own page: a hook that says which place's page is showing, if any, a helper
 * that turns a place's colors into the style that applies them, and a helper
 * that reads the guide's own colors back, for a part that should keep them
 * inside a place's colors.
 *
 * Sections:
 *  - Constants
 *  - Helpers
 *  - Hooks
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const GUI_TOK_ARR = [ '--acc-lea-col', '--acc-lig-col', '--acc-mai-col', '--acc-sec-col', '--acs-dar-col', '--acs-lig-col' ]; // What: Guide Token Array. Why: The guide's brand is drawn in a handful of color tokens a place's colors would otherwise replace. How: Each entry names one token the brand's mark or name reads.

// #endregion Constants



// #region Helpers

// #region guiStyFun

/**
 * guiStyFun = Guide Style Function
 *
 * @summary
 * Builds the style that gives an element the guide's own colors back while it
 * sits inside a place's colors. It reads each token in GUI_TOK_ARR from the
 * root element, where the stylesheet defines the guide's values, so they're
 * written in one place.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param void - This function takes no parameters.
 *
 * @returns The style object, one custom property per token.
 * @see {@link guiStyObj}
 *
 * @example
 * ```ts
 * guiStyFun() // => { '--acc-mai-col' : '#12355b', ... }
 * ```
 *
*/

function guiStyFun () : React.CSSProperties {


	const rooStyObj = getComputedStyle( document.documentElement ); // What: Root Style Object. Why: The guide's colors are defined on the root element. How: This reads its computed style.

	const guiStyObj = Object.fromEntries( GUI_TOK_ARR.map( ( tokNamStr ) => [ tokNamStr, rooStyObj.getPropertyValue( tokNamStr ).trim() ] ) ) as React.CSSProperties; // What: Guide Style Object. Why: The element needs each token set back to the guide's value. How: This pairs each token's name with the value the root gives it. // What: Type Assertion Note. Why: React's style type doesn't list custom properties. How: Every key here is a custom property's name, which React sets as written.



	return guiStyObj; // What: Guide Style Return. Why: The caller sets these on its element. How: This hands back the style object.


}

// #endregion guiStyFun



// #region theStyFun

/**
 * theStyFun = Theme Style Function
 *
 * @summary
 * Builds the style that applies a place's colors to an element and everything
 * inside it: the tokens the place's theme sets, plus the focus ring and
 * shadow colors, which the stylesheet derives from the main accent on the
 * root element and so wouldn't follow an accent set lower down.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param theTokObj - Theme Token Object: A place's theme, each color token it
 *                    overrides mapped to its value.
 *
 * @returns The style object, one custom property per token.
 * @see {@link theStyObj}
 *
 * @example
 * ```ts
 * theStyFun(plaDetObj.theObj) // => { '--acc-mai-col' : '#232326', ... }
 * ```
 *
*/

function theStyFun ( theTokObj : Record< string, string > ) : React.CSSProperties {


	const theStyObj = { // What: Theme Style Object. Why: The element needs the place's tokens and the two the stylesheet derives from the main accent. How: This spreads the theme and adds the derived tokens. // What: Type Assertion Note. Why: React's style type doesn't list custom properties. How: Every key here is a custom property's name, which React sets as written.


		...theTokObj, // What: Theme Token Spread. Why: Each token the place sets applies as written. How: This copies them in.

		'--foc-rin-col' : theTokObj[ '--acc-mai-col' ], // What: Focus Ring Color. Why: Focus rings draw in the main accent. How: This follows the place's main accent.
		'--sha-mai-col' : theTokObj[ '--acc-mai-col' ]  // What: Shadow Main Color. Why: Shadows are tinted with the main accent. How: This follows the place's main accent.


	} as React.CSSProperties;



	return theStyObj; // What: Theme Style Return. Why: The caller sets these on its element. How: This hands back the style object.


}

// #endregion theStyFun

// #endregion Helpers



// #region Hooks

// #region usePlaDetFun

/**
 * usePlaDetFun = Use Place Detail Function
 *
 * @summary
 * Says which place's own page is showing. When the address is a place page's
 * and that place has a page, it returns the place's detail and its listing
 * record; otherwise both are undefined, including for a place page address
 * whose slug has no page, which shows the 404 page.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param void - This function takes no parameters.
 *
 * @returns An object holding the place's detail as plaDetObj and its listing
 *          record as plaRecObj, both undefined off a place's page.
 *
 * @example
 * ```ts
 * usePlaDetFun() // => { plaDetObj, plaRecObj } on /places/254-cafe
 * ```
 *
*/

function usePlaDetFun () : { plaDetObj : PlaDetTyp | undefined, plaRecObj : PlaRecTyp | undefined } {


	const sluKeyStr = useMatch( '/places/:sluStr' )?.params.sluStr; // What: Slug Key String. Why: A place page's address ends in the place's slug. How: This reads the slug when the address matches a place page's path, or undefined.

	const plaDetObj = detLooFun( sluKeyStr );                                                                     // What: Place Detail Object. Why: Only a place with a detail has a page. How: This looks the slug's detail up, or holds undefined.
	const plaRecObj = plaDetObj && PLA_REC_ARR.find( ( recCurObj ) => recCurObj.sluStr === sluKeyStr );           // What: Place Record Object. Why: The page also shows what the listing record holds. How: This finds the record with the slug, only when the place has a detail.



	return { plaDetObj : plaRecObj && plaDetObj, plaRecObj }; // What: Place Pair Return. Why: Callers need both parts or neither. How: This hands back the detail and the record, the detail undefined too if no record carries the slug.


}

// #endregion usePlaDetFun

// #endregion Hooks



// #region Exports

export { guiStyFun, theStyFun, usePlaDetFun }; // What: Named Exports. Why: The app root, the bar, the footer, and a place's page dress themselves with these. How: This exports the two helpers and the hook.

// #endregion Exports


