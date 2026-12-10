


/**
 * links.ts = Link Helpers
 *
 * @summary
 * The helpers that build an address for a link from plain data: a tel: address
 * from a phone number, and a map search's address from the text to search.
 *
 * Sections:
 *  - Helpers
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Helpers

// #region mapHreFun

/**
 * mapHreFun = Map Hypertext-Reference Function
 *
 * @summary
 * Builds the address of a Google Maps search for some text, most often a
 * place's name and address, which opens the place on the map with
 * directions a tap away.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param queTexStr - Query Text String: The text to search for.
 *
 * @returns The map search's address.
 *
 * @example
 * ```ts
 * mapHreFun('254 Cafe, 20254 Highway 254, Wheatland, MO')
 * // => a Google Maps address
 * ```
 *
*/

function mapHreFun ( queTexStr : string ) : string {


	return `https://www.google.com/maps/search/?api=1&query=${ encodeURIComponent( queTexStr ) }`; // What: Map Address Return. Why: Directions should open in the visitor's own map app or tab. How: This puts the encoded search text in a Google Maps search address.


}

// #endregion mapHreFun



// #region telHreFun

/**
 * telHreFun = Telephone Hypertext-Reference Function
 *
 * @summary
 * Builds a tel: address from a United States phone number written with
 * dashes or other punctuation, so a tap on it calls the number.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param phoNumStr - Phone Number String: The ten-digit number as written.
 *
 * @returns The tel: address, with the country code.
 *
 * @example
 * ```ts
 * telHreFun('417-282-1520') // => 'tel:+14172821520'
 * ```
 *
*/

function telHreFun ( phoNumStr : string ) : string {


	return `tel:+1${ phoNumStr.replace( /\D/g, '' ) }`; // What: Telephone Address Return. Why: A tap on a number should call it. How: This strips everything but the digits and puts them after the country code.


}

// #endregion telHreFun

// #endregion Helpers



// #region Exports

export { mapHreFun, telHreFun }; // What: Named Exports. Why: The place card, the bar, and a place's page link to maps and phone numbers. How: This exports both helpers.

// #endregion Exports


