


/**
 * geo.ts = Geography Helpers
 *
 * @summary
 * The straight-line distance between two points on the earth's surface, in
 * miles, for measuring how far a place is from a visitor's own position,
 * where no road distance has been worked out ahead of time.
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

const EAR_RAD_NUM = 3958.8; // What: Earth Radius Number. Why: A distance across the earth's curve scales with its size. How: This is the earth's mean radius in miles.

// #endregion Constants



// #region Helpers

// #region strMilFun

/**
 * strMilFun = Straight Miles Function
 *
 * @summary
 * Returns the distance in miles between two latitude and longitude pairs,
 * measured along the earth's surface by the haversine formula, which treats
 * the earth as a sphere. Over the few dozen miles around the lake, that's
 * within a fraction of a percent of the true distance.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param latOneNum - Latitude One Number: The first point's latitude, in
 *                    degrees.
 * @param lonOneNum - Longitude One Number: The first point's longitude, in
 *                    degrees.
 * @param latTwoNum - Latitude Two Number: The second point's latitude, in
 *                    degrees.
 * @param lonTwoNum - Longitude Two Number: The second point's longitude, in
 *                    degrees.
 *
 * @returns The distance in miles.
 * @see {@link strMilNum}
 *
 * @example
 * ```ts
 * strMilFun(37.94142, -93.31631, 37.94614, -93.40103) // => about 4.6
 * ```
 *
*/

function strMilFun ( latOneNum : number, lonOneNum : number, latTwoNum : number, lonTwoNum : number ) : number {


	const radDegFun = ( degValNum : number ) => degValNum * Math.PI / 180; // What: Radians Degrees Function. Why: The formula's trigonometry works in radians. How: This converts degrees to radians.


	const latDifNum = radDegFun( latTwoNum - latOneNum ); // What: Latitude Difference Number. Why: The formula reads how far apart the points are north to south. How: This converts the latitudes' difference to radians.
	const lonDifNum = radDegFun( lonTwoNum - lonOneNum ); // What: Longitude Difference Number. Why: The formula reads how far apart the points are east to west. How: This converts the longitudes' difference to radians.

	const havValNum = Math.sin( latDifNum / 2 ) ** 2 + Math.cos( radDegFun( latOneNum ) ) * Math.cos( radDegFun( latTwoNum ) ) * Math.sin( lonDifNum / 2 ) ** 2; // What: Haversine Value Number. Why: The formula measures the angle between the points through its haversine. How: This combines the two differences, the east to west one narrowed by how far from the equator the points sit.
	const strMilNum = 2 * EAR_RAD_NUM * Math.asin( Math.sqrt( havValNum ) );                                                                                // What: Straight Miles Number. Why: The angle between the points times the earth's radius is the distance between them. How: This turns the haversine back into the angle and scales it to miles.



	return strMilNum; // What: Straight Miles Return. Why: The caller shows or compares the distance. How: This hands it back.


}

// #endregion strMilFun

// #endregion Helpers



// #region Exports

export { strMilFun }; // What: Named Export. Why: The listing measures places from a visitor's own position. How: This exports strMilFun.

// #endregion Exports


