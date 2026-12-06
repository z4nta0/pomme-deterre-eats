


// #region Imports

import type { PlaRecTyp } from '../../core/places.ts'; // What: Place Record Type. Why: The sort reads and returns place records. How: This types its list and its result.

// #endregion Imports



/**
 * sort.ts = Place Sort
 *
 * @summary
 * The listing's order: the ways the cards can be sorted, with the address
 * values that name them, and the function that puts a list of places in the
 * chosen order, ascending or reversed, nearest first when sorting by
 * distance.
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

type SorKeyTyp = 'distance' | 'name' | 'town'; // What: Sort Key Type. Why: The listing sorts by a fixed set of fields. How: This names each by its value in the address.

// #endregion Types



// #region Constants

const SOR_OPT_ARR : { keyStr : SorKeyTyp, labStr : string }[] = [ // What: Sort Option Array. Why: The sort menu offers each way of sorting, and the address names the one chosen. How: This pairs each sort's address value with the words its option shows, the default first.


	{ keyStr : 'name',     labStr : 'Name'     }, // What: Name Sort Row. Why: Sorting by name is the listing's default order. How: Its value is dropped from the address when chosen.
	{ keyStr : 'town',     labStr : 'Town'     }, // What: Town Sort Row. Why: A visitor may want each town's places together. How: Its value is kept in the address when chosen.
	{ keyStr : 'distance', labStr : 'Distance' }  // What: Distance Sort Row. Why: A visitor with a starting point may want the nearest places first. How: Its value is kept in the address when chosen, and the menu offers it only once a starting point is chosen.


];

// #endregion Constants



// #region Helpers

// #region sorKeyFun

/**
 * sorKeyFun = Sort Key Function
 *
 * @summary
 * Reads the address's sort value as a sort the listing knows, so a missing,
 * mistyped, or stale value falls back to the default order by name rather
 * than leaving the menu showing nothing.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param rawValStr - Raw Value String: The address's sort value, or null when
 *                    it has none.
 *
 * @returns The matching sort key, or name.
 *
 * @example
 * ```ts
 * sorKeyFun('town') // => 'town'
 * ```
 *
*/

function sorKeyFun ( rawValStr : string | null ) : SorKeyTyp {


	return SOR_OPT_ARR.find( ( sorOptObj ) => sorOptObj.keyStr === rawValStr )?.keyStr ?? 'name'; // What: Sort Key Return. Why: Only a sort the listing offers can be used. How: This finds the option whose value matches, or falls back to name.


}

// #endregion sorKeyFun



// #region sorPlaFun

/**
 * sorPlaFun = Sort Places Function
 *
 * @summary
 * Returns a new list of the places in the chosen order, leaving the list it
 * was given as it was. By name, places sort alphabetically, ignoring case
 * and accents, with numbers in their numeric order; by town, each town's
 * places sit together, the towns alphabetical and each town's places by
 * name; by distance, the nearest come first, places at one distance by name,
 * and a place with no distance last. Reversed, the whole order runs
 * backward.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param plaRecArr - Place Record Array: The places to sort, the listing's
 *                    matches.
 * @param sorKeyStr - Sort Key String: The field to sort by: name, town, or
 *                    distance.
 * @param revOrdBoo - Reverse Order Boolean: Whether the order runs backward.
 * @param disLooFun - Distance Lookup Function: Returns a place's distance,
 *                    or undefined; read only when sorting by distance, and
 *                    returning undefined for every place by default.
 *
 * @returns The places in the chosen order.
 * @see {@link sorPlaArr}
 *
 * @example
 * ```ts
 * sorPlaFun(matPlaArr, 'town', false) // => the places, town by town
 * ```
 *
*/

function sorPlaFun ( plaRecArr : PlaRecTyp[], sorKeyStr : SorKeyTyp, revOrdBoo : boolean, disLooFun : ( plaRecObj : PlaRecTyp ) => number | undefined = () => undefined ) : PlaRecTyp[] {


	const colObjFun = new Intl.Collator( 'en', { numeric : true, sensitivity : 'base' } ).compare; // What: Collator Compare Function. Why: "254 Cafe" should sort by its number, and case and accents shouldn't change the order. How: This builds an English comparison that reads numbers by value and ignores case and accents.
	const dirMulNum = revOrdBoo ? -1 : 1;                                                         // What: Direction Multiplier Number. Why: Reversing the order flips every comparison. How: This is -1 for a reversed order and 1 otherwise.


	const sorPlaArr = [ ...plaRecArr ].sort( ( plaOneObj, plaTwoObj ) => { // What: Sorted Place Array. Why: The cards show in the chosen order. How: This copies the list and sorts the copy, comparing two places at a time.


		const disComNum = sorKeyStr === 'distance' ? ( disLooFun( plaOneObj ) ?? Infinity ) - ( disLooFun( plaTwoObj ) ?? Infinity ) || 0 : 0; // What: Distance Compare Number. Why: Sorting by distance puts the nearest places first, and a place with no distance last. How: This subtracts the two distances when the sort is by distance, a missing one counting as endless, and turns the not-a-number of two missing ones into a tie.
		const towComNum = sorKeyStr === 'town' ? colObjFun( plaOneObj.towStr, plaTwoObj.towStr ) : 0;                                         // What: Town Compare Number. Why: Sorting by town groups each town's places first. How: This compares the two towns when the sort is by town, and calls them equal otherwise.
		const keyComNum = disComNum || towComNum;                                                                                               // What: Key Compare Number. Why: Only the chosen sort's comparison counts, and only one of the two is ever not zero. How: This takes whichever isn't a tie.



		return dirMulNum * ( keyComNum !== 0 ? keyComNum : colObjFun( plaOneObj.namStr, plaTwoObj.namStr ) ); // What: Comparison Return. Why: Places tied on the chosen sort, or a sort by name, fall back to their names. How: This returns the sort's comparison when it isn't a tie, and the names' otherwise, flipped for a reversed order.


	} );



	return sorPlaArr; // What: Sorted Places Return. Why: The listing shows the cards in this order. How: This hands back the sorted copy.


}

// #endregion sorPlaFun

// #endregion Helpers



// #region Exports

export { SOR_OPT_ARR, sorKeyFun, sorPlaFun }; // What: Named Exports. Why: The listing offers the sorts, reads the chosen one, and orders its cards. How: This exports the options, the reader, and the sort.

// #endregion Exports


