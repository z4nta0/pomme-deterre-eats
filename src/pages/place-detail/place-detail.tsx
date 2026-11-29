


// #region Imports

import cssModObj from './place-detail.module.css';                 // What: CSS Module Object. Why: The page is styled in its own module, whose class names Vite hashes. How: Each class an element carries is read from this object.
import tffFroUrl from '../../assets/places/254-cafe-front.webp';   // What: Two-Five-Four Front URL. Why: 254 Cafe's hero shows a photo of its front. How: Vite resolves this to the photo's hashed address.
import tffLogUrl from '../../assets/places/254-cafe-logo.webp';    // What: Two-Five-Four Logo URL. Why: 254 Cafe's hero shows its logo. How: Vite resolves this to the logo's hashed address.


import { Link         } from 'react-router';                  // What: Link. Why: The page's links to the guide's own pages move without a full page load. How: This renders each as a router link.
import { mapHreFun    } from '../../utils/links.ts';          // What: Map Hypertext-Reference Function. Why: The directions buttons open a map search. How: This builds that search's address from the place's address.
import { NotFouCom    } from '../not-found/not-found.tsx';    // What: Not Found Component. Why: An address for a place with no page shouldn't show an empty one. How: The page renders the 404 page in its place.
import { telHreFun    } from '../../utils/links.ts';          // What: Telephone Hypertext-Reference Function. Why: A tap on the place's number should call it. How: This builds the tel: address from the number.
import { useEffect    } from 'react';                         // What: Use Effect. Why: The page handles a section's hash once it has rendered. How: This runs the hash arrival effect.
import { useLocation  } from 'react-router';                  // What: Use Location. Why: The page needs the hash a section link's address arrived with. How: This reads the current location.
import { useNavigate  } from 'react-router';                  // What: Use Navigate. Why: The hash should leave the address once the page has scrolled to it. How: This returns the router's navigate function.
import { usePagDesFun } from '../../ui/page-description.ts';  // What: Use Page Description Function. Why: Each place's page has its own search description. How: This swaps index.html's description tag while the page shows.
import { usePlaDetFun } from '../../ui/place-theme.ts';       // What: Use Place Detail Function. Why: The page shows the place its address names. How: This hands back that place's detail and listing record, or neither.


import type { MenGroTyp } from '../../core/place-details.ts'; // What: Menu Group Type. Why: The menu renders one part at a time. How: This types the part a menu group component shows.
import type { PlaDetTyp } from '../../core/place-details.ts'; // What: Place Detail Type. Why: The page's body shows one place's detail. How: This types that prop.
import type { PlaRecTyp } from '../../core/places.ts';        // What: Place Record Type. Why: The page's body also shows the place's listing record. How: This types that prop.

// #endregion Imports



/**
 * place-detail.tsx = Place Detail Page
 *
 * @summary
 * A place's own page, at /places/ and its slug: a hero with its name, kinds,
 * address, phone, links, logo, and a photo of its front, then its menu, a
 * Visit section with its address, directions, and hours, and an About section.
 * The page wears the place's colors, which the app root sets, and carries its
 * own title, description, canonical link, and structured data. A slug with no
 * page shows the 404 page.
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

type PlaImaTyp = { froUrlStr : string, logUrlStr : string }; // What: Place Images Type. Why: A place's hero shows a photo of its front and its logo. How: This types the two images' addresses.

const PLA_IMA_OBJ : Record< string, PlaImaTyp > = { '254-cafe' : { froUrlStr : tffFroUrl, logUrlStr : tffLogUrl } }; // What: Place Images Object. Why: A place's hero shows its photo and logo where the guide has them. How: This maps a place's slug to its two images.

// #endregion Constants



// #region Components

type MgcProTyp = { menGroObj : MenGroTyp }; // What: Menu-Group-Component Props Type. Why: The component shows one part of a menu. How: This types its one prop.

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
 *
 * @returns The part's div element.
 *
 * @example
 * ```tsx
 * MenGroCom({ menGroObj }) // => <MenGroCom />
 * ```
 *
*/

function MenGroCom ( { menGroObj } : MgcProTyp ) : React.JSX.Element {


	return (


		<div className={ cssModObj.menGroDiv }>{ /* What: Menu Group Div Element. Why: Each part of the menu reads as a block of its own. How: This stacks the part's name, its note, and its sections. */ }


			<h3 className={ cssModObj.groTitHea }>{ menGroObj.namStr }</h3>{ /* What: Group Title Heading Element. Why: Each part of the menu names itself. How: This shows the part's name under the Menu heading. */ }

			{ menGroObj.notStr && <p className={ cssModObj.groNotPar }>{ menGroObj.notStr }</p> }{ /* What: Group Note Paragraph Element. Why: A part may carry a note, such as when it's served. How: This shows the note when the part has one. */ }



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
 * Renders a place's page from its detail and its listing record. The hero sets
 * the place's words beside its photo and logo above 640px wide and under them
 * at 640px and below, and the Visit section's two panels sit side by side
 * above 640px and stack at 640px and below. A phone number, a Facebook page, a
 * website, and a notice each show only when the place has one. Links that
 * leave the site open in a new tab that can't reach back to this one, and say
 * so to screen readers.
 *
 * When the address arrives with a section's ID as its hash, the page waits
 * for the fonts, jumps to that section, and replaces the address with the
 * same path and no hash, so the address stays clean.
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



	usePagDesFun( plaDetObj.seoStr ); // What: Page Description Call. Why: Search listings should describe this place, not repeat the home page. How: This swaps the one description tag's text for the place's own while the page shows.



	useEffect( () => { // What: Hash Arrival Effect. Why: A visitor arriving at a section's address should land on that section, with no hash left in the address. How: Once the fonts have loaded, this jumps to the section the hash names, then replaces the address with one without the hash.


		if ( !hasValStr ) return; // What: No Hash Guard. Why: Most visits arrive without a hash. How: This does nothing when the hash is empty, including right after it's been cleared.



		void document.fonts.ready.then( () => { // What: Fonts Ready Callback. Why: The jump should land where the section sits once the fonts have reflowed the page above it. How: This waits for the fonts, then scrolls and clears the hash; void marks the returned promise as deliberately unawaited.


			document.getElementById( hasValStr.slice( 1 ) )?.scrollIntoView( { behavior : 'instant' } ); // What: Arrival Scroll Call. Why: The visitor should land on the section, as a normal link arrival would. How: This jumps to the element the hash names, without a smooth scroll.

			void navRouFun( { hash : '' }, { replace : true, state : { cleBoo : true } } ); // What: Hash Clear Call. Why: The address should stay as clean as it does for a plain click. How: This replaces the current history entry with the same path and no hash, flagged with cleBoo so the scroll hook leaves the visitor on the section; void marks the returned promise as deliberately unawaited.


		} );


	}, [ hasValStr, navRouFun ] ); // What: Effect Dependency Array. Why: Each new hash has to be handled once. How: hasValStr changes when a section's address arrives, and navRouFun is listed because the effect calls it.



	const adrObj    = plaDetObj.adrObj;                                                                             // What: Address Object. Why: The address is shown in several places and read in parts. How: This holds the place's address parts.
	const adrLinStr = `${ adrObj.strStr }, ${ adrObj.locStr }, ${ adrObj.regStr } ${ adrObj.posStr }`;              // What: Address Line String. Why: The hero and the map link give the address on one line. How: This joins the street, the town, the state, and the ZIP code.
	const canUrlStr = `${ LIV_URL_STR }/places/${ plaRecObj.sluStr }`;                                              // What: Canonical URL String. Why: Search engines should index the page at one address. How: This joins the live site, the listing's path, and the place's slug.
	const kinLinStr = [ ...plaRecObj.tagArr, `${ adrObj.locStr }, ${ adrObj.regStr }` ].join( ' · ' );              // What: Kinds Line String. Why: The hero says what kind of place this is and where. How: This joins the place's kinds and its town and state with dots.
	const plaImaObj = Object.hasOwn( PLA_IMA_OBJ, plaRecObj.sluStr ) ? PLA_IMA_OBJ[ plaRecObj.sluStr ] : undefined; // What: Place Images Object. Why: Only some places have a photo and a logo. How: This reads the place's images from the table, or holds undefined.

	const ldjDatObj = { // What: Linked-Data-JSON Data Object. Why: Search engines read a restaurant's details from structured data, which ties the page to searches near the lake. How: This describes the place as a Restaurant with what the page itself shows: its name, address, phone, hours, menu, and Facebook page.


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
		hasMenu                   : `${ canUrlStr }#menu`,
		name                      : plaRecObj.namStr,
		openingHoursSpecification : plaDetObj.houArr.map( ( houRowObj ) => ( { '@type' : 'OpeningHoursSpecification', closes : houRowObj.cloStr, dayOfWeek : houRowObj.dayArr, opens : houRowObj.opeStr } ) ), // What: Opening Hours Specification. Why: The data gives the regular hours the Visit section shows. How: This turns each run of days into one specification.
		sameAs                    : plaDetObj.facStr ? [ plaDetObj.facStr ] : undefined, // What: Same As. Why: The place's Facebook page is the same business elsewhere. How: This lists it when the place has one, and is left out otherwise.
		servesCuisine             : plaRecObj.tagArr,
		telephone                 : plaRecObj.phoStr ? `+1-${ plaRecObj.phoStr }` : undefined,                                                                                                                       // What: Telephone. Why: The data gives the number the page shows. How: This adds the country code when the place has a number, and is left out otherwise.
		url                       : canUrlStr


	};



	return (


		<div className={ cssModObj.detPagDiv }>{ /* What: Detail Page Div Element. Why: The page arrives gently and holds its sections in order. How: This fades the page in and stacks the hero, the menu, the Visit section, and the About section. */ }


			<title>{ plaDetObj.titStr }</title>{ /* What: Page Title Element. Why: The page's tab and search result need the place's own title. How: React places this ahead of index.html's title while the page shows. */ }

			<link
				href={ canUrlStr }
				rel='canonical'
			/>{ /* What: Page Canonical Link Element. Why: Search engines should index the page at one address. How: React places this in the head while the page shows. */ }

			<script
				dangerouslySetInnerHTML={{ __html : JSON.stringify( ldjDatObj ).replace( /</g, '\\u003c' ) }} // What: Structured Data Content. Why: JSON-LD has to be written into the script as text. How: This writes the data as JSON, with any less-than sign escaped so no text in it can close the script.

				type='application/ld+json'
			/>{ /* What: Structured Data Script Element. Why: Search engines read the place's details from JSON-LD. How: This holds the Restaurant data as a data block, which the browser doesn't run. */ }



			<section
				className={ cssModObj.detHerSec }

				aria-labelledby='detHerHea'
			>{ /* What: Detail Hero Section Element. Why: The page opens by saying which place this is and how to reach it. How: This sets the place's words and its logo on a band in its main color, named by its heading. */ }


				<div className={ cssModObj.herInnDiv }>{ /* What: Hero Inner Div Element. Why: The hero's content sits in the page's centered column. How: This sets the words beside the place's pictures above 640px wide and under them at 640px and below. */ }


					<div className={ cssModObj.herTexDiv }>{ /* What: Hero Text Div Element. Why: The hero's words read as one block. How: This stacks the kinds, the name, the tagline, the facts, and the buttons. */ }


						<p className={ cssModObj.herKinPar }>{ kinLinStr }</p>{ /* What: Hero Kinds Paragraph Element. Why: A visitor checks first what kind of place this is and where. How: This shows the place's kinds and its town in small uppercase text. */ }

						<h1
							id='detHerHea'

							className={ cssModObj.herTitHea }
						>{ plaRecObj.namStr }</h1>{ /* What: Hero Title Heading Element. Why: The page's one heading is the place's name. How: This shows it large, naming the hero section through its ID. */ }

						<p className={ cssModObj.herTagPar }>{ plaDetObj.tagStr }</p>{ /* What: Hero Tagline Paragraph Element. Why: A sentence says what the place is. How: This shows the place's tagline under its name. */ }



						<ul className={ cssModObj.herFacUno }>{ /* What: Hero Facts Unordered Element. Why: The place's address and the ways to reach it are a short list. How: This stacks them with no bullets, showing only the ones the place has. */ }


							<li>{ adrLinStr }</li>{ /* What: Hero Address Item Element. Why: A visitor needs to know where the place is. How: This shows the address on one line. */ }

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



						<div className={ cssModObj.herActDiv }>{ /* What: Hero Actions Div Element. Why: Calling and getting directions are what a visitor most often wants. How: This sets the buttons side by side above 480px wide and one above the other at 480px and below. */ }


							{ plaRecObj.phoStr && ( // What: Call Button Check. Why: Only a place with a phone number can be called. How: This renders the call button when the place has a number.


								<a
									className={` ${ cssModObj.butBasAnc }   ${ cssModObj.butBasAncLight } `}

									href={ telHreFun( plaRecObj.phoStr ) }
								>Call { plaRecObj.phoStr }</a> // What: Button Base Anchor Light Element. Why: Calling ahead is the hero's main action. How: This links to the number's tel: address, set as a filled white button.


							) }

							<a
								className={` ${ cssModObj.butBasAnc }   ${ cssModObj.butBasAncOutline } `}

								href={ mapHreFun( adrLinStr ) }
								rel='noopener noreferrer'
								target='_blank'
							>Directions<span className={ cssModObj.visHidSpa }> to { plaRecObj.namStr } (opens in a new tab)</span></a>{ /* What: Button Base Anchor Outline Element. Why: A visitor should get from the page to the road. How: This opens a map search for the address in a new tab that can't reach back to this one, saying so and naming the place to screen readers. */ }


						</div>


					</div>



					{ plaImaObj && ( // What: Images Check. Why: Only some places have a photo and a logo. How: This renders the hero's pictures when the place has them.


						<div className={ cssModObj.herMedDiv }>{ /* What: Hero Media Div Element. Why: The place's front and its logo show the visitor what to look for from the road. How: This holds the photo with the logo set over its lower corner, beside the words above 640px wide and above them at 640px and below. */ }


							<img
								className={ cssModObj.herFroIma }

								height={ 957 } // What: Front Image Height. Why: The page shouldn't shift while the photo loads. How: This gives the height the photo script cuts every front photo to.
								src={ plaImaObj.froUrlStr }
								width={ 1276 } // What: Front Image Width. Why: The page shouldn't shift while the photo loads. How: This gives the width the photo script cuts every front photo to.

								alt={ plaDetObj.froStr ?? '' } // What: Front Image Alt. Why: Anyone who can't see the photo should hear what it shows. How: This reads the place's description of it, or leaves the photo unannounced where there's none.
							/>{ /* What: Hero Front Image Element. Why: A photo of the place's front helps a visitor spot it. How: This shows the photo in a frame with rounded corners. */ }

							<img
								className={ cssModObj.herLogIma }

								height={ 414 } // What: Logo Image Height. Why: The page shouldn't shift while the logo loads. How: This gives the height the photo script cuts every logo to.
								src={ plaImaObj.logUrlStr }
								width={ 414 } // What: Logo Image Width. Why: The page shouldn't shift while the logo loads. How: This gives the width the photo script cuts every logo to.

								alt={ `${ plaRecObj.namStr } logo` }
							/>{ /* What: Hero Logo Image Element. Why: The place's own logo marks its page. How: This shows the logo as a round badge over the photo's lower corner. */ }


						</div>


					) }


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

				<p className={ cssModObj.menChePar }>Menu and prices as of { plaDetObj.cheStr }. They change, so check with { plaRecObj.namStr } before you go.</p>{ /* What: Menu Checked Paragraph Element. Why: Menus and prices change, and the page should say when its copy was read. How: This gives the month and year in quiet text. */ }



				{ plaDetObj.menArr.map( ( menGroObj ) => ( // What: Menu Group Map. Why: Each part of the menu gets a block. How: This renders one group component per part, in the menu's order.


					<MenGroCom
						key={ menGroObj.namStr }

						menGroObj={ menGroObj }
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



				<div className={ cssModObj.visGriDiv }>{ /* What: Visit Grid Div Element. Why: Where the place is and when it's open read as two panels. How: This sets them side by side above 640px wide and one above the other at 640px and below. */ }


					<div className={ cssModObj.visPanDiv }>{ /* What: Visit Panel Div Element. Why: The address and the way there read as one panel. How: This stacks the title, the address, the directions button, and the phone line on a white panel. */ }


						<h3 className={ cssModObj.panTitHea }>Find it</h3>{ /* What: Panel Title Heading Element. Why: The panel says what it holds. How: This titles it "Find it". */ }

						<address className={ cssModObj.visAdrAdd }>{ adrObj.strStr }<br />{ adrObj.locStr }, { adrObj.regStr } { adrObj.posStr }</address>{ /* What: Visit Address Address Element. Why: The address is the place's contact detail. How: This shows the street on one line and the town, state, and ZIP code on the next. */ }

						<a
							className={` ${ cssModObj.butBasAnc }   ${ cssModObj.butBasAncSolid } `}

							href={ mapHreFun( adrLinStr ) }
							rel='noopener noreferrer'
							target='_blank'
						>Get directions<span className={ cssModObj.visHidSpa }> to { plaRecObj.namStr } (opens in a new tab)</span></a>{ /* What: Button Base Anchor Solid Element. Why: The map is the panel's main action. How: This opens a map search for the address in a new tab that can't reach back to this one, saying so and naming the place to screen readers. */ }

						{ plaRecObj.phoStr && <p className={ cssModObj.visPhoPar }>Or call <a className={ cssModObj.visPhoAnc } href={ telHreFun( plaRecObj.phoStr ) }>{ plaRecObj.phoStr }</a></p> }{ /* What: Visit Phone Paragraph Element. Why: A visitor may want to call for the way or to check the place is open. How: This shows the number as a tel: link when the place has one. */ }


					</div>



					<div className={ cssModObj.visPanDiv }>{ /* What: Visit Panel Div Element. Why: The hours read as one panel. How: This stacks the title, the regular hours, and any notice on a white panel. */ }


						<h3 className={ cssModObj.panTitHea }>Hours</h3>{ /* What: Panel Title Heading Element. Why: The panel says what it holds. How: This titles it "Hours". */ }



						<dl className={ cssModObj.houLisDes }>{ /* What: Hours List Description Element. Why: Hours pair days with times. How: This sets each run of days beside its times. */ }


							{ plaDetObj.houArr.map( ( houRowObj ) => ( // What: Hours Row Map. Why: Each run of days gets a row. How: This renders one row per run.


								<div
									key={ houRowObj.labStr }

									className={ cssModObj.houRowDiv }
								>{ /* What: Hours Row Div Element. Why: A run's days and times read as one line. How: This sets the days on the left and the times on the right. */ }


									<dt className={ cssModObj.houDayTer }>{ houRowObj.labStr }</dt>{ /* What: Hours Day Term Element. Why: The row says which days it covers. How: This shows the run's days in bold. */ }

									<dd className={ cssModObj.houTimDet }>{ houRowObj.timStr }</dd>{ /* What: Hours Time Details Element. Why: The row says when the place is open on those days. How: This shows the run's times. */ }


								</div>


							))}


						</dl>



						{ plaDetObj.notObj && ( // What: Notice Check. Why: Only some places have posted temporary hours. How: This renders the notice when the place has one.


							<div className={ cssModObj.houNotDiv }>{ /* What: Hours Notice Div Element. Why: Temporary hours have to stand out beside the regular ones. How: This stacks the notice's title, rows, and source on a tinted panel. */ }


								<h4 className={ cssModObj.notTitHea }>{ plaDetObj.notObj.titStr }</h4>{ /* What: Notice Title Heading Element. Why: The notice says what it's about. How: This shows its title. */ }



								<dl className={ cssModObj.houLisDes }>{ /* What: Hours List Description Element. Why: The notice pairs dates with what happens then. How: This sets each date beside its change. */ }


									{ plaDetObj.notObj.rowArr.map( ( notRowObj ) => ( // What: Notice Row Map. Why: Each dated change gets a row. How: This renders one row per change.


										<div
											key={ notRowObj.labStr }

											className={ cssModObj.houRowDiv }
										>{ /* What: Hours Row Div Element. Why: A date and its change read as one line. How: This sets the date on the left and the change on the right. */ }


											<dt className={ cssModObj.houDayTer }>{ notRowObj.labStr }</dt>{ /* What: Hours Day Term Element. Why: The row says which date it covers. How: This shows the date in bold. */ }

											<dd className={ cssModObj.houTimDet }>{ notRowObj.texStr }</dd>{ /* What: Hours Time Details Element. Why: The row says what happens then. How: This shows the change. */ }


										</div>


									))}


								</dl>



								<p className={ cssModObj.notSouPar }>{ plaDetObj.notObj.souStr }</p>{ /* What: Notice Source Paragraph Element. Why: A visitor should know where the notice came from and how old it is. How: This shows its source in small quiet text. */ }


							</div>


						) }


					</div>


				</div>


			</section>



			<section
				id='about' // What: About Section ID. Why: The bar's "About" link and a shared address jump here, so the ID shows in an address and keeps its plain name. How: The section link scrolls to it.

				className={ cssModObj.detAboSec }

				aria-labelledby='detAboHea'
			>{ /* What: Detail About Section Element. Why: The page ends with the place's story and the ways onward. How: This stacks the heading, the paragraphs, and the links in the page's centered column, named by its heading. */ }


				<h2
					id='detAboHea'

					className={ cssModObj.secTitHea }
				>About { plaRecObj.namStr }</h2>{ /* What: Section Title Heading Element. Why: The section names itself and the place. How: This shows "About" and the place's name, naming the section through its ID. */ }

				{ plaDetObj.aboArr.map( ( aboTexStr ) => <p key={ aboTexStr } className={ cssModObj.aboTexPar }>{ aboTexStr }</p> ) }{ /* What: About Text Paragraph Element. Why: The place's story reads as a few short paragraphs. How: This renders one paragraph per entry of the place's About text. */ }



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
 * shows its body; any other slug shows the 404 page, with its own title and
 * noindex tag, since the address names a page the site doesn't have.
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


	const { plaDetObj, plaRecObj } = usePlaDetFun(); // What: Place Detail Object. Why: The page shows the place its address names. How: This reads that place's detail, or undefined when the slug has no page. // What: Place Record Object. Why: The page also shows the place's listing record. How: This reads it, or undefined when the slug has no page.



	if ( !plaDetObj || !plaRecObj ) return <NotFouCom />; // What: No Page Guard. Why: An address for a place with no page names a page the site doesn't have. How: This shows the 404 page in its place.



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


