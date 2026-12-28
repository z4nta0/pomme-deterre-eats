


// #region Imports

import cssModObj from './place-detail.module.css'; // What: CSS Module Object. Why: The page is styled in its own module, whose class names Vite hashes. How: Each class an element carries is read from this object.


import { detLodFun    } from '../../core/place-details.ts';   // What: Detail Load Function. Why: A place's whole detail loads as a file of its own. How: The page loads its place's detail with it.
import { froSizFun    } from '../../hero-sizes.ts';           // What: Front Sizes Function. Why: The browser should fetch the smallest copy of the hero's photo that stays sharp. How: This works out how wide the photo is drawn from its shape.
import { imaLooFun    } from '../../ui/place-images.ts';      // What: Images Lookup Function. Why: The page shows the place's photo and logo where the guide has them. How: This finds them by the place's slug.
import { Link         } from 'react-router';                  // What: Link. Why: The page's links to the guide's own pages move without a full page load. How: This renders each as a router link.
import { mapHreFun    } from '../../utils/links.ts';          // What: Map Hypertext-Reference Function. Why: The directions buttons open a map search. How: This builds that search's address.
import { mapQueFun    } from '../../core/places.ts';          // What: Map Query Function. Why: The map and the directions buttons should find the place's own listing. How: This builds the search text from the place's map name and address.
import { NotFouCom    } from '../not-found/not-found.tsx';    // What: Not Found Component. Why: An address for a place with no page shouldn't show an empty one. How: The page renders the 404 page in its place.
import { priRanFun    } from '../../core/place-details.ts';   // What: Price Range Function. Why: The structured data gives a place's typical prices. How: This works the range out from the place's menu.
import { telHreFun    } from '../../utils/links.ts';          // What: Telephone Hypertext-Reference Function. Why: A tap on the place's number should call it. How: This builds the tel: address from the number.
import { use          } from 'react';                         // What: Use. Why: The page waits for its place's detail the first time. How: This reads the detail's promise, suspending until it settles.
import { useEffect    } from 'react';                         // What: Use Effect. Why: The page handles a section's hash once it has rendered, and lets the map load once the page has. How: This runs those effects.
import { useLocation  } from 'react-router';                  // What: Use Location. Why: The page needs the hash a section link's address arrived with. How: This reads the current location.
import { useNavigate  } from 'react-router';                  // What: Use Navigate. Why: The hash should leave the address once the page has scrolled to it. How: This returns the router's navigate function.
import { usePagDesFun } from '../../ui/page-description.ts';  // What: Use Page Description Function. Why: Each place's page has its own search description. How: This swaps index.html's description tag while the page shows.
import { usePlaPagFun } from '../../ui/place-theme.ts';       // What: Use Place Page Function. Why: The page shows the place its address names. How: This hands back that place's listing record, or nothing.
import { useRef       } from 'react';                         // What: Use Reference. Why: The map watches its own frame to load as it nears the screen. How: This holds the frame element.
import { useState     } from 'react';                         // What: Use State. Why: The map waits for the page to finish loading. How: This holds whether it may load yet.


import type { MenGroTyp } from '../../core/place-details.ts'; // What: Menu Group Type. Why: The menu renders one part at a time. How: This types the part a menu group component shows.
import type { PlaDetTyp } from '../../core/place-details.ts'; // What: Place Detail Type. Why: The page's body shows one place's detail. How: This types that prop.
import type { PlaRecTyp } from '../../core/places.ts';        // What: Place Record Type. Why: The page's body also shows the place's listing record. How: This types that prop.
import type { PlaSouTyp } from '../../core/place-details.ts'; // What: Place Source Type. Why: A menu note may credit a site the menu was read from. How: This types the site a source text component links.

// #endregion Imports



/**
 * place-detail.tsx = Place Detail Page
 *
 * @summary
 * A place's own page, at /places/ and its slug: a hero with its name, kinds,
 * address, phone, hours, links, and logo over a photo of the place, then its
 * menu, a Visit section with a map, its address, directions, and hours for
 * each day, and an About section beside its logo. The page wears the place's
 * colors, which the app root sets, and carries its own title, description,
 * canonical link, and structured data. A slug with no page shows the 404
 * page.
 *
 * Sections:
 *  - Constants
 *  - Components
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const LIV_URL_STR = 'https://pommedeterreeats.com'; // What: Live URL String. Why: A canonical link and structured data name the live site. How: This is its address, with no closing slash.

const DAY_NAM_ARR = [ 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday' ]; // What: Day Name Array. Why: The Visit section lists a place's hours for each day of the week. How: This names the days in the order the list shows them.

// #endregion Constants



// #region Components

type StcProTyp = { souObj? : PlaSouTyp, texStr : string }; // What: Source-Text-Component Props Type. Why: The component shows one note, linking a source's name in it. How: This types the note and the optional source.

// #region SouTexCom

/**
 * SouTexCom = Source Text Component
 *
 * @summary
 * Renders a menu note, turning the first place it names the source site into
 * a link to that site. The link opens in a new tab with nofollow, so it helps
 * a visitor without vouching for the site to search engines. A note with no
 * source, or one that doesn't name it, shows as plain text.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props.souObj - Source Object: The site the menu was read from, if
 *                       any.
 * @param props.texStr - Text String: The note to show.
 *
 * @returns The note's text, with the source's name as a link where it
 *          appears.
 *
 * @example
 * ```tsx
 * SouTexCom({ souObj, texStr }) // => <SouTexCom />
 * ```
 *
*/

function SouTexCom ( { souObj, texStr } : StcProTyp ) : React.JSX.Element {


	const souIndNum = souObj ? texStr.indexOf( souObj.namStr ) : -1; // What: Source Index Number. Why: The link goes where the note names the source. How: This finds the name's first place in the note, or -1 when there's no source or the note doesn't name it.



	if ( !souObj || souIndNum === -1 ) return <>{ texStr }</>; // What: Plain Text Guard. Why: A note with no source to link shows as written. How: This returns the note as text.



	return (


		<>{ /* What: Source Text Fragment. Why: The note's words and its link sit in one run of text. How: This groups the text before the name, the link, and the text after it. */ }

			{ texStr.slice( 0, souIndNum ) }<a className={ cssModObj.souLinAnc } href={ souObj.urlStr } rel='nofollow noopener noreferrer' target='_blank'>{ souObj.namStr }<span className={ cssModObj.visHidSpa }> (opens in a new tab)</span></a>{ texStr.slice( souIndNum + souObj.namStr.length ) }{ /* What: Source Link Anchor Element. Why: A visitor may find the site the menu came from useful, while the guide passes it no search credit. How: This links the source's name in a new tab that can't reach back to this one, marked nofollow, between the note's words before and after it. */ }

		</>


	);


}

// #endregion SouTexCom



type MgcProTyp = { menGroObj : MenGroTyp, souObj? : PlaSouTyp }; // What: Menu-Group-Component Props Type. Why: The component shows one part of a menu, whose note may credit a source. How: This types the part and the optional source.

// #region MenGroCom

/**
 * MenGroCom = Menu Group Component
 *
 * @summary
 * Renders one part of a menu, such as breakfast: its name, its note, and its
 * sections, which flow down two columns above 960px wide and one at 960px
 * and below. Each section lists its items with their prices, descriptions,
 * and extras, then any add-ons that apply to the whole section. A price the
 * menu didn't show is left off rather than shown empty.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props.menGroObj - Menu Group Object: The part of the menu to show.
 * @param props.souObj    - Source Object: The site the menu was read from, if
 *                          any, whose name the part's note links.
 *
 * @returns The part's div element.
 *
 * @example
 * ```tsx
 * MenGroCom({ menGroObj, souObj }) // => <MenGroCom />
 * ```
 *
*/

function MenGroCom ( { menGroObj, souObj } : MgcProTyp ) : React.JSX.Element {


	return (


		<div className={ cssModObj.menGroDiv }>{ /* What: Menu Group Div Element. Why: Each part of the menu reads as a block of its own. How: This stacks the part's name, its note, and its sections. */ }


			<h3 className={ cssModObj.groTitHea }>{ menGroObj.namStr }</h3>{ /* What: Group Title Heading Element. Why: Each part of the menu names itself. How: This shows the part's name under the Menu heading. */ }

			{ menGroObj.notStr && <p className={ cssModObj.groNotPar }><SouTexCom souObj={ souObj } texStr={ menGroObj.notStr } /></p> }{ /* What: Group Note Paragraph Element. Why: A part may carry a note, such as when it's served. How: This shows the note when the part has one, linking the menu's source where the note names it. */ }



			<div className={ cssModObj.groSecDiv }>{ /* What: Group Sections Div Element. Why: A menu's sections read like a printed menu's columns. How: This flows the sections down two columns above 960px wide and one at 960px and below. */ }


				{ menGroObj.secArr.map( ( menSecObj ) => ( // What: Section Map. Why: Each section of the part gets a block. How: This renders one block per section, in the menu's order.


					<div
						key={ menSecObj.namStr }

						className={ cssModObj.menSecDiv }
					>{ /* What: Menu Section Div Element. Why: A section's heading, note, items, and add-ons stay together. How: This stacks them and keeps the block from splitting across columns. */ }


						<h4 className={ cssModObj.secNamHea }>{ menSecObj.namStr }</h4>{ /* What: Section Name Heading Element. Why: Each section names itself. How: This shows the section's name over a rule in the accent. */ }

						{ menSecObj.notStr && <p className={ cssModObj.secNotPar }>{ menSecObj.notStr }</p> }{ /* What: Section Note Paragraph Element. Why: A section may say what its items come with. How: This shows the note when the section has one. */ }



						<ul className={ cssModObj.secIteUno }>{ /* What: Section Items Unordered Element. Why: A section's items are a list, which screen readers count. How: This stacks them with no bullets. */ }


							{ menSecObj.iteArr.map( ( menIteObj ) => ( // What: Item Map. Why: Each item gets a row. How: This renders one list item per menu item, in the menu's order.


								<li
									key={ menIteObj.namStr }

									className={ cssModObj.menIteIte }
								>{ /* What: Menu Item Item Element. Why: Each menu item is one item of the list. How: This stacks its row, its description, and its extras. */ }


									<div className={ cssModObj.iteRowDiv }>{ /* What: Item Row Div Element. Why: An item's name and price read as one line. How: This sets the name on the left and the price on the right. */ }


										<span className={ cssModObj.iteNamSpa }>{ menIteObj.namStr }</span>{ /* What: Item Name Span Element. Why: Every item is listed by its name. How: This shows the name in bold. */ }

										{ menIteObj.priStr && <span className={ cssModObj.itePriSpa }>{ menIteObj.priStr }</span> }{ /* What: Item Price Span Element. Why: A visitor wants to know what an item costs. How: This shows the price when the item has one. */ }


									</div>

									{ menIteObj.desStr && <p className={ cssModObj.iteDesPar }>{ menIteObj.desStr }</p> }{ /* What: Item Description Paragraph Element. Why: Some items say what they come with. How: This shows the menu's line about the item when it has one. */ }



									{ menIteObj.extArr && ( // What: Item Extras Check. Why: Only some items list sizes or add-ons. How: This renders the list when the item has extras.


										<ul className={ cssModObj.iteExtUno }>{ /* What: Item Extras Unordered Element. Why: An item's sizes and add-ons are a list under it. How: This stacks them with no bullets. */ }


											{ menIteObj.extArr.map( ( menExtObj ) => ( // What: Extra Map. Why: Each extra gets a row. How: This renders one list item per extra.


												<li
													key={ menExtObj.namStr }

													className={ cssModObj.iteExtIte }
												>{ /* What: Item Extra Item Element. Why: Each extra is one item of the list. How: This sets its name and price on one line, indented under the item. */ }


													<span className={ cssModObj.extNamSpa }>{ menExtObj.namStr }</span>{ /* What: Extra Name Span Element. Why: Each extra says what it is. How: This shows its name. */ }

													{ menExtObj.priStr && <span className={ cssModObj.extPriSpa }>{ menExtObj.priStr }</span> }{ /* What: Extra Price Span Element. Why: An extra has its own price. How: This shows the price when the extra has one. */ }


												</li>


											))}


										</ul>


									) }


								</li>


							))}


						</ul>



						{ menSecObj.addArr && ( // What: Section Add-Ons Check. Why: Only some sections end with add-ons that apply to every item. How: This renders the list when the section has them.


							<ul className={ cssModObj.secAddUno }>{ /* What: Section Add-Ons Unordered Element. Why: A section's add-ons are a list under its items. How: This stacks them with no bullets, above a faint rule. */ }


								{ menSecObj.addArr.map( ( menAddObj ) => ( // What: Add-On Map. Why: Each add-on gets a row. How: This renders one list item per add-on.


									<li
										key={ menAddObj.namStr }

										className={ cssModObj.secAddIte }
									>{ /* What: Section Add-On Item Element. Why: Each add-on is one item of the list. How: This sets its name and price on one line. */ }


										<span className={ cssModObj.extNamSpa }>{ menAddObj.namStr }</span>{ /* What: Extra Name Span Element. Why: Each add-on says what it is. How: This shows its name. */ }

										{ menAddObj.priStr && <span className={ cssModObj.extPriSpa }>{ menAddObj.priStr }</span> }{ /* What: Extra Price Span Element. Why: An add-on has its own price. How: This shows the price when the add-on has one. */ }


									</li>


								))}


							</ul>


						) }


					</div>


				))}


			</div>


		</div>


	);


}

// #endregion MenGroCom



type DbcProTyp = { plaDetObj : PlaDetTyp, plaRecObj : PlaRecTyp }; // What: Detail-Body-Component Props Type. Why: The page's body shows one place from its two records. How: This types the detail and the listing record it takes.

// #region DetBodCom

/**
 * DetBodCom = Detail Body Component
 *
 * @summary
 * Renders a place's page from its detail and its listing record. The hero
 * sets the place's words over a photo of the place, the photo filling the
 * band behind them above 640px wide and sitting above them at 640px and
 * below, with the logo beside the words above 960px and over them at 960px
 * and below. The Visit section's two panels sit side by side above 960px
 * and stack at 960px and below, and the About section sets the logo beside
 * its text above 640px and over it at 640px and below. A phone number, a
 * Facebook page, a website, a notice, and the pictures each show only when
 * the place has them. Links that leave the site open in a new tab that
 * can't reach back to this one, and say so to screen readers. The hours
 * list marks the visitor's own today.
 *
 * When the address arrives with a section's ID as its hash, the page waits
 * for the fonts, jumps to that section, and replaces the address with the
 * same path and no hash, so the address stays clean. The hero's photo loads
 * first, and Google's map waits until the page has finished loading and the
 * map is within half a screen of view.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props.plaDetObj - Place Detail Object: The place's page content.
 * @param props.plaRecObj - Place Record Object: The place's listing record.
 *
 * @returns The page's wrapper div.
 *
 * @example
 * ```tsx
 * DetBodCom({ plaDetObj, plaRecObj }) // => <DetBodCom />
 * ```
 *
*/

function DetBodCom ( { plaDetObj, plaRecObj } : DbcProTyp ) : React.JSX.Element {


	const { hash : hasValStr } = useLocation(); // What: Hash Value String. Why: A section link opened in a new tab arrives with its section's ID as the hash. How: This reads the hash, such as #menu, or an empty string, renaming the router's hash key.

	const navRouFun = useNavigate(); // What: Navigate Router Function. Why: The hash should be cleared once the page has used it. How: This is the router's navigate function.

	const [ mapLoaBoo, setMapLoaBoo ] = useState( false ); // What: Map Load Boolean And Setter. Why: Google's map shouldn't load before the page has, or for a visitor who never scrolls near it. How: This starts false and turns true once the page has finished loading and the map nears the screen.
	const [ mapRdyBoo, setMapRdyBoo ] = useState( false ); // What: Map Ready Boolean And Setter. Why: Tab landing in a frame whose map is still arriving can be held there for a press. How: This starts false and turns true once the frame has finished loading its map.

	const mapIfrRef = useRef< HTMLIFrameElement >( null ); // What: Map Iframe Reference. Why: The map's load waits on where its frame sits. How: This holds the frame element for the observer to watch.



	usePagDesFun( plaDetObj.seoStr ); // What: Page Description Call. Why: Search listings should describe this place, not repeat the home page. How: This swaps the one description tag's text for the place's own while the page shows.



	useEffect( () => { // What: Hash Arrival Effect. Why: A visitor arriving at a section's address should land on that section, with no hash left in the address. How: Once the fonts have loaded, this jumps to the section the hash names, then replaces the address with one without the hash.


		if ( !hasValStr ) return; // What: No Hash Guard. Why: Most visits arrive without a hash. How: This does nothing when the hash is empty, including right after it's been cleared.



		void document.fonts.ready.then( () => { // What: Fonts Ready Callback. Why: The jump should land where the section sits once the fonts have reflowed the page above it. How: This waits for the fonts, then scrolls and clears the hash; void marks the returned promise as deliberately unawaited.


			document.getElementById( hasValStr.slice( 1 ) )?.scrollIntoView( { behavior : 'instant' } ); // What: Arrival Scroll Call. Why: The visitor should land on the section, as a normal link arrival would. How: This jumps to the element the hash names, without a smooth scroll.

			void navRouFun( { hash : '' }, { replace : true, state : { keeBoo : true } } ); // What: Hash Clear Call. Why: The address should stay as clean as it does for a plain click. How: This replaces the current history entry with the same path and no hash, flagged with keeBoo so the scroll hook leaves the visitor on the section; void marks the returned promise as deliberately unawaited.


		} );


	}, [ hasValStr, navRouFun ] ); // What: Effect Dependency Array. Why: Each new hash has to be handled once. How: hasValStr changes when a section's address arrives, and navRouFun is listed because the effect calls it.



	useEffect( () => { // What: Map Load Effect. Why: Google's map pulls in over a megabyte of scripts, which on a slow connection held back the hero's photo, and on a short page loaded before PageSpeed's test ended though no one had scrolled to it. How: This lets the map load once its frame comes within half a screen of view and the page, its photo included, has finished loading.


		const mapCurEle = mapIfrRef.current; // What: Map Current Element. Why: The observer watches the frame. How: This reads the frame from its ref.



		if ( !mapCurEle ) return; // What: Missing Frame Guard. Why: There's nothing to watch before the frame renders. How: This stops when the ref is empty.



		const loaPagFun = () => setMapLoaBoo( true ); // What: Load Page Function. Why: The map may load once the page has. How: This turns the flag on.



		const intObsObj = new IntersectionObserver( ( entObjArr ) => { // What: Intersection Observer Object. Why: The map should load only as a visitor nears it. How: Once the frame comes within half a screen below view, this stops watching and lets the map load, at once if the page has finished loading, or else when it does.


			if ( !entObjArr.some( ( entCurObj ) => entCurObj.isIntersecting ) ) return; // What: Out Of Range Guard. Why: The observer also reports when the frame is still far off. How: This ignores a report with no entry in range.



			intObsObj.disconnect(); // What: Observer Disconnect Call. Why: The map loads once. How: This stops watching the frame.



			if ( document.readyState === 'complete' ) { loaPagFun(); return; } // What: Loaded Guard. Why: A page whose load has already ended gets no load event. How: This lets the map load at once and stops there.



			window.addEventListener( 'load', loaPagFun, { once : true } ); // What: Load Listener Call. Why: A visitor who jumps to Visit before the page has loaded shouldn't hold back the hero's photo. How: This runs loaPagFun once, when the page's load event fires.


		}, { rootMargin : '0px 0px 50% 0px' } ); // What: Observer Options. Why: The map should be ready by the time a visitor scrolls to it. How: This widens the view by half a screen below it.


		intObsObj.observe( mapCurEle ); // What: Observe Call. Why: The observer has to be told what to watch. How: This watches the frame.



		return () => { // What: Effect Cleanup. Why: A visitor may leave the page before the map loads. How: This stops watching the frame and removes the load listener, if one was added.


			intObsObj.disconnect(); // What: Cleanup Disconnect Call. Why: A frame that's gone needs no watching. How: This stops the observer.

			window.removeEventListener( 'load', loaPagFun ); // What: Load Listener Cleanup. Why: The map of a page that's gone shouldn't load. How: This removes the listener, which does nothing if none was added.


		};


	}, [] ); // What: Effect Dependency Array. Why: The frame renders once with the page. How: This is empty, so the effect runs only on mount.



	const adrObj    = plaDetObj.adrObj;                                                                             // What: Address Object. Why: The address is shown in several places and read in parts. How: This holds the place's address parts.
	const adrTowStr = `${ adrObj.locStr }, ${ adrObj.regStr } ${ adrObj.posStr }`;                                   // What: Address Town String. Why: Every address ends in its town, and a place with no street gives only that. How: This joins the town, the state, and the ZIP code.
	const adrLinStr = adrObj.strStr ? `${ adrObj.strStr }, ${ adrTowStr }` : adrTowStr;                             // What: Address Line String. Why: The hero and the map link give the address on one line. How: This puts the street before the town where the place gives one.
	const canUrlStr = `${ LIV_URL_STR }/places/${ plaRecObj.sluStr }`;                                              // What: Canonical URL String. Why: Search engines should index the page at one address. How: This joins the live site, the listing's path, and the place's slug.
	const houSumStr = plaDetObj.houArr.map( ( houRowObj ) => `${ houRowObj.labStr === 'Every day' ? 'every day' : houRowObj.labStr }, ${ houRowObj.timStr }` ).join( '; ' ); // What: Hours Summary String. Why: The hero says at a glance when the place is open. How: This joins each run of days with its times, lowercasing an "Every day" row, which follows "Open" mid-sentence, while a day's name keeps its capital.
	const kinLinStr = [ ...plaRecObj.tagArr, `${ adrObj.locStr }, ${ adrObj.regStr }` ].join( ' · ' );              // What: Kinds Line String. Why: The hero says what kind of place this is and where. How: This joins the place's kinds and its town and state with dots.
	const plaImaObj = imaLooFun( plaRecObj.sluStr );                                                                // What: Place Images Object. Why: Only some places have a photo and a logo. How: This looks the place's images up by its slug, or is undefined.

	const menPdfBoo = plaDetObj.menUrlStr?.endsWith( '.pdf' ) ?? false;              // What: Menu PDF Boolean. Why: A menu kept as a PDF should say so before a visitor opens it. How: This is true when the full menu's address ends in .pdf.
	const setHouBoo = plaDetObj.houArr.length > 0;                                   // What: Set Hours Boolean. Why: Some places post no set hours, so their page says to call ahead instead. How: This is true when the place's detail lists any hours.
	const widLogBoo = ( plaImaObj?.logWidNum ?? 0 ) > ( plaImaObj?.logHeiNum ?? 0 ); // What: Wide Logo Boolean. Why: A logo wider than it's tall, such as a sign, would be cut off by a round badge. How: This is true when the place's logo is wider than its height.

	const mapQueStr = mapQueFun( plaRecObj, adrLinStr );                                                 // What: Map Query String. Why: The map and the directions buttons should find the place's own listing on Google Maps. How: This pairs the name Google lists it under with its address, or gives the address alone where Google doesn't list it.
	const mapUrlStr = `https://www.google.com/maps?q=${ encodeURIComponent( mapQueStr ) }&output=embed`; // What: Map URL String. Why: The Visit section shows the place on a map. How: This builds the address of Google's embeddable map from the search text.
	const todNamStr = DAY_NAM_ARR[ ( new Date().getDay() + 6 ) % 7 ];                                    // What: Today Name String. Why: The hours list marks today's row. How: This reads the visitor's day of the week, which counts from Sunday, and shifts it to the list's Monday-first order.
	const weeRowArr = DAY_NAM_ARR.map( ( dayNamStr ) => ( { dayStr : dayNamStr, timStr : plaDetObj.houArr.find( ( houRowObj ) => houRowObj.dayArr.includes( dayNamStr ) )?.timStr ?? 'Closed' } ) ); // What: Week Row Array. Why: The hours list shows every day of the week, closed days included. How: This pairs each day with the times of the run that holds it, or with "Closed".

	const ldjDatObj = { // What: Linked-Data-JSON Data Object. Why: Search engines read a restaurant's details from structured data, which ties the page to searches near the lake. How: This describes the place as a Restaurant with what the page itself shows: its name, address, phone, hours, menu and its price range, photo, and Facebook page.


		'@context' : 'https://schema.org',
		'@id'      : `${ canUrlStr }#restaurant`,
		'@type'    : 'Restaurant',

		address : { // What: Address. Why: The data gives the address in the parts search engines read. How: This holds the same parts the page shows.


			'@type'         : 'PostalAddress',
			addressCountry  : 'US',
			addressLocality : adrObj.locStr,
			addressRegion   : adrObj.regStr,
			postalCode      : adrObj.posStr,
			streetAddress   : adrObj.strStr


		},

		description               : plaDetObj.tagStr,
		hasMenu                   : plaDetObj.menUrlStr ?? `${ canUrlStr }#menu`, // What: Has Menu. Why: A place's own menu page is its real menu. How: This names that page where the place has one, and the page's Menu section otherwise.
		image                     : plaImaObj?.froUrlStr ? new URL( plaImaObj.froUrlStr, LIV_URL_STR ).href : `${ LIV_URL_STR }/previews/${ plaRecObj.sluStr }.jpg`, // What: Image. Why: Search engines show a restaurant's picture beside its details. How: This gives the absolute address of the photo the hero shows, or the place's preview card where it has no photo.
		name                      : plaRecObj.namStr,
		openingHoursSpecification : setHouBoo ? plaDetObj.houArr.filter( ( houRowObj ) => houRowObj.opeStr ).map( ( houRowObj ) => ( { '@type' : 'OpeningHoursSpecification', closes : houRowObj.cloStr, dayOfWeek : houRowObj.dayArr, opens : houRowObj.opeStr } ) ) : undefined, // What: Opening Hours Specification. Why: The data gives the regular hours the Visit section shows. How: This turns each run of days with a known opening time into one specification, leaving out a run whose opening time isn't known, and leaves the hours out for a place with no set hours.
		priceRange                : priRanFun( plaDetObj.menArr ), // What: Price Range. Why: Search engines show a restaurant's typical prices. How: This gives the range the menu's prices span, its outliers left out, and is left out for a menu with no prices.
		sameAs                    : plaDetObj.facStr ? [ plaDetObj.facStr ] : undefined, // What: Same As. Why: The place's Facebook page is the same business elsewhere. How: This lists it when the place has one, and is left out otherwise.
		servesCuisine             : plaRecObj.tagArr,
		telephone                 : plaRecObj.phoStr ? `+1-${ plaRecObj.phoStr }` : undefined,                                                                                                                       // What: Telephone. Why: The data gives the number the page shows. How: This adds the country code when the place has a number, and is left out otherwise.
		url                       : plaDetObj.webStr ?? canUrlStr // What: URL. Why: A place's own site is its official address, which this guide shouldn't compete with. How: This names that site where the place has one, and this page otherwise.


	};



	return (


		<div className={ cssModObj.detPagDiv }>{ /* What: Detail Page Div Element. Why: The page arrives gently and holds its sections in order. How: This fades the page in and stacks the hero, the menu, the Visit section, and the About section. */ }


			<title>{ plaDetObj.titStr }</title>{ /* What: Page Title Element. Why: The page's tab and search result need the place's own title. How: React places this ahead of index.html's title while the page shows. */ }

			{ plaRecObj.unlBoo ? ( // What: Unlisted Check. Why: An unlisted place's page still opens, but search engines shouldn't send anyone to it. How: This gives its page a noindex tag, and every listed place's page its canonical link.


				<meta
					content='noindex'
					name='robots'
				/> // What: Robots Meta Element. Why: A place left out of the guide for now shouldn't turn up in search results. How: React places this in the head while the page shows.


			) : ( // What: Listed Branch. Why: A listed place's page should be found at one address. How: This renders its canonical link.


				<link
					href={ canUrlStr }
					rel='canonical'
				/> // What: Page Canonical Link Element. Why: Search engines should index the page at one address. How: React places this in the head while the page shows.


			) }

			<script
				dangerouslySetInnerHTML={{ __html : JSON.stringify( ldjDatObj ).replace( /</g, '\\u003c' ) }} // What: Structured Data Content. Why: JSON-LD has to be written into the script as text. How: This writes the data as JSON, with any less-than sign escaped so no text in it can close the script.

				type='application/ld+json'
			/>{ /* What: Structured Data Script Element. Why: Search engines read the place's details from JSON-LD. How: This holds the Restaurant data as a data block, which the browser doesn't run. */ }



			<section
				className={` ${ cssModObj.detHerSec }   ${ plaImaObj?.froUrlStr ? '' : cssModObj.detHerSecBare }   ${ plaImaObj?.froLigBoo ? cssModObj.detHerSecLight : '' } `}

				aria-labelledby='detHerHea'
			>{ /* What: Detail Hero Section Element. Why: The page opens by saying which place this is and how to reach it. How: This sets the place's words and logo over a photo of the place on a band in its main color, named by its heading. */ }


				{ plaImaObj?.froUrlStr && ( // What: Front Photo Check. Why: Only some places have a photo. How: This renders the photo when the guide holds one for the place.


					<img
						className={ cssModObj.herFroIma }

						style={ plaImaObj.froPosStr ? { objectPosition : plaImaObj.froPosStr } : undefined } // What: Front Image Position. Why: What matters in a photo isn't always where the page's own crop holds it. How: This sets the place's own object position where it has one.

						fetchPriority='high' // What: Front Image Fetch Priority. Why: The photo is the page's largest paint. How: This asks the browser to fetch it ahead of other images.
						height={ plaImaObj.froHeiNum } // What: Front Image Height. Why: The page shouldn't shift while the photo loads. How: This gives the photo's real height.
						sizes={ froSizFun( plaImaObj.froWidNum!, plaImaObj.froHeiNum! ) } // What: Front Image Sizes. Why: The browser picks a copy by how wide it's told the photo is drawn, which above 960px is its cropped width rather than the screen's. How: This reads the width from the photo's shape. // What: Non-Null Note. Why: TypeScript can't see that a place with a photo always gives its size. How: Every images row with a front photo carries its width and height.
						src={ plaImaObj.froUrlStr }
						srcSet={ plaImaObj.frsUrlStr ? `${ plaImaObj.frmUrlStr ? `${ plaImaObj.frmUrlStr } 800w, ` : '' }${ plaImaObj.frsUrlStr } 1280w, ${ plaImaObj.froUrlStr } ${ plaImaObj.froWidNum }w` : undefined } // What: Front Image Sources. Why: A narrow screen shouldn't download a large photo. How: This offers the smaller copies beside the full one by their widths, where the place has them.
						width={ plaImaObj.froWidNum } // What: Front Image Width. Why: The page shouldn't shift while the photo loads. How: This gives the photo's real width.

						alt={ plaDetObj.froStr ?? '' } // What: Front Image Alt. Why: Anyone who can't see the photo should hear what it shows. How: This reads the place's description of it, or leaves the photo unannounced when it has none.
					/> // What: Hero Front Image Element. Why: A photo of the place shows a visitor what to look for. How: This fills the band behind the words above 640px wide, and sits as a strip above them at 640px and below.


				) }



				<div className={ cssModObj.herInnDiv }>{ /* What: Hero Inner Div Element. Why: The hero's content sits in the page's centered column, over the photo. How: This sets the logo beside the words above 960px wide and over them at 960px and below. */ }


					{ plaImaObj?.logUrlStr && ( // What: Logo Check. Why: Only some places have a logo. How: This renders the logo when the place has one.


						<img
							className={` ${ cssModObj.herLogIma }   ${ widLogBoo ? cssModObj.herLogImaWide : '' }   ${ plaImaObj.logTilBoo ? cssModObj.herLogImaTile : '' } `}

							height={ plaImaObj.logHeiNum } // What: Logo Image Height. Why: The page shouldn't shift while the logo loads. How: This gives the logo's own height, which keeps its shape.
							sizes={ plaImaObj.logSetStr && '(max-width: 960px) 104px, 138px' } // What: Logo Sizes. Why: A browser choosing between copies needs to know how wide the badge is. How: This gives its width on each screen, only for a logo that has copies.
							src={ plaImaObj.logUrlStr }
							srcSet={ plaImaObj.logSetStr }
							width={ plaImaObj.logWidNum } // What: Logo Image Width. Why: The page shouldn't shift while the logo loads. How: This gives the logo's own width, which keeps its shape.

							alt={ plaDetObj.logStr ?? `${ plaRecObj.namStr } logo` } // What: Logo Image Alt. Why: A logo made for the guide mustn't be announced as the place's own. How: This reads the place's own description of its logo where it has one, and otherwise names the place's logo.
						/> // What: Hero Logo Image Element. Why: The place's own logo brands its page. How: This shows the logo beside the words, as a round badge, as a sign with rounded corners when it's wider than it's tall, or as a square with rounded corners when it's a tile.


					) }



					<div className={ cssModObj.herTexDiv }>{ /* What: Hero Text Div Element. Why: The hero's words read as one block. How: This stacks the kinds, the name, the tagline, the facts, and the buttons. */ }


						<p className={ cssModObj.herKinPar }>{ kinLinStr }</p>{ /* What: Hero Kinds Paragraph Element. Why: A visitor checks first what kind of place this is and where. How: This shows the place's kinds and its town in small uppercase text. */ }

						<h1
							id='detHerHea'

							className={ cssModObj.herTitHea }
						>{ plaRecObj.namStr }</h1>{ /* What: Hero Title Heading Element. Why: The page's one heading is the place's name. How: This shows it large, naming the hero section through its ID. */ }

						<p className={ cssModObj.herTagPar }>{ plaDetObj.tagStr }</p>{ /* What: Hero Tagline Paragraph Element. Why: A sentence says what the place is. How: This shows the place's tagline under its name. */ }



						<ul className={ cssModObj.herFacUno }>{ /* What: Hero Facts Unordered Element. Why: The place's address and the ways to reach it are a short list. How: This stacks them with no bullets, showing only the ones the place has. */ }


							<li>{ adrLinStr }</li>{ /* What: Hero Address Item Element. Why: A visitor needs to know where the place is. How: This shows the address on one line. */ }

							<li>{ setHouBoo ? `Open ${ houSumStr }` : 'Hours vary, so call ahead' }</li>{ /* What: Hero Hours Item Element. Why: A visitor checks when the place is open before anything else. How: This shows each run of days with its times on one line, or, for a place with no set hours, says to call ahead. */ }

							{ plaRecObj.phoStr && ( // What: Phone Item Check. Why: Only a place with a phone number can be called. How: This renders the number when the place has one.


								<li>{ /* What: Hero Phone Item Element. Why: The number is one item of the list. How: This holds its link. */ }


									<a
										className={ cssModObj.herFacAnc }

										href={ telHreFun( plaRecObj.phoStr ) }

										aria-label={ `Call ${ plaRecObj.namStr } at ${ plaRecObj.phoStr }` } // What: Call Label. Why: The number alone doesn't say what the link does. How: This names the place and the number.
									>{ plaRecObj.phoStr }</a>{ /* What: Hero Fact Anchor Element. Why: A tap on the number should call the place. How: This links the number to a tel: address. */ }


								</li>


							) }

							{ plaDetObj.facStr && ( // What: Facebook Item Check. Why: Only a place with a Facebook page can link to it. How: This renders the link when the place has one.


								<li>{ /* What: Hero Facebook Item Element. Why: The Facebook link is one item of the list. How: This holds it. */ }


									<a
										className={ cssModObj.herFacAnc }

										href={ plaDetObj.facStr }
										rel='noopener noreferrer'
										target='_blank'
									>Facebook page<span className={ cssModObj.visHidSpa }> for { plaRecObj.namStr } (opens in a new tab)</span></a>{ /* What: Hero Fact Anchor Element. Why: A place's Facebook page often has its latest news. How: This opens it in a new tab that can't reach back to this one, saying so and naming the place to screen readers. */ }


								</li>


							) }

							{ plaDetObj.webStr && ( // What: Website Item Check. Why: Only a place with a site of its own can link to it. How: This renders the link when the place has one.


								<li>{ /* What: Hero Website Item Element. Why: The website link is one item of the list. How: This holds it. */ }


									<a
										className={ cssModObj.herFacAnc }

										href={ plaDetObj.webStr }
										rel='noopener noreferrer'
										target='_blank'
									>Website<span className={ cssModObj.visHidSpa }> for { plaRecObj.namStr } (opens in a new tab)</span></a>{ /* What: Hero Fact Anchor Element. Why: A place's own site is its fullest source. How: This opens it in a new tab that can't reach back to this one, saying so and naming the place to screen readers. */ }


								</li>


							) }


						</ul>



						<div className={ cssModObj.herActDiv }>{ /* What: Hero Actions Div Element. Why: Reaching the place is what a visitor most often wants, through its own site, a call, or directions. How: This sets the buttons side by side above 640px wide and one above the other at 640px and below. */ }


							{ plaDetObj.webStr && ( // What: Website Button Check. Why: A place with a site of its own is its fullest source, so the hero sends visitors there first. How: This renders the website button when the place has one.


								<a
									className={` ${ cssModObj.butBasAnc }   ${ cssModObj.butBasAncSolid } `}

									href={ plaDetObj.webStr }
									rel='noopener noreferrer'
									target='_blank'
								>Visit their website<span className={ cssModObj.visHidSpa }> (opens { plaRecObj.namStr }’s site in a new tab)</span></a> // What: Button Base Anchor Solid Element. Why: The place's own site is where its full menu and news live. How: This opens it in a new tab that can't reach back to this one, saying so and naming the place to screen readers.


							) }

							{ plaRecObj.phoStr && ( // What: Call Button Check. Why: Only a place with a phone number can be called. How: This renders the call button when the place has a number.


								<a
									className={` ${ cssModObj.butBasAnc }   ${ plaDetObj.webStr ? cssModObj.butBasAncOutline : cssModObj.butBasAncSolid } `} // What: Call Button Class. Why: Calling is the main action only when the place has no site of its own to lead with. How: This outlines the button beside a website button, and fills it otherwise.

									href={ telHreFun( plaRecObj.phoStr ) }
								>Call { plaRecObj.phoStr }</a> // What: Button Base Anchor Element. Why: Calling ahead is one of the hero's main actions. How: This links to the number's tel: address, filled in the place's second accent, or outlined beside a website button.


							) }

							{ !plaDetObj.webStr && ( // What: Directions Button Check. Why: Beside a website and a call button, a third would crowd the hero, and the Visit section gives directions too. How: This renders the directions button only when the place has no site of its own.


								<a
									className={` ${ cssModObj.butBasAnc }   ${ plaRecObj.phoStr ? cssModObj.butBasAncOutline : cssModObj.butBasAncSolid } `} // What: Directions Button Class. Why: Directions are the hero's main action when there's no number to call. How: This outlines the button beside a call button, and fills it in the place's second accent when it stands alone.

									href={ mapHreFun( mapQueStr ) }
									rel='noopener noreferrer'
									target='_blank'
								>Directions<span className={ cssModObj.visHidSpa }> to { plaRecObj.namStr } (opens in a new tab)</span></a> // What: Button Base Anchor Element. Why: A visitor should get from the page to the road. How: This opens a map search for the address in a new tab that can't reach back to this one, saying so and naming the place to screen readers.


							) }


						</div>


					</div>


				</div>


			</section>



			<section
				id='menu' // What: Menu Section ID. Why: The bar's "Menu" link and a shared address jump here, so the ID shows in an address and keeps its plain name. How: The section link scrolls to it.

				className={ cssModObj.detMenSec }

				aria-labelledby='detMenHea'
			>{ /* What: Detail Menu Section Element. Why: The menu is what most visitors come for. How: This stacks the heading, the date the menu was read, and each part of the menu in the page's centered column, named by its heading. */ }


				<h2
					id='detMenHea'

					className={ cssModObj.secTitHea }
				>Menu</h2>{ /* What: Section Title Heading Element. Why: The section names itself. How: This shows "Menu", naming the section through its ID. */ }

				<p className={ cssModObj.menChePar }><SouTexCom souObj={ plaDetObj.souObj } texStr={ plaDetObj.menStr ?? `Menu and prices as of ${ plaDetObj.cheStr }. They change, so check with ${ plaRecObj.namStr } before you go.` } /></p>{ /* What: Menu Checked Paragraph Element. Why: Menus and prices change, and the page should say when its copy was read and where it came from. How: This gives the place's own line where it has one, and otherwise the month and year, in quiet text, linking the menu's source where the line names it. */ }

				{ plaDetObj.warStr && <p className={ cssModObj.menWarPar }>{ plaDetObj.warStr }</p> }{ /* What: Menu Warning Paragraph Element. Why: A place whose offerings change often has to tell visitors plainly to check before they go. How: This shows the place's warning in a tinted panel when it has one. */ }

				{ plaDetObj.menUrlStr && ( // What: Full Menu Link Check. Why: A place that keeps its menu on its own site should get the visit, not a copy here. How: This renders the link when the place has a menu page.


					<a
						className={` ${ cssModObj.butBasAnc }   ${ cssModObj.butBasAncSolid }   ${ cssModObj.menLinAnc } `}

						href={ plaDetObj.menUrlStr }
						rel='noopener noreferrer'
						target='_blank'
					>See their full menu{ menPdfBoo && ' (PDF)' }{ /* What: PDF Label. Why: A visitor should know before following the link that it opens a PDF. How: This adds the file type to the button's words when the menu is a PDF. */ }<span className={ cssModObj.visHidSpa }> (opens { plaRecObj.namStr }’s menu in a new tab)</span></a> // What: Menu Link Anchor Element. Why: The full menu lives on the place's own site. How: This opens that menu page in a new tab that can't reach back to this one.


				) }



				{ plaDetObj.menArr.map( ( menGroObj ) => ( // What: Menu Group Map. Why: Each part of the menu gets a block. How: This renders one group component per part, in the menu's order.


					<MenGroCom
						key={ menGroObj.namStr }

						menGroObj={ menGroObj }
						souObj={ plaDetObj.souObj }
					/> // What: Menu Group Component. Why: Each part of the menu renders the same way. How: This shows the part's name, note, and sections.


				))}


			</section>



			<section
				id='visit' // What: Visit Section ID. Why: The bar's "Visit" link and a shared address jump here, so the ID shows in an address and keeps its plain name. How: The section link scrolls to it.

				className={ cssModObj.detVisSec }

				aria-labelledby='detVisHea'
			>{ /* What: Detail Visit Section Element. Why: A visitor needs to know where the place is and when it's open. How: This stacks the heading above the two panels in the page's centered column, named by its heading. */ }


				<h2
					id='detVisHea'

					className={ cssModObj.secTitHea }
				>Visit</h2>{ /* What: Section Title Heading Element. Why: The section names itself. How: This shows "Visit", naming the section through its ID. */ }



				<div className={ cssModObj.visGriDiv }>{ /* What: Visit Grid Div Element. Why: Where the place is and when it's open read as two panels. How: This sets them side by side above 960px wide and one above the other at 960px and below. */ }


					<div className={ cssModObj.visPanDiv }>{ /* What: Visit Panel Div Element. Why: The map, the address, and the ways there read as one panel. How: This sets a titled band over the panel's body, on a white panel edged in the place's main color. */ }


						<h3 className={ cssModObj.panTitHea }>{ /* What: Panel Title Heading Element. Why: The panel says what it holds, in the place's main color. How: This titles it "Find it" beside a map pin, in white on the band. */ }


							<svg
								className={ cssModObj.panIcoSvg }

								viewBox='0 0 24 24'

								aria-hidden='true'
							>{ /* What: Panel Icon SVG Element. Why: A map pin says at a glance that the panel is about where the place is. How: This draws the pin, hidden from screen readers as decoration. */ }


								<path d='M12 22s7-7.6 7-13a7 7 0 0 0-14 0c0 5.4 7 13 7 13zm0-10.2a2.8 2.8 0 1 1 0-5.6 2.8 2.8 0 0 1 0 5.6z' />{ /* What: Icon Pin Path Element. Why: The icon is a map pin. How: This draws the pin's teardrop with a round hole in its head. */ }


							</svg>

							Find it

							<span className={ cssModObj.panNamSpa }>{ plaRecObj.namStr }</span>{ /* What: Panel Name Span Element. Why: The band should say whose panel it is, the way a sign does. How: This shows the place's name at the band's end, at the title's size. */ }


						</h3>



						<div className={ cssModObj.panBodDiv }>{ /* What: Panel Body Div Element. Why: The panel's content sits under its band. How: This stacks the map, the address, and the buttons. */ }


							<iframe
								ref={ mapIfrRef }

								className={ cssModObj.visMapIfr }

								loading='lazy'
								referrerPolicy='no-referrer-when-downgrade'
								src={ mapLoaBoo ? mapUrlStr : undefined } // What: Map Source. Why: The map shouldn't compete with the hero's photo for the connection. How: This gives the frame its address once the page has loaded and the frame nears the screen, and none before.

								tabIndex={ mapRdyBoo ? undefined : -1 } // What: Map Tab-Index. Why: An empty frame has nothing for a keyboard user, and Tab landing in a frame whose map is still arriving can be held there for a press. How: This keeps the frame out of the Tab order until its map has loaded.
								title={ `Map showing ${ plaRecObj.namStr }` }

								onLoad={ () => { if ( mapLoaBoo ) setMapRdyBoo( true ); } } // What: Map Load Handler. Why: The frame also reports loading its blank page before it has an address. How: This marks the map ready only for a load that comes after its address is set.
							/>{ /* What: Visit Map Iframe Element. Why: A map shows where the place sits better than an address alone. How: This embeds Google's map of the place, loaded once the page has and as it nears the screen, sending Google the page's address as its embed asks, and titled for screen readers. */ }

							<address className={ cssModObj.visAdrAdd }>{ adrObj.strStr && <>{ adrObj.strStr }<br /></> }{ adrObj.locStr }, { adrObj.regStr } { adrObj.posStr }</address>{ /* What: Visit Address Address Element. Why: The address is the place's contact detail. How: This shows the street on one line, where the place gives one, and the town, state, and ZIP code on the next. */ }



							<div className={ cssModObj.panActDiv }>{ /* What: Panel Actions Div Element. Why: Directions and a call are the two things a visitor does from here. How: This sets the buttons in a row that wraps. */ }


								<a
									className={` ${ cssModObj.butBasAnc }   ${ cssModObj.butBasAncSolid } `}

									href={ mapHreFun( mapQueStr ) }
									rel='noopener noreferrer'
									target='_blank'
								>Get directions<span className={ cssModObj.visHidSpa }> to { plaRecObj.namStr } (opens in a new tab)</span></a>{ /* What: Button Base Anchor Solid Element. Why: The way there is the panel's main action. How: This opens a map search for the address in a new tab that can't reach back to this one, saying so and naming the place to screen readers. */ }

								{ plaRecObj.phoStr && ( // What: Call Button Check. Why: Only a place with a phone number can be called. How: This renders the call button when the place has a number.


									<a
										className={` ${ cssModObj.butBasAnc }   ${ cssModObj.butBasAncGhost } `}

										href={ telHreFun( plaRecObj.phoStr ) }

										aria-label={ `Call ${ plaRecObj.namStr } at ${ plaRecObj.phoStr }` } // What: Call Label. Why: The button's word alone doesn't say whom it calls. How: This names the place and the number.
									>Call</a> // What: Button Base Anchor Ghost Element. Why: A visitor may want to call for the way or to check the place is open. How: This links to the number's tel: address, set as an outlined button.


								) }


							</div>


						</div>


					</div>



					<div className={ cssModObj.visPanDiv }>{ /* What: Visit Panel Div Element. Why: The hours read as one panel. How: This sets a titled band over the panel's body, on a white panel edged in the place's main color. */ }


						<h3 className={ cssModObj.panTitHea }>{ /* What: Panel Title Heading Element. Why: The panel says what it holds, in the place's main color. How: This titles it "Hours" beside a clock, in white on the band. */ }


							<svg
								className={ cssModObj.panIcoSvg }

								viewBox='0 0 24 24'

								aria-hidden='true'
							>{ /* What: Panel Icon SVG Element. Why: A clock says at a glance that the panel is about when the place is open. How: This draws the clock, hidden from screen readers as decoration. */ }


								<path d='M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 4.5v5.1l3.6 2.1-1 1.7L11 12.7V6.5z' />{ /* What: Icon Clock Path Element. Why: The icon is a clock. How: This draws a disc with its two hands cut out. */ }


							</svg>

							Hours

							<span className={ cssModObj.panNamSpa }>{ plaRecObj.namStr }</span>{ /* What: Panel Name Span Element. Why: The band should say whose panel it is, the way a sign does. How: This shows the place's name at the band's end, at the title's size. */ }


						</h3>



						<div className={ cssModObj.panBodDiv }>{ /* What: Panel Body Div Element. Why: The panel's content sits under its band. How: This stacks the week's hours above any notice. */ }


							{ setHouBoo && ( // What: Set Hours Check. Why: A place with no set hours has no week to list. How: This renders the week's hours only when the place has some.


								<dl className={ cssModObj.houLisDes }>{ /* What: Hours List Description Element. Why: Hours pair days with times. How: This lists each day of the week beside its times, marking today's. */ }


									{ weeRowArr.map( ( weeRowObj ) => ( // What: Week Row Map. Why: Each day of the week gets a row. How: This renders one row per day, Monday first.


										<div
											key={ weeRowObj.dayStr }

											className={ cssModObj.houRowDiv }

											data-hours-row-closed={ weeRowObj.timStr === 'Closed' || undefined } // What: Hours Row Closed Flag. Why: A closed day reads quieter than an open one. How: This marks the row while the place is closed that day, and is left off otherwise.
											data-hours-row-today={ weeRowObj.dayStr === todNamStr || undefined } // What: Hours Row Today Flag. Why: Today's hours are the ones a visitor wants first. How: This marks the row for the visitor's own day of the week, and is left off the others.
										>{ /* What: Hours Row Div Element. Why: A day and its times read as one line. How: This sets the day on the left and the times on the right, tinted on today's row. */ }


											<dt className={ cssModObj.houDayTer }>{ weeRowObj.dayStr }{ weeRowObj.dayStr === todNamStr && <span className={ cssModObj.houTodSpa }>Today</span> }</dt>{ /* What: Hours Day Term Element. Why: The row says which day it covers. How: This shows the day in bold, with a small "Today" tag on the visitor's own day. */ }

											<dd className={ cssModObj.houTimDet }>{ weeRowObj.timStr }</dd>{ /* What: Hours Time Details Element. Why: The row says when the place is open that day. How: This shows the day's times, or "Closed". */ }


										</div>


									))}


								</dl>


							) }



							{ plaDetObj.houStr && <p className={` ${ cssModObj.houSouPar }   ${ setHouBoo ? '' : cssModObj.houSouParAlone } `}>{ plaDetObj.houStr }</p> }{ /* What: Hours Source Paragraph Element. Why: Hours copied from a place's own site should say where they came from, since the place may change them first. How: This shows the place's source line under the week's hours when it has one, or alone, saying to call ahead, for a place with no set hours. */ }



							{ plaDetObj.notObj && ( // What: Notice Check. Why: Only some places have posted temporary hours. How: This renders the notice when the place has one.


								<div className={ cssModObj.houNotDiv }>{ /* What: Hours Notice Div Element. Why: Temporary hours have to stand out beside the regular ones. How: This stacks the notice's title, rows, and source on a tinted panel. */ }


									<h4 className={ cssModObj.notTitHea }>{ plaDetObj.notObj.titStr }</h4>{ /* What: Notice Title Heading Element. Why: The notice says what it's about. How: This shows its title. */ }



									<dl className={ cssModObj.notLisDes }>{ /* What: Notice List Description Element. Why: The notice pairs dates with what happens then. How: This sets each date beside its change. */ }


										{ plaDetObj.notObj.rowArr.map( ( notRowObj ) => ( // What: Notice Row Map. Why: Each dated change gets a row. How: This renders one row per change.


											<div
												key={ notRowObj.labStr }

												className={ cssModObj.notRowDiv }
											>{ /* What: Notice Row Div Element. Why: A date and its change read as one line. How: This sets the date on the left and the change on the right. */ }


												<dt className={ cssModObj.notDayTer }>{ notRowObj.labStr }</dt>{ /* What: Notice Day Term Element. Why: The row says which date it covers. How: This shows the date in bold. */ }

												<dd className={ cssModObj.notTexDet }>{ notRowObj.texStr }</dd>{ /* What: Notice Text Details Element. Why: The row says what happens then. How: This shows the change. */ }


											</div>


										))}


									</dl>



									<p className={ cssModObj.notSouPar }>{ plaDetObj.notObj.souStr }</p>{ /* What: Notice Source Paragraph Element. Why: A visitor should know where the notice came from and how old it is. How: This shows its source in small quiet text. */ }


								</div>


							) }


						</div>


					</div>


				</div>


			</section>



			<section
				id='about' // What: About Section ID. Why: The bar's "About" link and a shared address jump here, so the ID shows in an address and keeps its plain name. How: The section link scrolls to it.

				className={ cssModObj.detAboSec }

				aria-labelledby='detAboHea'
			>{ /* What: Detail About Section Element. Why: The page ends with the place's story and the ways onward, on a band of its own. How: This spreads a pale band across the page, named by its heading. */ }


				<div className={ cssModObj.aboInnDiv }>{ /* What: About Inner Div Element. Why: The band's content sits in the page's centered column. How: This sets the logo beside the text above 640px wide and over it at 640px and below. */ }


					{ plaImaObj?.logUrlStr && ( // What: Logo Check. Why: Only some places have a logo. How: This renders the logo when the place has one.


						<img
							className={` ${ cssModObj.aboLogIma }   ${ widLogBoo ? cssModObj.aboLogImaWide : '' }   ${ plaImaObj.logTilBoo ? cssModObj.aboLogImaTile : '' } `}

							height={ plaImaObj.logHeiNum } // What: Logo Image Height. Why: The page shouldn't shift while the logo loads. How: This gives the logo's own height, which keeps its shape.
							loading='lazy'
							sizes={ plaImaObj.logSetStr && '(max-width: 960px) 138px, 242px' } // What: Logo Sizes. Why: A browser choosing between copies needs to know how wide the badge is. How: This gives its width on each screen, only for a logo that has copies.
							src={ plaImaObj.logUrlStr }
							srcSet={ plaImaObj.logSetStr }
							width={ plaImaObj.logWidNum } // What: Logo Image Width. Why: The page shouldn't shift while the logo loads. How: This gives the logo's own width, which keeps its shape.

							alt='' // What: Logo Image Alt. Why: The hero's logo already names itself, and the heading beside this one names the place. How: This leaves the second logo unannounced, as decoration.
						/> // What: About Logo Image Element. Why: The place's logo fills out its story. How: This shows the logo large beside the text, in the same shape as the hero's, loaded only as it nears the screen.


					) }



					<div className={ cssModObj.aboTexDiv }>{ /* What: About Text Div Element. Why: The heading, the story, and the links read as one block. How: This stacks them. */ }


						<h2
							id='detAboHea'

							className={ cssModObj.secTitHea }
						>About { plaRecObj.namStr }</h2>{ /* What: Section Title Heading Element. Why: The section names itself and the place. How: This shows "About" and the place's name, naming the section through its ID. */ }

						{ plaDetObj.aboArr.map( ( aboTexStr ) => <p key={ aboTexStr }>{ aboTexStr }</p> ) }{ /* What: About Text Paragraph Element. Why: The place's story reads as a few short paragraphs. How: This renders one paragraph per entry of the place's About text. */ }



						<div className={ cssModObj.aboLinDiv }>{ /* What: About Links Div Element. Why: The page ends with the way back to the guide and the way in for the place's owner. How: This sets the two links in a row that wraps. */ }


							<Link
								className={ cssModObj.aboLinAnc }

								to='/places'
							>Every place to eat<span className={ cssModObj.linArrSpa } aria-hidden='true'>→</span></Link>{ /* What: About Link Anchor Link. Why: A visitor may want to see the other places around the lake. How: This routes to the listing, with an arrow that nudges on hover. */ }

							<Link
								className={ cssModObj.aboLinAnc }

								to={ `/contact?reason=update&place=${ encodeURIComponent( plaRecObj.namStr ) }` } // What: Owner Update Address. Why: An owner who spots a mistake should land on a form that already knows the place. How: This names updating a listing as the reason and fills in the place's name.
							>Own this place? Update its page<span className={ cssModObj.linArrSpa } aria-hidden='true'>→</span></Link>{ /* What: About Link Anchor Link. Why: Owners are the guide's other audience, and each page should offer them the way in. How: This routes to the Contact page with updating chosen and the place named. */ }


						</div>


					</div>


				</div>


			</section>


		</div>


	);


}

// #endregion DetBodCom



// #region PlaDetCom

/**
 * PlaDetCom = Place Detail Component
 *
 * @summary
 * Renders the page for the place the address names. A place with a page
 * shows its body, once its detail, a file of its own, has loaded, which
 * suspends the page the first time; any other slug shows the 404 page, with
 * its own title and noindex tag, since the address names a page the site
 * doesn't have.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props - This component does not use any props.
 *
 * @returns The place's page, or the 404 page.
 *
 * @example
 * ```tsx
 * PlaDetCom() // => <PlaDetCom />
 * ```
 *
*/

function PlaDetCom () : React.JSX.Element {


	const { plaRecObj } = usePlaPagFun(); // What: Place Record Object. Why: The page shows the place its address names. How: This reads that place's listing record, or undefined when the slug has no page.



	if ( !plaRecObj ) return <NotFouCom />; // What: No Page Guard. Why: An address for a place with no page names a page the site doesn't have. How: This shows the 404 page in its place.



	const plaDetObj = use( detLodFun( plaRecObj.sluStr ) ); // What: Place Detail Object. Why: The page shows everything its place's detail holds, which loads as a file of its own. How: This reads the detail, waiting for it the first time, which keeps the previous page on screen meanwhile.



	return (


		<DetBodCom
			plaDetObj={ plaDetObj }
			plaRecObj={ plaRecObj }
		/>


	);


}

// #endregion PlaDetCom

// #endregion Components



// #region Exports

export { PlaDetCom }; // What: Named Export. Why: The app root renders the page at each place's address. How: This exports PlaDetCom.

// #endregion Exports


