


// #region Imports

import cssModObj from './places.module.css'; // What: CSS Module Object. Why: The listing is styled in its own module, whose class names Vite hashes. How: Each class an element carries is read from this object.


import { driMilFun       } from '../../core/distances.ts';      // What: Drive Miles Function. Why: A town's distances follow the roads. How: This looks up a place's miles from a town.
import { Link            } from 'react-router';                 // What: Link. Why: The note under the heading moves to the Contact page without a full page load. How: This renders it as a router link.
import { PagHeaCom       } from '../../ui/page-header.tsx';     // What: Page Header Component. Why: The listing opens with the shared header band. How: This renders the band with the page's eyebrow, heading, and lead.
import { PLA_REC_ARR     } from '../../core/places.ts';         // What: Place Record Array. Why: The listing shows the guide's places. How: This is the table it searches.
import { PlaCarCom       } from '../../ui/place-card.tsx';      // What: Place Card Component. Why: Each place shows as a card. How: This renders one card per match.
import { seaPlaFun       } from './search.ts';                  // What: Search Places Function. Why: The listing narrows to the visitor's choices. How: This returns the matching places.
import { SOR_OPT_ARR     } from './sort.ts';                    // What: Sort Option Array. Why: The sort menu offers each way of ordering the cards. How: This lists its options.
import { sorKeyFun       } from './sort.ts';                    // What: Sort Key Function. Why: The address's sort value has to be one the listing knows. How: This reads it, falling back to name.
import { sorPlaFun       } from './sort.ts';                    // What: Sort Places Function. Why: The cards show in the visitor's chosen order. How: This sorts the matches.
import { strMilFun       } from '../../utils/geo.ts';           // What: Straight Miles Function. Why: Distances from the visitor's own position have no road table. How: This measures them in a straight line.
import { TAG_NAM_ARR     } from '../../core/places.ts';         // What: Tag Name Array. Why: The kind filter offers every kind some place carries. How: This lists its options.
import { TOW_NAM_ARR     } from '../../core/places.ts';         // What: Town Name Array. Why: The town filter offers every town some place is in. How: This lists its options.
import { usePagDesFun    } from '../../ui/page-description.ts'; // What: Use Page Description Function. Why: The listing has its own search description. How: This swaps index.html's description tag while the page shows.
import { useRef          } from 'react';                        // What: Use Ref. Why: Clearing the filters moves focus back to the search box. How: This attaches a reference to the box.
import { useSearchParams } from 'react-router';                 // What: Use Search Params. Why: The visitor's choices live in the address, so a search can be shared, bookmarked, or opened from the home page. How: This reads and writes the query string.
import { useState        } from 'react';                        // What: Use State. Why: The visitor's position, and how asking for it went, stay in the page rather than the address. How: This holds them.


import type { PlaRecTyp } from '../../core/places.ts'; // What: Place Record Type. Why: The distance lookup takes one place. How: This types it.

// #endregion Imports



/**
 * places.tsx = Places Page
 *
 * @summary
 * The listing: every place to eat in the guide, as cards under a heading,
 * with a panel that narrows them by the visitor's words, a town, and a kind
 * of food. The choices live in the page's address (q, town, and kind), so the
 * home page's search opens it already searched, and a search can be shared.
 * A line under the panel counts the matches, and tells screen reader users
 * as it changes, beside a menu and a toggle that sort the cards, kept in the
 * address too (sort and dir). A starting point, a town (from) or the
 * visitor's own position, which stays out of the address, shows each card's
 * distance, by road from a town's center or in a straight line from the
 * visitor, and offers a distance limit (within) and a distance sort; a line
 * beside them says how the distances are measured. When nothing matches, a
 * note says so and offers to clear the choices. The cards sit two across
 * above 640px wide, an odd last card centered below the others, and one
 * across at 640px and below.
 *
 * Sections:
 *  - Types
 *  - Constants
 *  - Components
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Types

type LocStaTyp = '' | 'asking' | 'denied' | 'found' | 'unavailable'; // What: Location Status Type. Why: Asking for the visitor's position takes a moment and can fail, and the page says which. How: This names each state of the request, nothing asked yet included.

// #endregion Types



// #region Constants

const LOC_MES_OBJ : Record< Exclude< LocStaTyp, '' >, string > = { // What: Location Message Object. Why: The visitor should hear how asking for their position went. How: This pairs each state of the request with the line the page shows.


	asking      : 'Finding your location…',                                                       // What: Asking Message. Why: The browser may take a moment, or ask the visitor first. How: This says the page is waiting.
	denied      : 'Your browser didn’t share your location, so choose a town instead.',           // What: Denied Message. Why: A visitor who said no, or whose browser blocks it, needs another way. How: This points them to the towns.
	found       : 'Measuring in a straight line from your location, which stays on this device.', // What: Found Message. Why: A straight line runs shorter than the roads, and the visitor should know their position isn't sent anywhere. How: This says both.
	unavailable : 'I couldn’t find your location, so choose a town instead.'                      // What: Unavailable Message. Why: A position that can't be found leaves the towns. How: This points the visitor to them.


};

const PLA_DES_STR = 'Search every place to eat around Lake Pomme de Terre by name, town, or kind of food, from Hermitage diners to marina grills.'; // What: Places Description String. Why: The listing has its own search description. How: usePagDesFun shows it while the page is open.
const WIT_MIL_ARR = [ 5, 10, 15, 30 ];                                                                                                              // What: Within Miles Array. Why: The distance limit offers a few round reaches, doubling from 5, with 30 covering the farthest towns' places. How: This lists them in miles, each an option of the "Within" menu and a value of within in the address.

// #endregion Constants



// #region Components

// #region PlaPagCom

/**
 * PlaPagCom = Places Page Component
 *
 * @summary
 * Renders the listing. Each change to the search box or a filter replaces
 * the address's query rather than adding a history entry, so the back button
 * leaves the page rather than stepping through every letter typed, and drops
 * a choice that's been emptied, or a sort set back to its default. The cards
 * are the matches seaPlaFun returns, in the order sorPlaFun puts them. The
 * clear button empties the search, both filters, and the distance limit,
 * keeping the order and the starting point, and puts focus back in the
 * search box, so focus never falls to the page when the button disables
 * itself. Choosing "My location" asks the browser for the visitor's
 * position only then; it stays in the page, and choosing a town while the
 * browser is still answering drops the answer when it comes.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props - This component does not use any props.
 *
 * @returns The page's wrapper div.
 *
 * @example
 * ```tsx
 * PlaPagCom() // => <PlaPagCom />
 * ```
 *
*/

function PlaPagCom () : React.JSX.Element {


	usePagDesFun( PLA_DES_STR ); // What: Page Description Call. Why: The listing has its own search description. How: This shows it while the page is open.



	const [ locStaStr, setLocStaStr ] = useState< LocStaTyp >( '' );                                     // What: Location Status String And Setter. Why: The page says how asking for the visitor's position went. How: This holds the request's state, nothing asked yet to start.
	const [ posRecObj, setPosRecObj ] = useState< { latNum : number, lonNum : number } | null >( null ); // What: Position Record Object And Setter. Why: "My location" measures from the visitor's own position, which never goes into the address. How: This holds the latitude and longitude the browser shared, or null.
	const [ seaParObj, setSeaParObj ] = useSearchParams();                                               // What: Search Parameters Object And Setter. Why: The visitor's choices live in the address. How: This reads the query string and replaces it.

	const reqNumRef = useRef( 0 );                        // What: Request Number Reference. Why: A town chosen while the browser is still finding the position should win over its late answer. How: This counts the position requests, so an answer can tell whether it's still the latest.
	const seaInpRef = useRef< HTMLInputElement >( null ); // What: Search Input Reference. Why: Clearing the filters puts focus back in the search box. How: This attaches to the box.

	const froRawStr = seaParObj.get( 'from' ) ?? '';        // What: From Raw String. Why: The chosen town is kept in the address. How: This reads from, or nothing.
	const queTexStr = seaParObj.get( 'q' ) ?? '';           // What: Query Text String. Why: The search box shows and searches the visitor's words. How: This reads q from the address, or nothing.
	const revOrdBoo = seaParObj.get( 'dir' ) === 'desc';    // What: Reverse Order Boolean. Why: The toggle shows and keeps whether the order runs backward. How: This reads dir from the address, true only for desc.
	const sorRawStr = sorKeyFun( seaParObj.get( 'sort' ) ); // What: Sort Raw String. Why: The sort menu keeps its choice in the address. How: This reads sort as a sort the listing knows, or name.
	const tagNamStr = seaParObj.get( 'kind' ) ?? '';        // What: Tag Name String. Why: The kind filter shows and keeps its choice. How: This reads kind from the address, or nothing.
	const towNamStr = seaParObj.get( 'town' ) ?? '';        // What: Town Name String. Why: The town filter shows and keeps its choice. How: This reads town from the address, or nothing.

	const froTowStr = TOW_NAM_ARR.includes( froRawStr ) ? froRawStr : '';                                                             // What: From Town String. Why: Only a listed town can be a starting point, so a stale or mistyped one is ignored. How: This keeps the address's town when the listings name it, or nothing.
	const staPoiBoo = froTowStr !== '' || posRecObj !== null;                                                                         // What: Starting Point Boolean. Why: The distances, their limit, and their sort only mean something with a starting point. How: This is true once a town is chosen or the visitor's position is known.
	const witMilNum = staPoiBoo ? WIT_MIL_ARR.find( ( witOptNum ) => String( witOptNum ) === seaParObj.get( 'within' ) ) : undefined; // What: Within Miles Number. Why: The distance limit narrows the cards only when there's a starting point to measure from. How: This reads within from the address as one of the offered reaches, or is undefined.
	const sorKeyStr = sorRawStr === 'distance' && !staPoiBoo ? 'name' : sorRawStr;                                                   // What: Sort Key String. Why: A distance sort has nothing to sort by without a starting point. How: This falls back to name in that case, and keeps the address's sort otherwise.
	const anyChoBoo = [ queTexStr, tagNamStr, towNamStr ].some( ( choValStr ) => choValStr !== '' ) || witMilNum !== undefined;       // What: Any Choice Boolean. Why: The clear button only means something once a choice that narrows the cards is made. How: This checks the search and the filters for a value, and the distance limit for one.

	const disMesStr = locStaStr !== '' // What: Distance Message String. Why: The visitor should know how the distances are measured, or why there are none. How: This picks the position request's line, then the chosen town's, then nothing.
		? LOC_MES_OBJ[ locStaStr ]                           // What: Location Branch. Why: A request for the visitor's position says how it went. How: This reads its line.
		: froTowStr === ''                                   // What: No Town Branch. Why: With no starting point there's nothing to explain. How: This checks for a chosen town.
		? ''                                                 // What: Empty Branch. Why: The status line stays empty until it has something to say. How: This is an empty string.
		: `Measuring by road from ${ froTowStr }’s center.`; // What: Town Branch. Why: A town's distances follow the roads from its center. How: This names the town.



	// #region disLooFun

	/**
	 * disLooFun = Distance Lookup Function
	 *
	 * @summary
	 * Returns how far a place is from the listing's starting point, in miles
	 * to a tenth: in a straight line from the visitor's position when it's
	 * known, by road from the chosen town otherwise, and undefined with no
	 * starting point or no route. The limit, the sort, and the cards all
	 * read it, so they always agree.
	 *
	 * @author z4nta0 <https://github.com/z4nta0>
	 *
	 * @param plaRecObj - Place Record Object: The place to measure to.
	 *
	 * @returns The miles, or undefined.
	 *
	 * @example
	 * ```ts
	 * disLooFun(plaRecObj) // => 4.9
	 * ```
	 *
	*/

	const disLooFun = ( plaRecObj : PlaRecTyp ) : number | undefined => { // What: Distance Lookup Function. Why: Each card's distance comes from whichever starting point is chosen. How: This measures from the position when there is one, and looks the road miles up otherwise.


		if ( posRecObj !== null ) return Math.round( strMilFun( posRecObj.latNum, posRecObj.lonNum, plaRecObj.latNum, plaRecObj.lonNum ) * 10 ) / 10; // What: Position Guard. Why: A straight line from the visitor is shown and compared at a tenth of a mile, the same as the road miles. How: This measures it and rounds it to a tenth.



		return froTowStr === '' ? undefined : driMilFun( froTowStr, plaRecObj.sluStr ); // What: Town Miles Return. Why: A town's distances come from the road table. How: This looks the place up from the chosen town, or returns undefined with none.


	};

	// #endregion disLooFun



	const seaPlaArr = seaPlaFun( PLA_REC_ARR, queTexStr, towNamStr, tagNamStr );                                                                       // What: Searched Place Array. Why: The cards start from the places matching the search and the filters. How: This searches the table with the three choices.
	const witPlaArr = witMilNum === undefined ? seaPlaArr : seaPlaArr.filter( ( plaRecObj ) => ( disLooFun( plaRecObj ) ?? Infinity ) <= witMilNum ); // What: Within Place Array. Why: A distance limit keeps only the places close enough. How: This keeps every match with no limit, and otherwise those whose distance is within it, dropping any with no distance.
	const matPlaArr = sorPlaFun( witPlaArr, sorKeyStr, revOrdBoo, disLooFun );                                                                         // What: Matched Place Array. Why: The cards are the places matching every choice, in the chosen order. How: This sorts the places left, reading their distances for a distance sort.



	const setChoFun = ( keyNamStr : string, valTexStr : string ) => { // What: Set Choice Function. Why: Each control writes its own choice into the address. How: This sets the named key to the value, or drops it when the value is empty, replacing the current history entry.


		const nexParObj = new URLSearchParams( window.location.search ); // What: Next Parameters Object. Why: The other choices have to stay as they are, even one made a moment ago, before the page drew again. How: This copies the query the address holds now, rather than the one this render read, which a quick second change would write back over the first.


		if ( valTexStr === '' ) nexParObj.delete( keyNamStr ); // What: Empty Choice Branch. Why: An emptied choice shouldn't linger in the address. How: This drops the key.

		else nexParObj.set( keyNamStr, valTexStr ); // What: Set Choice Branch. Why: A made choice belongs in the address. How: This sets the key to the value.



		setSeaParObj( nexParObj, { replace : true, state : { keeBoo : true } } ); // What: Query Replace Call. Why: A choice shouldn't add a history entry for every letter typed, or move the page. How: This writes the new query in place of the current one, flagged with keeBoo so the scroll hook leaves the visitor where they are.


	};



	const cleChoFun = () => { // What: Clear Choices Function. Why: A visitor with no matches, or a narrow list, should get back to every place in one press. How: This drops the search, both filters, and the distance limit from the query, keeping the order and the starting point, and moves focus to the search box.


		const nexParObj = new URLSearchParams( window.location.search ); // What: Next Parameters Object. Why: The order and the starting point aren't choices that narrow the cards. How: This copies the query the address holds now.


		for ( const keyNamStr of [ 'kind', 'q', 'town', 'within' ] ) nexParObj.delete( keyNamStr ); // What: Choice Drop Loop. Why: The search, both filters, and the distance limit go at once. How: This deletes each of their keys.



		setSeaParObj( nexParObj, { replace : true, state : { keeBoo : true } } ); // What: Query Clear Call. Why: The address should keep only the order and the starting point, and the page shouldn't move. How: This writes the trimmed query in place of the current one, flagged with keeBoo so the scroll hook leaves the visitor where they are.

		seaInpRef.current?.focus(); // What: Search Focus Call. Why: The clear button disables itself, and focus mustn't fall to the page. How: This moves focus into the search box, ready for a new search.


	};



	// #region askLocFun

	/**
	 * askLocFun = Ask Location Function
	 *
	 * @summary
	 * Asks the browser for the visitor's position, which the browser may
	 * first ask the visitor about. While it answers, the status says so; once
	 * it does, the position is kept in the page and the cards measure from
	 * it, or the status says it couldn't be had and the position is cleared.
	 * An answer to a request that's no longer the latest is dropped. A
	 * browser with no location support is told unavailable at once.
	 *
	 * @author z4nta0 <https://github.com/z4nta0>
	 *
	 * @param void - This function takes no parameters.
	 *
	 * @returns This function does not return anything.
	 *
	 * @example
	 * ```ts
	 * askLocFun() // => undefined
	 * ```
	 *
	*/

	const askLocFun = () => { // What: Ask Location Function. Why: "My location" needs the visitor's position. How: This requests it and records how the request went.


		if ( !( 'geolocation' in navigator ) ) { setLocStaStr( 'unavailable' ); return; } // What: Support Guard. Why: A browser without location support can't answer. How: This says so and stops.



		const reqNumNum = reqNumRef.current + 1; // What: Request Number Number. Why: The answer has to know whether it's still the latest request. How: This numbers the request one past the last.


		reqNumRef.current = reqNumNum; // What: Request Number Assignment. Why: Any earlier request's answer should now be dropped. How: This records this request as the latest.


		setLocStaStr( 'asking' ); // What: Asking Status Call. Why: The browser may take a moment, or ask first. How: This shows the waiting line.

		navigator.geolocation.getCurrentPosition( // What: Position Request Call. Why: The position comes from the browser alone. How: This asks for it once, taking a reading up to 5 minutes old and giving up after 15 seconds.


			( posGeoObj ) => { // What: Found Callback. Why: The cards can now measure from the visitor. How: This keeps the position and marks it found, unless a later choice replaced the request.


				if ( reqNumNum !== reqNumRef.current ) return; // What: Stale Answer Guard. Why: A town chosen meanwhile should stand. How: This drops the answer when the request isn't the latest.



				setPosRecObj( { latNum : posGeoObj.coords.latitude, lonNum : posGeoObj.coords.longitude } ); // What: Position Set Call. Why: The distances are measured from here. How: This keeps the latitude and longitude.

				setLocStaStr( 'found' ); // What: Found Status Call. Why: The visitor should know the distances are now in a straight line from them. How: This shows the found line.


			},

			( errGeoObj ) => { // What: Error Callback. Why: A refused or failed request leaves the cards with no position to measure from. How: This clears the position and says why, unless a later choice replaced the request.


				if ( reqNumNum !== reqNumRef.current ) return; // What: Stale Answer Guard. Why: A town chosen meanwhile should stand. How: This drops the answer when the request isn't the latest.



				setPosRecObj( null ); // What: Position Clear Call. Why: No position came back. How: This clears it.

				setLocStaStr( errGeoObj.code === errGeoObj.PERMISSION_DENIED ? 'denied' : 'unavailable' ); // What: Failed Status Call. Why: A visitor who said no and one whose position couldn't be found need different lines. How: This marks it denied for a refusal and unavailable otherwise.


			},

			{ maximumAge : 300000, timeout : 15000 } // What: Position Options Object. Why: A recent reading is close enough, and the page shouldn't wait forever. How: This accepts a reading up to 300,000ms old and stops after 15,000ms.


		);


	};

	// #endregion askLocFun



	const chaFroFun = ( valTexStr : string ) => { // What: Change From Function. Why: The "From" menu either names a town or asks for the visitor's position. How: For "My location" this drops any town and asks; for a town or "Anywhere" it forgets any position, cancels a pending request, and writes the choice back as from.


		if ( valTexStr === 'here' ) { // What: My Location Branch. Why: The visitor's position replaces any town. How: This drops the town and asks for the position.


			setChoFun( 'from', '' ); // What: Town Drop Call. Why: Two starting points at once would conflict. How: This drops from from the address.

			askLocFun(); // What: Location Ask Call. Why: The position is asked for only now, when the visitor chose it. How: This requests it.


		}

		else { // What: Town Branch. Why: A town or "Anywhere" replaces any position. How: This cancels any pending request, clears the position and its status, and writes the choice back.


			reqNumRef.current += 1; // What: Request Cancel Assignment. Why: A position still on its way shouldn't override the town. How: This makes any pending answer stale.


			setPosRecObj( null ); // What: Position Clear Call. Why: The town is the starting point now. How: This forgets the position.

			setLocStaStr( '' ); // What: Status Clear Call. Why: The town's own line takes over. How: This clears the request's state.

			setChoFun( 'from', valTexStr ); // What: From Set Call. Why: The town belongs in the address, so the listing can be shared from it. How: This writes it as from, or drops from for "Anywhere".


		}


	};



	return (


		<div className={ cssModObj.plaPagDiv }>{ /* What: Places Page Div Element. Why: The page arrives gently, its band and its column together. How: This fades the page in as a whole. */ }


			<title>Places to Eat Around Lake Pomme de Terre</title>{ /* What: Page Title Element. Why: The listing's tab and search result need their own title. How: React places this ahead of index.html's title while the page shows. */ }

			<link
				href='https://pommedeterreeats.com/places'
				rel='canonical'
			/>{ /* What: Page Canonical Link Element. Why: Search engines should index the listing at one address, whatever its query. How: React places this in the head while the page shows. */ }



			<PagHeaCom
				eyeTexStr='The listing'
				leaTexStr='Diners, marina grills, pizza, barbecue, and sweets, from Hermitage to Pittsburg to Wheatland and the towns around them. Search by name or food, or narrow the list by town or kind.'
				titTexStr='Every place to eat around the lake'
			>{ /* What: Page Header Component. Why: The page opens by naming itself and inviting additions. How: This renders the shared band with the page's eyebrow, heading, and lead, and the note below as its children. */ }


				Know a place I missed? <Link to='/contact?reason=add'>Tell me about it</Link>.


			</PagHeaCom>



			<div className={ cssModObj.plaColDiv }>{ /* What: Places Column Div Element. Why: The panel, the count, and the cards sit in the page's centered column, below the band. How: This stacks them in the capped column. */ }


				<form
					className={ cssModObj.filPanFor }

					role='search'

					onSubmit={ ( subEveObj ) => subEveObj.preventDefault() } // What: Submit Prevent Handler. Why: The list narrows as the visitor types, so pressing Enter in the box shouldn't reload the page. How: This cancels the browser's own submit.
				>{ /* What: Filter Panel Form Element. Why: The search and the filters read as one panel. How: This sets the search box and the two filters in a row above 960px wide, the box on its own row from 960px down to 641px, and every control stacked at 640px and below, with the distance row below them, marked as a search landmark. */ }


					<div className={ cssModObj.filFieDiv }>{ /* What: Filter Field Div Element. Why: Each control's label sits above it. How: This stacks the search box's label above the box. */ }


						<label
							className={ cssModObj.filLabLab }

							htmlFor='plaSeaInp'
						>Search</label>{ /* What: Filter Label Label Element. Why: The box needs a visible name. How: This labels the search box. */ }

						<input
							id='plaSeaInp'
							ref={ seaInpRef }

							className={ cssModObj.filConInp }

							placeholder='Name, town, or food'
							type='search'
							value={ queTexStr }

							onChange={ ( chaEveObj ) => setChoFun( 'q', chaEveObj.target.value ) }
						/>{ /* What: Filter Control Input Element. Why: The visitor types what they're looking for. How: This shows the address's words and writes each change back as q. */ }


					</div>



					<div className={ cssModObj.filFieDiv }>{ /* What: Filter Field Div Element. Why: Each control's label sits above it. How: This stacks the town filter's label above its select. */ }


						<label
							className={ cssModObj.filLabLab }

							htmlFor='plaTowSel'
						>Town</label>{ /* What: Filter Label Label Element. Why: The select needs a visible name. How: This labels the town filter. */ }


						<select
							id='plaTowSel'

							className={ cssModObj.filConSel }

							value={ towNamStr }

							onChange={ ( chaEveObj ) => setChoFun( 'town', chaEveObj.target.value ) }
						>{ /* What: Filter Control Select Element. Why: A visitor staying in one town looks for places near it. How: This offers every town, showing the address's choice and writing each change back as town. */ }


							<option value=''>Every town</option>{ /* What: Every Town Option Element. Why: The filter starts open to every town. How: Its empty value drops the town from the address. */ }

							{ TOW_NAM_ARR.map( ( towOptStr ) => <option key={ towOptStr }>{ towOptStr }</option> ) }{ /* What: Town Option Map. Why: Each town gets an option. How: This renders one option per town, its text its value. */ }


						</select>


					</div>



					<div className={ cssModObj.filFieDiv }>{ /* What: Filter Field Div Element. Why: Each control's label sits above it. How: This stacks the kind filter's label above its select. */ }


						<label
							className={ cssModObj.filLabLab }

							htmlFor='plaTagSel'
						>Kind of food or place</label>{ /* What: Filter Label Label Element. Why: The select needs a visible name. How: This labels the kind filter. */ }


						<select
							id='plaTagSel'

							className={ cssModObj.filConSel }

							value={ tagNamStr }

							onChange={ ( chaEveObj ) => setChoFun( 'kind', chaEveObj.target.value ) }
						>{ /* What: Filter Control Select Element. Why: A visitor may be hungry for one thing. How: This offers every kind, showing the address's choice and writing each change back as kind. */ }


							<option value=''>Every kind</option>{ /* What: Every Kind Option Element. Why: The filter starts open to every kind. How: Its empty value drops the kind from the address. */ }

							{ TAG_NAM_ARR.map( ( tagOptStr ) => <option key={ tagOptStr }>{ tagOptStr }</option> ) }{ /* What: Kind Option Map. Why: Each kind gets an option. How: This renders one option per kind, its text its value. */ }


						</select>


					</div>



					<div className={ cssModObj.filDisDiv }>{ /* What: Filter Distance Div Element. Why: The starting point and the distance limit read as their own row of the panel. How: This sets the "From" and "Within" fields, the status line, and the "Clear" button in a row across the panel above 960px wide, the status line on a row of its own from 960px down to 641px, and everything stacked at 640px and below. */ }


						<div className={ cssModObj.filFieDiv }>{ /* What: Filter Field Div Element. Why: Each control's label sits above it. How: This stacks the "From" menu's label above it. */ }


							<label
								className={ cssModObj.filLabLab }

								htmlFor='plaFroSel'
							>From</label>{ /* What: Filter Label Label Element. Why: The menu needs a visible name. How: This labels the starting point menu. */ }


							<select
								id='plaFroSel'

								className={ cssModObj.filConSel }

								value={ posRecObj !== null || locStaStr === 'asking' ? 'here' : froTowStr } // What: From Value. Why: "My location" has no value in the address, so the menu shows it from the page's own state. How: This shows "My location" while the position is asked for or known, and the address's town otherwise.

								onChange={ ( chaEveObj ) => chaFroFun( chaEveObj.target.value ) }
							>{ /* What: Filter Control Select Element. Why: Distances need somewhere to measure from. How: This offers "Anywhere", every town, and the visitor's own position. */ }


								<option value=''>Anywhere</option>{ /* What: Anywhere Option Element. Why: The listing starts with no starting point. How: Its empty value drops from from the address and shows no distances. */ }

								{ TOW_NAM_ARR.map( ( towOptStr ) => <option key={ towOptStr }>{ towOptStr }</option> ) }{ /* What: Town Option Map. Why: Each town is a starting point. How: This renders one option per town, its text its value. */ }

								<option value='here'>My location</option>{ /* What: My Location Option Element. Why: A visitor already out and about may want the places nearest them. How: Its value asks the browser for the position. */ }


							</select>


						</div>



						<div className={ cssModObj.filFieDiv }>{ /* What: Filter Field Div Element. Why: Each control's label sits above it. How: This stacks the "Within" menu's label above it. */ }


							<label
								className={ cssModObj.filLabLab }

								htmlFor='plaWitSel'
							>Within</label>{ /* What: Filter Label Label Element. Why: The menu needs a visible name. How: This labels the distance limit menu. */ }


							<select
								id='plaWitSel'

								className={ cssModObj.filConSel }

								disabled={ !staPoiBoo }
								value={ witMilNum === undefined ? '' : String( witMilNum ) }

								onChange={ ( chaEveObj ) => setChoFun( 'within', chaEveObj.target.value ) }
							>{ /* What: Filter Control Select Element. Why: A visitor may only want places close by. How: This offers each reach, disabled until there's a starting point, and writes each change back as within. */ }


								<option value=''>Any distance</option>{ /* What: Any Distance Option Element. Why: The limit starts open. How: Its empty value drops within from the address. */ }

								{ WIT_MIL_ARR.map( ( witOptNum ) => <option key={ witOptNum } value={ witOptNum }>{ `${ witOptNum } miles` }</option> ) }{ /* What: Within Option Map. Why: Each reach gets an option. How: This renders one option per reach, its value the miles. */ }


							</select>


						</div>



						<p
							className={ cssModObj.disStaPar }

							aria-live='polite'
						>{ disMesStr }</p>{ /* What: Distance Status Paragraph Element. Why: The visitor should know how the distances are measured, and screen reader users should hear when the position is found or refused. How: This shows the line for the starting point as a polite live region, empty from the first render until there's something to say, leaving the count as the page's one status region. */ }

						<button
							className={ cssModObj.filCleBut }

							disabled={ !anyChoBoo }
							type='button'

							onClick={ cleChoFun }
						>Clear</button>{ /* What: Filter Clear Button Element. Why: A visitor should get back to every place in one press. How: This empties the search, both filters, and the distance limit, disabled while none is set. */ }


					</div>


				</form>



				<div className={ cssModObj.resBarDiv }>{ /* What: Results Bar Div Element. Why: The count and the order belong to the cards below them. How: This sets the count on the left and the sort controls on the right above 640px wide, and stacks them at 640px and below. */ }


					<p
						className={ cssModObj.resCouPar }

						role='status'
					>{ anyChoBoo ? `Showing ${ matPlaArr.length } of ${ PLA_REC_ARR.length } places` : `Showing all ${ PLA_REC_ARR.length } places` }</p>{ /* What: Results Count Paragraph Element. Why: The visitor should know how many places match, and screen reader users should hear it change. How: This counts the matches against the whole guide as a status region, which announces each new count. */ }



					<div className={ cssModObj.sorConDiv }>{ /* What: Sort Controls Div Element. Why: The sort menu reads with its label and the toggle beside it. How: This sets the label, the menu, and the toggle in a row, the menu stretching across at 640px and below. */ }


						<label
							className={ cssModObj.filLabLab }

							htmlFor='plaSorSel'
						>Sort by</label>{ /* What: Filter Label Label Element. Why: The menu needs a visible name. How: This labels the sort menu. */ }


						<select
							id='plaSorSel'

							className={ cssModObj.filConSel }

							value={ sorKeyStr }

							onChange={ ( chaEveObj ) => setChoFun( 'sort', chaEveObj.target.value === 'name' ? '' : chaEveObj.target.value ) } // What: Sort Change Handler. Why: The default order shouldn't linger in the address. How: This writes the chosen sort back as sort, or drops it for name.
						>{ /* What: Filter Control Select Element. Why: A visitor may want the places by name or each town's together. How: This offers every sort that applies, showing the chosen one. */ }


							{ SOR_OPT_ARR.filter( ( sorOptObj ) => sorOptObj.keyStr !== 'distance' || staPoiBoo ).map( ( sorOptObj ) => <option key={ sorOptObj.keyStr } value={ sorOptObj.keyStr }>{ sorOptObj.labStr }</option> ) }{ /* What: Sort Option Map. Why: Each sort gets an option, a distance sort only once there's a starting point. How: This renders one option per sort, its value the address's word for it. */ }


						</select>


						<button
							className={ cssModObj.sorRevBut }

							type='button'

							aria-pressed={ revOrdBoo }

							onClick={ () => setChoFun( 'dir', revOrdBoo ? '' : 'desc' ) } // What: Reverse Click Handler. Why: Each press flips the order, and the default order shouldn't linger in the address. How: This writes desc as dir when the order isn't reversed, and drops dir when it is.
						>Reverse order</button>{ /* What: Sort Reverse Button Element. Why: A visitor may want the order backward, Z to A. How: This toggles the order, its pressed state telling screen reader users whether the order is reversed. */ }


					</div>


				</div>



				{ matPlaArr.length > 0 ? ( // What: Results Choice. Why: The cards show when something matches, and a note when nothing does. How: This renders the grid for one match or more, and the empty note otherwise.


					<div className={ cssModObj.resGriDiv }>{ /* What: Results Grid Div Element. Why: The matches read as a grid of cards. How: This sets them two across above 640px wide, an odd last card centered below the others, and one across at 640px and below. */ }


						{ matPlaArr.map( ( plaRecObj ) => ( // What: Result Map. Why: Each match gets a card. How: This renders one card per matching place.


							<PlaCarCom
								key={ plaRecObj.sluStr }

								disMilNum={ disLooFun( plaRecObj ) }
								heaLevNum={ 2 }
								plaRecObj={ plaRecObj }
							/> // What: Place Card Component. Why: Each match shows as a place card. How: This renders the card for the place.


						))}


					</div>


				) : (


					<div className={ cssModObj.resNonDiv }>{ /* What: Results None Div Element. Why: An empty search should say so plainly and offer a way back. How: This sets the note and its button on a white panel. */ }


						<p className={ cssModObj.resNonPar }>No places match those choices. Try fewer words, another town or kind, or a longer distance.</p>{ /* What: Results None Paragraph Element. Why: The visitor should know nothing matched and what to try. How: This says so. */ }

						<button
							className={ cssModObj.resNonBut }

							type='button'

							onClick={ cleChoFun }
						>Show every place</button>{ /* What: Results None Button Element. Why: The quickest way back is clearing every choice. How: This empties them and moves focus to the search box. */ }


					</div>


				) }


			</div>


		</div>


	);


}

// #endregion PlaPagCom

// #endregion Components



// #region Exports

export { PlaPagCom }; // What: Named Export. Why: The Places route renders this page. How: This exports PlaPagCom.

// #endregion Exports


