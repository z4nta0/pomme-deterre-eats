


// #region Imports

import driTabObj from './drives.json' with { type : 'json' }; // What: Drive Table Object. Why: The road distances from each town were worked out ahead of time. How: This reads the table npm run drives wrote.

// #endregion Imports



/**
 * distances.ts = Driving Distances
 *
 * @summary
 * The guide's road distances: how far each listed place is by car from each
 * town's center, read from the table npm run drives writes, so the listing
 * can measure from a town without asking a routing service on every visit.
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

const DRI_TAB_OBJ : Partial< Record< string, Partial< Record< string, number > > > > = driTabObj; // What: Drive Table Object. Why: The table is looked up by any town and slug, some of which it may not hold. How: This types the table so a missing town or place reads as undefined.

// #endregion Constants



// #region Helpers

// #region driMilFun

/**
 * driMilFun = Drive Miles Function
 *
 * @summary
 * Returns how many miles a place is by road from a town's center, rounded
 * to a tenth, or undefined where the table holds no route for the pair,
 * such as a place added since npm run drives last ran.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param towNamStr - Town Name String: The town to measure from, as the
 *                    listings name it.
 * @param sluKeyStr - Slug Key String: The place's slug.
 *
 * @returns The miles by road, or undefined.
 *
 * @example
 * ```ts
 * driMilFun('Hermitage', '254-cafe') // => 8.2
 * ```
 *
*/

function driMilFun ( towNamStr : string, sluKeyStr : string ) : number | undefined {


	return DRI_TAB_OBJ[ towNamStr ]?.[ sluKeyStr ]; // What: Miles Return. Why: A card shows how far its place is from the chosen town. How: This looks the miles up by the town and then the slug, either of which may be missing.


}

// #endregion driMilFun

// #endregion Helpers



// #region Exports

export { driMilFun }; // What: Named Export. Why: The listing measures places from a chosen town. How: This exports driMilFun.

// #endregion Exports


