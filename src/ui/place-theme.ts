


// #region Imports

import { PLA_REC_ARR } from '../core/places.ts';        // What: Place Record Array. Why: A place's page also reads its listing record. How: usePlaPagFun finds the record with the address's slug.
import { sliLooFun   } from '../core/place-details.ts'; // What: Slim Lookup Function. Why: A place's colors are found by its slug, and only a place with a page has them. How: usePlaPagFun looks the address's slug up with it.
import { useMatch    } from 'react-router';             // What: Use Match. Why: The bar and the app root sit outside the routes, so they can't read a route's parameters. How: This matches the address against a place page's path.


import type { PlaRecTyp } from '../core/places.ts'; // What: Place Record Type. Why: The hook hands back a place's listing record. How: This types it.

// #endregion Imports



/**
 * place-theme.ts = Place Theme
 *
 * @summary
 * What the shared parts of the site need to dress themselves for a place's
 * own page: a hook that says which place's page is showing, if any, and a
 * helper that turns a place's colors into the style that applies them.
 *
 * Sections:
 *  - Helpers
 *  - Hooks
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Helpers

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

// #region usePlaPagFun

/**
 * usePlaPagFun = Use Place Page Function
 *
 * @summary
 * Says which place's own page is showing. When the address is a place page's
 * and that place has a page, it returns the place's listing record and its
 * colors; otherwise both are undefined, including for a place page address
 * whose slug has no page, which shows the 404 page. The page's whole detail
 * loads apart from this, on the page itself.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param void - This function takes no parameters.
 *
 * @returns An object holding the place's listing record as plaRecObj and its
 *          colors as theObj, both undefined off a place's page.
 *
 * @example
 * ```ts
 * usePlaPagFun() // => { plaRecObj, theObj } on /places/254-cafe
 * ```
 *
*/

function usePlaPagFun () : { plaRecObj : PlaRecTyp | undefined, theObj : Record< string, string > | undefined } {


	const sluKeyStr = useMatch( '/places/:sluStr' )?.params.sluStr; // What: Slug Key String. Why: A place page's address ends in the place's slug. How: This reads the slug when the address matches a place page's path, or undefined.

	const plaSliObj = sliLooFun( sluKeyStr );                                                           // What: Place Slim Object. Why: Only a place with a detail has a page, and the page wears its colors. How: This looks the slug's cut-down detail up, or holds undefined.
	const plaRecObj = plaSliObj && PLA_REC_ARR.find( ( recCurObj ) => recCurObj.sluStr === sluKeyStr ); // What: Place Record Object. Why: The page also shows what the listing record holds. How: This finds the record with the slug, only when the place has a detail.



	return { plaRecObj, theObj : plaRecObj && plaSliObj?.theObj }; // What: Place Pair Return. Why: Callers need both parts or neither. How: This hands back the record and the colors, the colors undefined too if no record carries the slug.


}

// #endregion usePlaPagFun

// #endregion Hooks



// #region Exports

export { theStyFun, usePlaPagFun }; // What: Named Exports. Why: The shared parts of the site dress themselves for a place's page with these. How: This exports the helper and the hook.

// #endregion Exports


