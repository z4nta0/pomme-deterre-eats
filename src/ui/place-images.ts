


// #region Imports

import hcsFroUrl from '../assets/places/hermitage-coffee-shop-front.webp';       // What: Hermitage-Coffee-Shop Front URL. Why: Hermitage Coffee Shop's hero shows a photo of its dining room. How: Vite resolves this to the photo's hashed address.
import hcsFrsUrl from '../assets/places/hermitage-coffee-shop-front-small.webp'; // What: Hermitage-Coffee-Shop Front-Small URL. Why: A narrow screen gets a smaller copy of Hermitage Coffee Shop's photo. How: Vite resolves this to the smaller copy's hashed address.
import hcsLogUrl from '../assets/places/hermitage-coffee-shop-logo.svg';         // What: Hermitage-Coffee-Shop Logo URL. Why: Hermitage Coffee Shop's page and card show the badge made for it. How: Vite resolves this to the drawing's hashed address.
import tffFroUrl from '../assets/places/254-cafe-front.webp';                    // What: Two-Five-Four Front URL. Why: 254 Cafe's hero shows a photo of the place. How: Vite resolves this to the photo's hashed address.
import tffFrsUrl from '../assets/places/254-cafe-front-small.webp';              // What: Two-Five-Four Front-Small URL. Why: A narrow screen gets a smaller copy of 254 Cafe's front photo. How: Vite resolves this to the smaller copy's hashed address.
import tffLogUrl from '../assets/places/254-cafe-logo.webp';                     // What: Two-Five-Four Logo URL. Why: 254 Cafe's page shows its logo. How: Vite resolves this to the logo's hashed address.
import tffLosUrl from '../assets/places/254-cafe-logo-small.webp';               // What: Two-Five-Four Logo-Small URL. Why: 254 Cafe's card shows its logo far smaller than its page does. How: Vite resolves this to the smaller copy's hashed address.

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

type PlaImaTyp = { // What: Place Images Type. Why: A place's page shows a photo in its hero and, where the place has one, its logo, which its card shows smaller. How: This types the images' addresses and the hero photo's size and focus.


	froHeiNum  : number, // What: Front Height Number. Why: The page shouldn't shift while the hero photo loads. How: This holds the photo's height in pixels.
	froPosStr? : string, // What: Front Position String. Why: What matters in a photo isn't always where the page's own crop holds it. How: This holds a CSS object position for the hero photo, used in place of the page's own.
	froUrlStr  : string, // What: Front URL String. Why: The hero shows the photo. How: This holds its address.
	froWidNum  : number, // What: Front Width Number. Why: The page shouldn't shift while the hero photo loads, and a browser choosing between copies needs each one's width. How: This holds the photo's width in pixels.
	frsUrlStr? : string, // What: Front-Small URL String. Why: A narrow screen shouldn't download a large photo. How: This holds the address of a copy 1,280px wide, where the photo is large enough to need one.
	logUrlStr? : string, // What: Logo URL String. Why: A place's page shows its logo where it has one. How: This holds the logo's address.
	losUrlStr? : string  // What: Logo-Small URL String. Why: A place's card shows its logo far smaller than its page does. How: This holds the smaller copy's address.


};

// #endregion Types



// #region Constants

const PLA_IMA_OBJ : Record< string, PlaImaTyp > = { // What: Place Images Object. Why: A place's page and card show its photo and logo where the guide has them. How: This maps a place's slug to its images.


	'254-cafe' : { // What: 254 Cafe Images. Why: 254 Cafe has a photo of the place and a logo. How: This holds the photo in two sizes and the logo in two.


		froHeiNum : 1193,
		froUrlStr : tffFroUrl,
		froWidNum : 2386,
		frsUrlStr : tffFrsUrl,
		logUrlStr : tffLogUrl,
		losUrlStr : tffLosUrl


	},

	'hermitage-coffee-shop' : { // What: Hermitage Coffee Shop Images. Why: Hermitage Coffee Shop has a photo of its dining room and a badge made for the guide in place of a logo. How: This holds the photo in two sizes, held to its middle, where the tables sit, and the badge as one drawing at every size.


		froHeiNum : 1142,
		froPosStr : 'center',
		froUrlStr : hcsFroUrl,
		froWidNum : 1632,
		frsUrlStr : hcsFrsUrl,
		logUrlStr : hcsLogUrl,
		losUrlStr : hcsLogUrl


	}


};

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


