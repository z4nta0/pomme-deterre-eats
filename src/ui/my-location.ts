


// #region Imports

import { strMilFun   } from '../utils/geo.ts'; // What: Straight Miles Function. Why: Distances from the visitor's position run in a straight line. How: This measures the miles between two points.
import { useCallback } from 'react';           // What: Use Callback. Why: The ask function is read by the on-load check, which shouldn't rerun. How: This keeps one copy of it for the hook's life.
import { useEffect   } from 'react';           // What: Use Effect. Why: A visitor who has already granted location gets their distances on load. How: This runs the check once the page mounts.
import { useRef      } from 'react';           // What: Use Ref. Why: A late answer has to know whether it's still wanted. How: This holds the request count and the on-load choice across renders.
import { useState    } from 'react';           // What: Use State. Why: The position and how asking for it went change what the page shows. How: This holds both.


import type { PlaRecTyp } from '../core/places.ts'; // What: Place Record Type. Why: A distance is measured to one place. How: This types the place the miles function takes.

// #endregion Imports



/**
 * my-location.ts = My Location
 *
 * @summary
 * The visitor's own position, for the distances on the home page's picks and
 * the listing. The browser is asked for it when the visitor presses a card's
 * "How far from me?" or chooses "My location", or on load when the visitor has
 * already granted the site location, so a granted visitor sees their distances
 * without asking again, unless they turned it off earlier in the same session
 * by choosing a town or "Anywhere". The position stays in the page: it never
 * goes into the address or leaves the device. The hook says how asking went,
 * with the line the page shows for it, and measures a place's straight-line
 * miles from the position.
 *
 * Sections:
 *  - Types
 *  - Constants
 *  - Helpers
 *  - Hooks
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Types

type LocStaTyp = '' | 'asking' | 'denied' | 'found' | 'unavailable'; // What: Location Status Type. Why: Asking for the visitor's position takes a moment and can fail, and the page says which. How: This names each state of the request, nothing asked yet included.
type PosRecTyp = { latNum : number, lonNum : number };                // What: Position Record Type. Why: The distances are measured from the visitor's position. How: This holds its latitude and longitude.

// #endregion Types



// #region Constants

const LOC_MES_OBJ : Record< Exclude< LocStaTyp, '' >, ( towHinStr : string ) => string > = { // What: Location Message Object. Why: The visitor should hear how asking for their position went, and a refused visitor where to turn on this page. How: This pairs each state of the request with a function building the line the page shows, a failure's ending with the page's own hint.


	asking      : () => 'Finding your location…',                                                       // What: Asking Message. Why: The browser may take a moment, or ask the visitor first. How: This says the page is waiting.
	denied      : ( towHinStr ) => `Your browser didn’t share your location, so ${ towHinStr }.`,       // What: Denied Message. Why: A visitor who said no, or whose browser blocks it, needs another way. How: This points them to the towns, as the page words it.
	found       : () => 'Measuring in a straight line from your location, which stays on this device.', // What: Found Message. Why: A straight line runs shorter than the roads, and the visitor should know their position isn't sent anywhere. How: This says both.
	unavailable : ( towHinStr ) => `I couldn’t find your location, so ${ towHinStr }.`                  // What: Unavailable Message. Why: A position that can't be found leaves the towns. How: This points the visitor to them, as the page words it.


};

const LOC_OFF_STR = 'location-off'; // What: Location Off String. Why: A visitor who turned location off should keep it off on their next page in the session. How: This is the session storage key the choice is saved under.

// #endregion Constants



// #region Helpers

const posMilFun = ( posRecObj : PosRecTyp, plaRecObj : PlaRecTyp ) : number => Math.round( strMilFun( posRecObj.latNum, posRecObj.lonNum, plaRecObj.latNum, plaRecObj.lonNum ) * 10 ) / 10; // What: Position Miles Function. Why: A card shows how far its place is from the visitor, to a tenth of a mile like the road distances. How: This measures the straight-line miles from the position to the place and rounds them to a tenth.

const offGetFun = () : boolean => { try { return sessionStorage.getItem( LOC_OFF_STR ) === 'true'; } catch { return false; } }; // What: Off Get Function. Why: The on-load check skips a visitor who turned location off this session, and storage may be blocked. How: This reads the saved choice, counting blocked storage as not turned off.

// #region offSetFun

/**
 * offSetFun = Off Set Function
 *
 * @summary
 * Saves whether the visitor turned location off for the rest of the
 * session, or clears the choice once they ask for their position again.
 * Blocked or full storage leaves the choice unsaved, so the next page may
 * ask again on load, which only happens when location is already granted.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param offValBoo - Off Value Boolean: Whether location is now turned off.
 *
 * @returns This function does not return anything.
 *
 * @example
 * ```ts
 * offSetFun(true) // => void
 * ```
 *
*/

const offSetFun = ( offValBoo : boolean ) : void => { // What: Off Set Function. Why: The choice to turn location off lasts the session. How: This saves it or clears it.


	try { // What: Choice Write Attempt. Why: Storage may be blocked or full. How: This saves true when turned off, and removes the key otherwise.


		if ( offValBoo ) sessionStorage.setItem( LOC_OFF_STR, 'true' ); // What: Off Branch. Why: The next page in the session should leave location off. How: This saves the choice.

		else sessionStorage.removeItem( LOC_OFF_STR ); // What: On Branch. Why: Asking again turns location back on. How: This clears the saved choice.


	}

	catch { return; } // What: Choice Write Fallback. Why: An unsaved choice only means the next page may ask again where location is granted. How: This lets the failure pass.


};

// #endregion offSetFun

// #endregion Helpers



// #region Hooks

// #region useMyLocFun

/**
 * useMyLocFun = Use My Location Function
 *
 * @summary
 * Holds the visitor's position and how asking for it went. askLocFun asks the
 * browser, which may first ask the visitor; while it answers, the status is
 * asking, and once it does, the position is kept and the status is found, or
 * the position is cleared and the status says it was refused or couldn't be
 * had. forLocFun forgets the position and its status and drops any answer
 * still on its way, so a town chosen meanwhile stands, and saves that location
 * is off for the rest of the session, which askLocFun clears. An answer to a
 * request that's no longer the latest is dropped. When autAskBoo is true on
 * mount and the browser reports location already granted to the site, the hook
 * asks at once, which the browser answers without a prompt; a browser that
 * can't report it, a visitor who chose something else first, or one who turned
 * location off this session leaves it unasked. A refused or failed request's
 * line ends with towHinStr, where the page points the visitor to its towns.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param autAskBoo - Automatic Ask Boolean: Whether to ask on load when
 *                    location is already granted, read once when the page
 *                    mounts.
 * @param towHinStr - Town Hint String: The words after "so" in a failed
 *                    request's line, saying where the page's towns are.
 *
 * @returns The position, its status and line, and the ask and forget
 *          functions.
 *
 * @example
 * ```ts
 * useMyLocFun(true, 'choose a town instead') // => { askLocFun, ... }
 * ```
 *
*/

function useMyLocFun ( autAskBoo : boolean, towHinStr : string ) : { askLocFun : () => void, forLocFun : () => void, locMesStr : string, locStaStr : LocStaTyp, posRecObj : PosRecTyp | null } {


	const [ locStaStr, setLocStaStr ] = useState< LocStaTyp >( '' );          // What: Location Status String And Setter. Why: The page says how asking for the visitor's position went. How: This holds the request's state, nothing asked yet to start.
	const [ posRecObj, setPosRecObj ] = useState< PosRecTyp | null >( null ); // What: Position Record Object And Setter. Why: The distances measure from the visitor's own position, which never goes into the address. How: This holds the latitude and longitude the browser shared, or null.

	const autAskRef = useRef( autAskBoo ); // What: Automatic Ask Reference. Why: The on-load check follows the page as it opened, not a choice made later. How: This keeps the first value the hook was given.
	const reqNumRef = useRef( 0 );         // What: Request Number Reference. Why: A choice made while the browser is still finding the position should win over its late answer. How: This counts the requests, so an answer can tell whether it's still the latest.



	const askLocFun = useCallback( () => { // What: Ask Location Function. Why: The distances need the visitor's position. How: This requests it and records how the request went, kept as one copy for the hook's life.


		offSetFun( false ); // What: Location On Call. Why: Asking turns location back on for the session. How: This clears the saved off choice.



		if ( !( 'geolocation' in navigator ) ) { setLocStaStr( 'unavailable' ); return; } // What: Support Guard. Why: A browser without location support can't answer. How: This says so and stops.



		const reqNumNum = reqNumRef.current + 1; // What: Request Number Number. Why: The answer has to know whether it's still the latest request. How: This numbers the request one past the last.


		reqNumRef.current = reqNumNum; // What: Request Number Assignment. Why: Any earlier request's answer should now be dropped. How: This records this request as the latest.


		setLocStaStr( 'asking' ); // What: Asking Status Call. Why: The browser may take a moment, or ask first. How: This shows the waiting line.

		navigator.geolocation.getCurrentPosition( // What: Position Request Call. Why: The position comes from the browser alone. How: This asks for it once, taking a reading up to 5 minutes old and giving up after 15 seconds.


			( posGeoObj ) => { // What: Found Callback. Why: The cards can now measure from the visitor. How: This keeps the position and marks it found, unless a later choice replaced the request.


				if ( reqNumNum !== reqNumRef.current ) return; // What: Stale Answer Guard. Why: A choice made meanwhile should stand. How: This drops the answer when the request isn't the latest.



				setPosRecObj( { latNum : posGeoObj.coords.latitude, lonNum : posGeoObj.coords.longitude } ); // What: Position Set Call. Why: The distances are measured from here. How: This keeps the latitude and longitude.

				setLocStaStr( 'found' ); // What: Found Status Call. Why: The visitor should know the distances are now in a straight line from them. How: This shows the found line.


			},

			( errGeoObj ) => { // What: Error Callback. Why: A refused or failed request leaves the cards with no position to measure from. How: This clears the position and says why, unless a later choice replaced the request.


				if ( reqNumNum !== reqNumRef.current ) return; // What: Stale Answer Guard. Why: A choice made meanwhile should stand. How: This drops the answer when the request isn't the latest.



				setPosRecObj( null ); // What: Position Clear Call. Why: No position came back. How: This clears it.

				setLocStaStr( errGeoObj.code === errGeoObj.PERMISSION_DENIED ? 'denied' : 'unavailable' ); // What: Failed Status Call. Why: A visitor who said no and one whose position couldn't be found need different lines. How: This marks it denied for a refusal and unavailable otherwise.


			},

			{ maximumAge : 300000, timeout : 15000 } // What: Position Options Object. Why: A recent reading is close enough, and the page shouldn't wait forever. How: This accepts a reading up to 300,000ms old and stops after 15,000ms.


		);


	}, [] ); // What: Callback Dependency Array. Why: The function reads only refs and state setters, which never change. How: The empty list keeps one copy for the hook's life.



	const forLocFun = () => { // What: Forget Location Function. Why: A town or "Anywhere" replaces the visitor's position. How: This makes any answer still on its way stale, saves the choice for the session, then clears the position and its status.


		reqNumRef.current += 1; // What: Request Cancel Assignment. Why: A position still on its way shouldn't override the new choice. How: This makes any pending answer stale.


		offSetFun( true ); // What: Location Off Call. Why: The visitor's choice should hold on their next page in the session. How: This saves that location is off.


		setPosRecObj( null ); // What: Position Clear Call. Why: The position is no longer the starting point. How: This forgets it.

		setLocStaStr( '' ); // What: Status Clear Call. Why: There's nothing left to say about the request. How: This clears its state.


	};



	useEffect( () => { // What: Granted Location Effect. Why: A visitor who has already granted the site location shouldn't have to ask for their distances again. How: When the page opened wanting it, this asks the browser whether location is granted, and asks for the position if so and nothing was chosen meanwhile.


		if ( !autAskRef.current || offGetFun() || !( 'permissions' in navigator ) ) return; // What: Check Guard. Why: The page may have opened with a starting point of its own, the visitor may have turned location off this session, and a browser may not report its permissions. How: This stops in any of those cases.



		const reqStaNum = reqNumRef.current; // What: Request Start Number. Why: A choice made while the browser answers should stand. How: This notes the request count before the check.


		navigator.permissions.query( { name : 'geolocation' } ).then( ( perStaObj ) => { if ( perStaObj.state === 'granted' && reqNumRef.current === reqStaNum ) askLocFun(); } ).catch( () => undefined ); // What: Permission Query Call. Why: Asking only when location is already granted means the browser never prompts without the visitor's press. How: This reads the site's location permission and asks for the position when it's granted and nothing was chosen since, ignoring a browser that can't answer.


	}, [ askLocFun ] ); // What: Effect Dependency Array. Why: The check runs once, when the page mounts. How: askLocFun keeps one copy for the hook's life, so the effect never reruns.



	return { // What: Hook Return Object. Why: A page shows the distances, the line, and the controls that ask and forget. How: This hands back the position, its status and line, and both functions.


		askLocFun,
		forLocFun,
		locStaStr,
		posRecObj,

		locMesStr : locStaStr === '' ? '' : LOC_MES_OBJ[ locStaStr ]( towHinStr ) // What: Location Message String. Why: The page shows how asking went. How: This builds the status's line with the page's hint, or is nothing before asking.


	};


}

// #endregion useMyLocFun

// #endregion Hooks



// #region Exports

export { posMilFun, useMyLocFun }; // What: Named Exports. Why: A page asks for the visitor's position and measures its places from it. How: This exports the miles function and the hook.

// #endregion Exports


