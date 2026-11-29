


// #region Imports

import tffFroUrl from '../assets/places/254-cafe-front.webp';       // What: Two-Five-Four Front URL. Why: 254 Cafe's hero shows a photo of its front. How: Vite resolves this to the photo's hashed address.
import tffFrsUrl from '../assets/places/254-cafe-front-small.webp'; // What: Two-Five-Four Front-Small URL. Why: A narrow screen gets a smaller copy of 254 Cafe's front photo. How: Vite resolves this to the smaller copy's hashed address.
import tffLogUrl from '../assets/places/254-cafe-logo.webp';        // What: Two-Five-Four Logo URL. Why: 254 Cafe's page shows its logo. How: Vite resolves this to the logo's hashed address.
import tffLosUrl from '../assets/places/254-cafe-logo-small.webp';  // What: Two-Five-Four Logo-Small URL. Why: 254 Cafe's card shows its logo far smaller than its page does. How: Vite resolves this to the smaller copy's hashed address.

// #endregion Imports



/**
 * place-images.ts = Place Images
 *
 * @summary
 * The photos and logos the guide holds for the places with pages of their
 * own, looked up by a place's slug, so a place's page and its card read the
 * same pictures. The files themselves are rendered into src/assets/places by
 * the photo script.
 *
 * Sections:
 *  - Types
 *  - Constants
 *  - Helpers
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Types

type PlaImaTyp = { froUrlStr : string, frsUrlStr : string, logUrlStr : string, losUrlStr : string }; // What: Place Images Type. Why: A place's page shows a photo of its front, in two sizes, and its logo, which its card shows smaller. How: This types the four images' addresses.

// #endregion Types



// #region Constants

const PLA_IMA_OBJ : Record< string, PlaImaTyp > = { '254-cafe' : { froUrlStr : tffFroUrl, frsUrlStr : tffFrsUrl, logUrlStr : tffLogUrl, losUrlStr : tffLosUrl } }; // What: Place Images Object. Why: A place's page and card show its photo and logo where the guide has them. How: This maps a place's slug to its images.

// #endregion Constants



// #region Helpers

// #region imaLooFun

/**
 * imaLooFun = Images Lookup Function
 *
 * @summary
 * Finds the images the guide holds for a place. The check is by the table's
 * own keys, so a slug that happens to match a built-in property name finds
 * nothing.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param sluKeyStr - Slug Key String: The place's slug, as its listing record
 *                    and its page's address carry it.
 *
 * @returns The place's images, or undefined when the guide holds none.
 *
 * @example
 * ```ts
 * imaLooFun('254-cafe') // => { froUrlStr : '/assets/front.webp', ... }
 * ```
 *
*/

const imaLooFun = ( sluKeyStr : string ) : PlaImaTyp | undefined => Object.hasOwn( PLA_IMA_OBJ, sluKeyStr ) ? PLA_IMA_OBJ[ sluKeyStr ] : undefined; // What: Images Lookup Function. Why: Only some places have a photo and a logo. How: This reads the place's images when the table has its slug, and is undefined otherwise.

// #endregion imaLooFun

// #endregion Helpers



// #region Exports

export { imaLooFun }; // What: Named Export. Why: A place's page and its card both show its pictures. How: This exports the lookup.

// #endregion Exports


