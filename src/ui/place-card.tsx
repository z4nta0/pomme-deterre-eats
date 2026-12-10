


// #region Imports

import cssModObj from './place-card.module.css'; // What: CSS Module Object. Why: The card is styled in its own module, whose class names Vite hashes. How: Each class an element carries is read from this object.


import { imaLooFun } from './place-images.ts';        // What: Images Lookup Function. Why: A place with a page of its own shows its logo on its card. How: This finds the logo by the place's slug.
import { Link      } from 'react-router';             // What: Link. Why: The card's links to the guide's own pages move without a full page load. How: This renders each as a router link.
import { mapHreFun } from '../utils/links.ts';        // What: Map Hypertext-Reference Function. Why: The card's directions link opens a map search. How: This builds that search's address.
import { MapPinCom } from './map-pin.tsx';            // What: Map Pin Component. Why: The card's town is marked with a pin, as on a map. How: This draws the small pin before it.
import { mapQueFun } from '../core/places.ts';        // What: Map Query Function. Why: The card's directions link should open the place's own map listing. How: This builds the search text from the place's map name and address.
import { sliLooFun } from '../core/place-details.ts'; // What: Slim Lookup Function. Why: A place with a page of its own gets a link to it and wears its colors. How: The card looks the place's slug up to see whether it has one.
import { telHreFun } from '../utils/links.ts';        // What: Telephone Hypertext-Reference Function. Why: A tap on the card's number should call it. How: This builds the tel: address from the place's phone number.
import { theStyFun } from './place-theme.ts';         // What: Theme Style Function. Why: A place with a page of its own wears its colors on its card too. How: This builds the style that applies them.
import { useEffect } from 'react';                    // What: Use Effect. Why: Pressing "How far from me?" replaces the button with the distance, and focus mustn't fall to the page. How: This moves focus to the distance once it shows.
import { useRef    } from 'react';                    // What: Use Ref. Why: The card remembers it was pressed and reaches its distance line. How: This holds the press flag and the line.


import type { PlaRecTyp } from '../core/places.ts'; // What: Place Record Type. Why: The card shows one place's record. How: This types the card's one prop.

// #endregion Imports



/**
 * place-card.tsx = Place Card
 *
 * @summary
 * The card that shows one place to eat, on the home page's picks and in the
 * listing: its town and kinds, its name, a sentence about it, a note when it
 * opens only in the warm months, its address, and the ways to reach it (its
 * phone, directions, and its own site or page), led by a link to its page in
 * the guide where it has one, with a quiet link for its owner to send changes.
 * A place with a page gets a card like a small copy of it: its logo, name,
 * town, and kinds on a band in its main color, its text and buttons in its
 * colors, and the whole card opening its page. A detail the place's record
 * doesn't have is left off the card rather than shown empty.
 *
 * Sections:
 *  - Helpers
 *  - Components
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Helpers

const webLabFun = ( webUrlStr : string ) => webUrlStr.includes( 'facebook.com' ) ? 'Facebook page' : 'Website'; // What: Website Label Function. Why: Many places have only a Facebook page, and the link should say where it goes. How: This names a facebook.com address as a Facebook page and anything else as a website.

// #endregion Helpers



// #region Components

type PccProTyp = { disMilNum? : number, heaLevNum : 2 | 3, onAskFun? : () => void, plaRecObj : PlaRecTyp }; // What: Place-Card-Component Props Type. Why: A card shows one place, its name a heading at whatever level follows the page's own headings, and how far away it is once the listing has a starting point. How: This types the distance in miles, left out with no starting point, the heading level, and the place's record.

// #region PlaCarCom

/**
 * PlaCarCom = Place Card Component
 *
 * @summary
 * Renders one place's card from its record. The ways to reach it show only
 * the details the record has: a call link when it has a phone number, a
 * directions link when it has an address, and a link to its own site or
 * page when it has one, those two opening in a new tab that can't reach
 * back to this one, each saying so to screen readers along with the place's
 * name, so every link reads apart from the other cards' links. The owner
 * link opens the Contact page with updating a listing chosen and the
 * place's name filled in. Given a distance, the card says how far away the
 * place is, beside a map pin, above its address; given no distance but an
 * ask function, it offers "How far from me?" in the same spot, at the same
 * height, so the card keeps its size as one replaces the other. Once a press
 * on it brings the distance, focus moves to the distance line, unless focus
 * has moved to another control meanwhile.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props.disMilNum - Distance Miles Number: How far the place is from
 *                          the listing's starting point, in miles, or left
 *                          out to show no distance.
 * @param props.heaLevNum - Heading Level Number: 2 where the card sits right
 *                          under the page's h1, 3 where a section's h2 leads
 *                          it.
 * @param props.onAskFun  - On Ask Function: Asks for the visitor's position,
 *                          or left out to offer no "How far from me?".
 * @param props.plaRecObj - Place Record Object: The place to show, one row of
 *                          {@link PLA_REC_ARR}.
 *
 * @returns The card's article element.
 *
 * @example
 * ```tsx
 * PlaCarCom({ disMilNum: 4.9, heaLevNum: 2, ... }) // => <PlaCarCom />
 * ```
 *
*/

function PlaCarCom ( { disMilNum, heaLevNum, onAskFun, plaRecObj } : PccProTyp ) : React.JSX.Element {


	const plaSliObj = sliLooFun( plaRecObj.sluStr ); // What: Place Slim Object. Why: A place with a page of its own gets a link to it and wears its colors. How: This looks the place's colors and Facebook page up by its slug, or is undefined.
	const plaImaObj = imaLooFun( plaRecObj.sluStr ); // What: Place Images Object. Why: A place with a page of its own shows its logo on its card. How: This looks the place's images up by its slug, or is undefined.

	const facUrlStr = plaSliObj?.facStr === plaRecObj.webStr ? undefined : plaSliObj?.facStr; // What: Facebook URL String. Why: A place with a website of its own often has a Facebook page too, which its card should offer beside the site. How: This takes the Facebook page from the place's detail, unless the listing's own link is already that page.
	const theStyObj = plaSliObj ? theStyFun( plaSliObj.theObj ) : undefined;                  // What: Theme Style Object. Why: The card of a place with a page should look like a small copy of it. How: This builds the style from the place's colors, or is undefined for a place without a page.

	const CarNamTag = heaLevNum === 2 ? 'h2' : 'h3'; // What: Card Name Tag. Why: The card's name has to follow the page's own heading order. How: This picks the h2 or h3 tag the name renders as.

	const disParRef = useRef< HTMLParagraphElement >( null ); // What: Distance Paragraph Reference. Why: Focus moves to the distance once a press brings it. How: This attaches to the distance line.
	const focPenRef = useRef( false );                        // What: Focus Pending Reference. Why: Only the card whose button was pressed should take focus. How: This is true from the press until the distance shows.



	useEffect( () => { // What: Distance Focus Effect. Why: The pressed button leaves the page as its distance arrives, and focus mustn't fall to the page with it. How: Once the distance shows on a card whose button was pressed, this clears the flag and focuses the distance line, unless focus has gone to another control.


		if ( disMilNum === undefined || !focPenRef.current ) return; // What: Pending Guard. Why: Only a distance this card's press asked for should take focus. How: This stops while there's no distance or no press.



		focPenRef.current = false; // What: Focus Pending Clear. Why: The press has been answered. How: This lowers the flag.


		if ( document.activeElement === null || document.activeElement === document.body ) disParRef.current?.focus(); // What: Distance Focus Call. Why: Focus fell to the page when the button left, and the visitor should land on what replaced it. How: This focuses the distance line only when nothing else has focus.


	}, [ disMilNum ] ); // What: Effect Dependency Array. Why: Focus moves when the distance arrives. How: disMilNum changing from undefined to miles is that moment.



	return (


		<article
			className={` ${ cssModObj.plaCarArt }   ${ plaSliObj ? cssModObj.plaCarArtThemed : '' } `}

			style={ theStyObj }
		>{ /* What: Place Card Article Element. Why: Each place reads as a card of its own. How: This stacks the card's top and body on a white panel that lifts on hover. A place with a page of its own wears its colors here, like a small copy of that page, and the whole card opens the page. */ }


			<div className={ cssModObj.carTopDiv }>{ /* What: Card Top Div Element. Why: The card opens with where the place is, what it serves, and what it's called. How: This sets the town and kinds across the top, then the place's logo, where it has one, beside its name, on a band in the place's main color when the place has a page. */ }


				<p className={ cssModObj.carMetPar }>{ /* What: Card Meta Paragraph Element. Why: A visitor scans first for where a place is and what it serves. How: This sets the pin, the town, and the kinds in one line across the card's top. */ }


					{ !plaSliObj && <MapPinCom sizStr='small' /> }{ /* What: Map Pin Component. Why: The town is marked with a pin, as on a map, except on a card whose logo already brands it. How: This draws the small pin with its coral dot for a place without a page. */ }



					<span>{ /* What: Card Meta Span Element. Why: The town and the kinds read as one line, which may wrap only between its pieces. How: This holds the town and the place's tags, each a piece of its own. */ }


						{ [ plaRecObj.towStr, ...plaRecObj.tagArr ].map( ( metIteStr, metIndNum, metIteArr ) => ( // What: Meta Item Map. Why: A wrapped line should break after a middle dot, never inside a town or kind such as "Fried Chicken". How: This renders the town and each tag as its own piece, a middle dot ending every piece but the last.


							<span
								key={ metIteStr }

								className={ cssModObj.carIteSpa }
							>{ metIteStr }{ metIndNum < metIteArr.length - 1 ? ' · ' : '' }</span> // What: Card Item Span Element. Why: A town or kind with a space or hyphen in it should stay whole on one line, and the label's text should still read with a space after each dot. How: This holds one piece and its trailing middle dot and space, which the stylesheet keeps from breaking and which isn't drawn at the piece's end.


						))}


					</span>


				</p>



				{ plaSliObj && plaImaObj?.losUrlStr && ( // What: Logo Check. Why: Only a place with a page and a logo shows one. How: This renders the logo when the guide holds one for the place.


					<img
						className={` ${ cssModObj.carLogIma }   ${ ( plaImaObj.logWidNum ?? 0 ) > ( plaImaObj.logHeiNum ?? 0 ) ? cssModObj.carLogImaWide : '' }   ${ plaImaObj.logTilBoo ? cssModObj.carLogImaTile : '' } `} // What: Card Logo Class. Why: A logo wider than it's tall, or a square tile, would be cut off by a round badge. How: This adds the sign shape when the logo is wider than its height, and the tile shape for a tile.

						height={ plaImaObj.logHeiNum } // What: Intrinsic Size. Why: The card shouldn't shift while the logo loads. How: This gives the logo's own height, which keeps its shape.
						loading='lazy'
						sizes={ plaImaObj.losSetStr && '55px' } // What: Logo Sizes. Why: A browser choosing between copies needs to know how wide the badge is. How: This gives its width inside its ring, only for a logo that has copies.
						src={ plaImaObj.losUrlStr }
						srcSet={ plaImaObj.losSetStr }
						width={ plaImaObj.logWidNum } // What: Intrinsic Size. Why: The card shouldn't shift while the logo loads. How: This gives the logo's own width, which keeps its shape.

						alt='' // What: Empty Alternative Text. Why: The logo only repeats the name beside it. How: This hides it from screen readers as decoration.
					/> // What: Card Logo Image Element. Why: The place's logo brands its card as it brands its page. How: This shows the small copy as a round badge, a sign with rounded corners when it's wider than it's tall, or a square with rounded corners for a tile, loaded only as it nears the screen.


				) }

				<CarNamTag className={ cssModObj.carNamHea }>{ plaRecObj.namStr }</CarNamTag>{ /* What: Card Name Heading Element. Why: The place's name is what the card is about. How: This shows it as the card's heading, at the level its props name. */ }


			</div>



			<div className={ cssModObj.carBodDiv }>{ /* What: Card Body Div Element. Why: The rest of what the card says sits under its top. How: This stacks the description, any seasonal note, any distance, the address, the links, and the owner link. */ }


				<p className={ cssModObj.carDesPar }>{ plaRecObj.desStr }</p>{ /* What: Card Description Paragraph Element. Why: A sentence says what the place is like. How: This shows the record's description. */ }

				{ plaRecObj.seaBoo && <p className={ cssModObj.carSeaPar }>Open in the warm months</p> }{ /* What: Card Seasonal Paragraph Element. Why: A visitor shouldn't drive out to a place closed for the season. How: This shows a small note only when the record says the place is seasonal. */ }



				{ disMilNum !== undefined && ( // What: Distance Check. Why: A distance only means something once there's a starting point. How: This renders the line when the card is given a distance.


					<p
						ref={ disParRef }

						className={ cssModObj.carDisPar }

						tabIndex={ -1 }
					>{ /* What: Card Distance Paragraph Element. Why: A visitor choosing where to eat weighs how far each place is. How: This sets a small map pin beside the miles, under a tenth of a mile shown as such, focusable by script alone so a press on "How far from me?" can land here. */ }


						<MapPinCom sizStr='small' />{ /* What: Map Pin Component. Why: The distance reads as a place on a map. How: This draws the small pin, hidden from screen readers. */ }



						{ disMilNum < 0.1 ? 'Under 0.1 miles away' : `${ disMilNum.toFixed( 1 ) } miles away` }{ /* What: Distance Text. Why: A tenth of a mile is as close as the distances are measured. How: This shows the miles to one decimal place, or says it's under a tenth. */ }


					</p>


				) }



				{ disMilNum === undefined && onAskFun && ( // What: Ask Check. Why: A card with no distance can offer to measure one, where the page allows it. How: This renders the button when the card has no distance and is given an ask function.


					<button
						className={ cssModObj.carDisBut }

						type='button'

						onClick={ () => { // What: On Click. Why: The press asks for the position, and the distance that answers it should take focus. How: This raises the card's focus flag, then asks.


							focPenRef.current = true; // What: Focus Pending Assignment. Why: This card's distance should take focus when it arrives. How: This raises the flag the focus effect reads.


							onAskFun(); // What: Ask Call. Why: The distance needs the visitor's position. How: This asks for it.


						} }
					>{ /* What: Card Distance Button Element. Why: A visitor should be able to see how far each place is from them without hunting for the "From" menu. How: This sets a small map pin beside "How far from me?" where the distance will show, at the distance line's height, asking for the visitor's position when pressed. */ }


						<MapPinCom sizStr='small' />{ /* What: Map Pin Component. Why: The button reads as the distance it will become. How: This draws the small pin, hidden from screen readers. */ }



						How far from me?


					</button>


				) }



				{ plaRecObj.addStr && <p className={ cssModObj.carAddPar }>{ plaRecObj.addStr }</p> }{ /* What: Card Address Paragraph Element. Why: A visitor needs to know where the place is. How: This shows the street address only when the record has one. */ }


				<ul className={ cssModObj.carActUno }>{ /* What: Card Actions Unordered Element. Why: The ways to reach a place are a short list of links. How: This sets them in a row that wraps, showing only the ones the record has details for. */ }


					{ plaSliObj && ( // What: Page Item Check. Why: Only a place with a page of its own in the guide can link to it. How: This renders the link when the place has a detail.


						<li>{ /* What: Card Page Item Element. Why: The page link is one item of the list. How: This holds it. */ }


							<Link
								className={` ${ cssModObj.carActAnc }   ${ cssModObj.carActAncPage } `}

								to={ `/places/${ plaRecObj.sluStr }` }
							>Menu and hours<span className={ cssModObj.visHidSpa }> for { plaRecObj.namStr }</span></Link>{ /* What: Card Action Anchor Page Link. Why: A place's own page holds its menu, hours, and more, and the whole card should open it. How: Its click area covers the card, under the card's other links. This routes to the page, naming the place to screen readers so the link reads apart from the other cards'. */ }


						</li>


					) }

					{ plaRecObj.phoStr && ( // What: Phone Item Check. Why: Only a place with a phone number can be called. How: This renders the call link when the record has a number.


						<li>{ /* What: Card Phone Item Element. Why: The call link is one item of the list. How: This holds it. */ }


							<a
								className={ cssModObj.carActAnc }

								href={ telHreFun( plaRecObj.phoStr ) }

								aria-label={ `Call ${ plaRecObj.namStr } at ${ plaRecObj.phoStr }` } // What: Call Label. Why: The visible number alone doesn't say which place it calls. How: This names the place and the number for screen readers.
							>{ plaRecObj.phoStr }</a>{ /* What: Card Action Anchor Element. Why: A tap on the number should call the place. How: This links the number to a tel: address. */ }


						</li>


					) }


					{ plaRecObj.addStr && ( // What: Directions Item Check. Why: Only a place with an address can be mapped. How: This renders the directions link when the record has an address.


						<li>{ /* What: Card Directions Item Element. Why: The directions link is one item of the list. How: This holds it. */ }


							<a
								className={ cssModObj.carActAnc }

								href={ mapHreFun( mapQueFun( plaRecObj, plaRecObj.addStr ) ) }
								rel='noopener noreferrer'
								target='_blank'
							>Directions<span className={ cssModObj.visHidSpa }> to { plaRecObj.namStr } (opens in a new tab)</span></a>{ /* What: Card Action Anchor Element. Why: A visitor should get from the card to the road. How: This opens the address in Google Maps in a new tab, its hidden note naming the place and the new tab for screen readers. */ }


						</li>


					) }


					{ plaRecObj.webStr && ( // What: Website Item Check. Why: Only a place with a site or page can link to it. How: This renders the link when the record has an address for one.


						<li>{ /* What: Card Website Item Element. Why: The website link is one item of the list. How: This holds it. */ }


							<a
								className={ cssModObj.carActAnc }

								href={ plaRecObj.webStr }
								rel='noopener noreferrer'
								target='_blank'
							>{ webLabFun( plaRecObj.webStr ) }<span className={ cssModObj.visHidSpa }> for { plaRecObj.namStr } (opens in a new tab)</span></a>{ /* What: Card Action Anchor Element. Why: A place's own site or page has its latest news. How: This opens it in a new tab, labelled a website or a Facebook page, its hidden note naming the place and the new tab for screen readers. */ }


						</li>


					) }


					{ facUrlStr && ( // What: Facebook Item Check. Why: Only a place whose detail names a Facebook page apart from its listing's link has one to add. How: This renders the link when the card has a second page to offer.


						<li>{ /* What: Card Facebook Item Element. Why: The Facebook link is one item of the list. How: This holds it. */ }


							<a
								className={ cssModObj.carActAnc }

								href={ facUrlStr }
								rel='noopener noreferrer'
								target='_blank'
							>Facebook page<span className={ cssModObj.visHidSpa }> for { plaRecObj.namStr } (opens in a new tab)</span></a>{ /* What: Card Action Anchor Element. Why: A place's Facebook page posts its specials and changes in hours. How: This opens it in a new tab, its hidden note naming the place and the new tab for screen readers. */ }


						</li>


					) }


				</ul>



				<Link
					className={ cssModObj.carOwnAnc }

					to={ `/contact?reason=update&place=${ encodeURIComponent( plaRecObj.namStr ) }` } // What: Owner Update Address. Why: An owner who spots a mistake should land on a form that already knows the place. How: This names the update reason and the place's name in the query, which the Contact page reads.
				>Own this place? Update its listing<span className={ cssModObj.visHidSpa }>: { plaRecObj.namStr }</span></Link>{ /* What: Card Owner Anchor Link. Why: Owners are the guide's other audience, and each card is where they'd notice a change to make. How: This routes to the Contact page with the update chosen, its hidden note naming the place so every card's link reads apart. */ }


			</div>


		</article>


	);


}

// #endregion PlaCarCom

// #endregion Components



// #region Exports

export { PlaCarCom }; // What: Named Export. Why: The home page's picks and the listing show places as cards. How: This exports PlaCarCom.

// #endregion Exports


