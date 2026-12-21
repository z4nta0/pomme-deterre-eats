


// #region Imports

import { LIS_PLA_ARR   } from '../src/core/places.ts'; // What: Listed Place Array. Why: Only a listed place's town is a starting point. How: The missing town check reads its towns.
import { PLA_REC_ARR   } from '../src/core/places.ts'; // What: Place Record Array. Why: Every place, an unlisted one included, gets a distance from every town. How: This reads the listings table, with each place's map position.
import { writeFileSync } from 'node:fs';               // What: Write File Sync. Why: The table is a file the site reads. How: This writes it into src/core.

// #endregion Imports



/**
 * place-drives.mts = Place Driving Distances Script
 *
 * @summary
 * Writes src/core/drives.json, the driving distance in miles from each of
 * the guide's towns to each place in the table, which the listing shows when a
 * visitor starts from a town. The lake leaves a straight line misleading, so
 * the distances follow the roads, worked out once here rather than on every
 * visit. The script sends the towns' and places' map positions, never anyone
 * else's, to the public OSRM routing server in one request, under a generic
 * client name, and rounds each distance to a tenth of a mile. Run it with
 * npm run drives whenever a place is added or its position changes.
 *
 * Sections:
 *  - Constants
 *  - Module State
 *  - Module Init
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const MET_MIL_NUM = 1609.344;                                                             // What: Meters Mile Number. Why: The routing server measures in meters, and the guide speaks in miles. How: This is the meters in one mile.
const OSR_URL_STR = 'https://router.project-osrm.org/table/v1/driving/';                  // What: OSRM URL String. Why: The public routing server answers a whole table of distances in one request. How: This is its table address, to which the positions are added.
const OUT_URL_OBJ = new URL( '../src/core/drives.json', import.meta.url );                // What: Output URL Object. Why: The site imports the table from the core folder. How: This resolves the file's path from the script's own address.
const USE_AGE_STR = 'lake-guide-distances/1.0';                                           // What: User Agent String. Why: The server asks automated clients to name themselves. How: This is a generic name that says what the requests are for.

const TOW_POS_OBJ : Record< string, [ number, number ] > = { // What: Town Position Object. Why: Each town's distances start from its center. How: This pairs each town the listings name with its latitude and longitude, from OpenStreetMap's town centers.


	Flemington : [ 37.80476, -93.50131 ], // What: Flemington Position. Why: Flemington is a starting point. How: This is its center.
	Hermitage  : [ 37.94142, -93.31631 ], // What: Hermitage Position. Why: Hermitage is a starting point. How: This is its center.
	Pittsburg  : [ 37.83811, -93.29763 ], // What: Pittsburg Position. Why: Pittsburg is a starting point. How: This is its center.
	Preston    : [ 37.94132, -93.20855 ], // What: Preston Position. Why: Preston is a starting point. How: This is its center.
	Urbana     : [ 37.84226, -93.16686 ], // What: Urbana Position. Why: Urbana is a starting point. How: This is its center.
	Wheatland  : [ 37.94614, -93.40103 ]  // What: Wheatland Position. Why: Wheatland is a starting point. How: This is its center.


};

// #endregion Constants



// #region Module State

const TOW_NAM_ARR = Object.keys( TOW_POS_OBJ ).sort(); // What: Town Name Array. Why: The table's rows and the request's sources follow one order. How: This lists the towns alphabetically.


const MIS_TOW_ARR = [ ...new Set( LIS_PLA_ARR.map( ( plaRecObj ) => plaRecObj.towStr ) ) ].filter( ( towNamStr ) => !( towNamStr in TOW_POS_OBJ ) ); // What: Missing Town Array. Why: A town the listings name without a position couldn't be a starting point. How: This lists any listed town the positions leave out.


if ( MIS_TOW_ARR.length > 0 ) throw new Error( `Add a position for ${ MIS_TOW_ARR.join( ', ' ) } to TOW_POS_OBJ.` ); // What: Missing Town Guard. Why: A new town needs its center before its distances can be worked out. How: This stops the script, naming the towns to add.



const POS_LIS_STR = [ ...TOW_NAM_ARR.map( ( towNamStr ) => TOW_POS_OBJ[ towNamStr ] ), ...PLA_REC_ARR.map( ( plaRecObj ) => [ plaRecObj.latNum, plaRecObj.lonNum ] ) ].map( ( [ latNum, lonNum ] ) => `${ lonNum },${ latNum }` ).join( ';' ); // What: Position List String. Why: The request names every point once, towns first. How: This joins each town's then each place's position as longitude and latitude, the order the server reads.
const SOU_LIS_STR = TOW_NAM_ARR.map( ( _towNamStr, towIndNum ) => towIndNum ).join( ';' );                                       // What: Sources List String. Why: Distances start from the towns. How: This lists the towns' places in the position list.
const DES_LIS_STR = PLA_REC_ARR.map( ( _plaRecObj, plaIndNum ) => plaIndNum + TOW_NAM_ARR.length ).join( ';' );                  // What: Destinations List String. Why: Distances end at the places. How: This lists the places' places in the position list, after the towns.

// #endregion Module State



// #region Module Init

const resJsoObj = await ( await fetch( `${ OSR_URL_STR }${ POS_LIS_STR }?sources=${ SOU_LIS_STR }&destinations=${ DES_LIS_STR }&annotations=distance`, { headers : { 'User-Agent' : USE_AGE_STR } } ) ).json() as { code : string, distances : ( number | null )[][] }; // What: Response JSON Object. Why: The server answers every town to every place at once. How: This sends the one request and reads its answer. // What: Type Assertion Note. Why: The server's answer arrives untyped. How: OSRM's table answer holds a code and a row of distances in meters per source, null where no route was found.


if ( resJsoObj.code !== 'Ok' ) throw new Error( `The routing server answered ${ resJsoObj.code }.` ); // What: Answer Guard. Why: A failed request shouldn't overwrite the table. How: This stops the script, naming the server's code.



const driTabObj = Object.fromEntries( TOW_NAM_ARR.map( ( towNamStr, towIndNum ) => [ towNamStr, Object.fromEntries( PLA_REC_ARR.map( ( plaRecObj, plaIndNum ) => [ plaRecObj.sluStr, resJsoObj.distances[ towIndNum ][ plaIndNum ] ] ).filter( ( [ , metValNum ] ) => metValNum !== null ).map( ( [ sluKeyStr, metValNum ] ) => [ sluKeyStr, Math.round( ( metValNum as number ) / MET_MIL_NUM * 10 ) / 10 ] ).sort( ( [ sluOneStr ], [ sluTwoStr ] ) => String( sluOneStr ).localeCompare( String( sluTwoStr ) ) ) ) ] ) ); // What: Drive Table Object. Why: The site looks up a distance by town and then by place. How: This builds one object per town, keyed by each place's slug, holding its miles to a tenth, leaving out a place with no route and sorting the keys as JSON's format here asks. // What: Type Assertion Note. Why: The filter before it drops every null distance, which TypeScript can't follow through the pairs. How: The cast reads the remaining distance as the number it is.


writeFileSync( OUT_URL_OBJ, `${ JSON.stringify( driTabObj, null, '\t' ) }\n` ); // What: Table Write Call. Why: The site imports the table. How: This writes it as tab-indented JSON with a closing newline, the project's JSON format.

console.log( `Wrote src/core/drives.json: ${ ( TOW_NAM_ARR.length * PLA_REC_ARR.length ).toLocaleString( 'en-US' ) } distances asked for, ${ Object.values( driTabObj ).reduce( ( couSumNum, plaDisObj ) => couSumNum + Object.keys( plaDisObj ).length, 0 ).toLocaleString( 'en-US' ) } found.` ); // What: Result Log Call. Why: A missing route should be noticed. How: This prints how many distances were asked for and how many came back.

// #endregion Module Init


