


/**
 * hero-sizes.ts = Hero Sizes
 *
 * @summary
 * The sizes a place's hero photo tells the browser it's drawn at, so the
 * browser fetches the smallest copy that stays sharp. Above 960px wide the
 * photo fills the band's right three fifths, cropped to the band's height,
 * so it's drawn as wide as the band's height times the photo's own shape,
 * or three fifths of the screen where that's wider. At 960px and below it
 * spans the screen. The page's hero and the build's preload both read this,
 * so it imports nothing.
 *
 * Sections:
 *  - Constants
 *  - Helpers
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const HER_BAN_NUM = 600; // What: Hero Band Number. Why: The band's height sets how wide the photo is drawn above 960px wide, and its words set that height, so there's no token to read. How: This is the band's height in pixels, a little over the 579px measured across the places' pages in all three engines, so a slightly taller band still gets a sharp copy.

// #endregion Constants



// #region Helpers

// #region froSizFun

/**
 * froSizFun = Front Sizes Function
 *
 * @summary
 * Returns the sizes value for a place's hero photo: the full screen's width
 * at 960px wide and below, and above it the wider of three fifths of the
 * screen and the band's height times the photo's width over its height.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param froWidNum - Front Width Number: The photo's width in pixels.
 * @param froHeiNum - Front Height Number: The photo's height in pixels.
 *
 * @returns The sizes value.
 *
 * @example
 * ```ts
 * froSizFun(2048, 1024) // => '(max-width: 960px) 100vw, max(60vw, 1200px)'
 * ```
 *
*/

function froSizFun ( froWidNum : number, froHeiNum : number ) : string {


	return `(max-width: 960px) 100vw, max(60vw, ${ Math.round( HER_BAN_NUM * froWidNum / froHeiNum ) }px)`; // What: Sizes Return. Why: The browser picks a copy by the width it's told. How: This gives the full width on narrow screens, and otherwise the wider of the photo's box and its cropped width.


}

// #endregion froSizFun

// #endregion Helpers



// #region Exports

export { froSizFun }; // What: Named Export. Why: The hero and the build's preload have to ask for the same copy. How: This exports froSizFun.

// #endregion Exports


