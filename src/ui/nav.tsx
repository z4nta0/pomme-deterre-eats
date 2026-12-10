


// #region Imports

import cssModObj from './nav.module.css'; // What: CSS Module Object. Why: The bar is styled in its own module, whose class names Vite hashes. How: Each class an element carries is read from this object.


import { BraMarCom    } from './brand-mark.tsx';  // What: Brand Mark Component. Why: The brand opens with the site's mark. How: This draws it beside the name.
import { Link         } from 'react-router';      // What: Link. Why: The "Add your place" button moves to the Contact page without a full page load. How: This renders it as a router link.
import { mapHreFun    } from '../utils/links.ts'; // What: Map Hypertext-Reference Function. Why: On the page of a place with no phone number, the bar's button gives directions instead. How: This builds the map search's address.
import { mapQueFun    } from '../core/places.ts'; // What: Map Query Function. Why: The directions button should open the place's own map listing. How: This builds the search text from the place's map name and address.
import { modCliFun    } from './section-link.ts'; // What: Modified Click Function. Why: A Ctrl, Cmd, Shift, or Alt click on the skip link belongs to the browser. How: The skip link's handler asks it before acting.
import { NavLink      } from 'react-router';      // What: Navigation Link. Why: The bar's links move between routes without a full page load, and the one for the current page is marked. How: This renders each page link, marking the current one with aria-current.
import { secCliFun    } from './section-link.ts'; // What: Section Click Function. Why: On a place's page the bar's links lead to that page's sections. How: Each section link's click goes through it.
import { telHreFun    } from '../utils/links.ts'; // What: Telephone Hypertext-Reference Function. Why: On a place's page the bar's button calls the place. How: This builds the tel: address from its phone number.
import { TOW_NAM_ARR  } from '../core/places.ts'; // What: Town Name Array. Why: The phone menu offers a chip for each town with places in the guide. How: This lists the towns.
import { useEffect    } from 'react';             // What: Use Effect. Why: The open menu locks the page behind it and listens for Escape and resizing. How: This applies those while the menu is open.
import { usePlaPagFun } from './place-theme.ts';  // What: Use Place Page Function. Why: The bar changes its links and button on a place's own page. How: This says which place's page is showing, if any.
import { useRef       } from 'react';             // What: Use Ref. Why: The menu's effect needs the bar, the scrim, and the toggle themselves. How: This attaches a reference to each.
import { useState     } from 'react';             // What: Use State. Why: The phone menu opens and closes from the toggle. How: This holds whether it's open.

// #endregion Imports



/**
 * nav.tsx = Navigation Bar
 *
 * @summary
 * The site's top bar: the brand, which returns to the home page, a link to
 * each page, and an "Add your place" button for owners, with a toggle that
 * opens those links as a menu over a dimmed page at 960px wide and below,
 * where the menu also offers a chip for each town, the guide's email, and the
 * name's note. The link for the current page is marked. On a place's own page
 * the links lead to that page's sections instead, the button calls the place
 * when it has a phone number, and the brand wears the place's colors with the
 * rest of the bar. It's led by a skip link, the page's first stop, that jumps
 * a keyboard user past the bar to the main content.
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

const NAV_LIN_ARR = [ // What: Navigation Link Array. Why: The bar links to the site's main pages, in a set order. How: Each row names a page's path and the link's label.


	{ labStr : 'Home',    patStr : '/'        }, // What: Home Link Row. Why: The home page is where a visitor starts. How: This links to the root path.
	{ labStr : 'Places',  patStr : '/places'  }, // What: Places Link Row. Why: The listing is the guide itself. How: This links to the Places page.
	{ labStr : 'About',   patStr : '/about'   }, // What: About Link Row. Why: Visitors may want to know who runs the guide. How: This links to the About page.
	{ labStr : 'Contact', patStr : '/contact' }  // What: Contact Link Row. Why: The links end with the way to get in touch. How: This links to the Contact page.


];

const SEC_LIN_ARR = [ // What: Section Link Array. Why: On a place's own page the bar links to that page's sections, in the order they sit. How: Each row names a section's ID and the link's label.


	{ ideStr : 'menu',  labStr : 'Menu'  }, // What: Menu Link Row. Why: The menu is what most visitors come for. How: This links to the section with the ID menu.
	{ ideStr : 'visit', labStr : 'Visit' }, // What: Visit Link Row. Why: A visitor needs the place's address and hours. How: This links to the section with the ID visit.
	{ ideStr : 'about', labStr : 'About' }  // What: About Link Row. Why: The links end with the place's story. How: This links to the section with the ID about.


];

// #endregion Constants



// #region Components

// #region NavBarCom

/**
 * NavBarCom = Navigation Bar Component
 *
 * @summary
 * Renders the bar. At 960px wide and below the links and the button sit in a
 * menu the toggle opens, and choosing any of them closes it, even one opening
 * in a new tab; the toggle reports the menu's state through aria-expanded and
 * the menu carries data-mobile-menu-open while open. React Router's NavLink
 * marks the link whose route matches with aria-current, which the bar's
 * stylesheet styles, and the "Home" link matches only the root path exactly,
 * since every path starts with it.
 *
 * A skip link comes first, waiting above the screen until it's focused, and
 * its plain click focuses the main element without putting #main in the
 * address, leaving a Ctrl, Cmd, Shift, or Alt click to the browser.
 *
 * The links sit in a navigation landmark labelled "Main", so screen readers
 * can tell it from the footer's. While the phone menu is open the rest of
 * the page is inert under a scrim, so keyboard and screen reader users stay
 * in the bar; tapping the scrim closes it, Escape closes it and returns focus
 * to the toggle, and a screen widened past the phone layout closes it, since
 * its toggle is gone.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props - This component does not use any props.
 *
 * @returns The skip link, the scrim, and the bar's header element.
 *
 * @example
 * ```tsx
 * NavBarCom() // => <NavBarCom />
 * ```
 *
*/

function NavBarCom () : React.JSX.Element {


	const [ menOpeBoo, setMenOpeBoo ] = useState( false ); // What: Menu Open Boolean And Setter. Why: The phone menu opens and closes from its toggle. How: This holds whether it's open, starting closed.

	const navBarRef = useRef< HTMLElement >( null );       // What: Navigation Bar Reference. Why: The open menu leaves the bar usable while it makes the rest of the page inert. How: This attaches to the header element.
	const scrDivRef = useRef< HTMLDivElement >( null );    // What: Scrim Div Reference. Why: The scrim has to stay tappable while the page behind it is inert. How: This attaches to the scrim.
	const togButRef = useRef< HTMLButtonElement >( null ); // What: Toggle Button Reference. Why: Escape puts focus back on the toggle, and a hidden toggle means the menu no longer applies. How: This attaches to the toggle.

	const { plaRecObj } = usePlaPagFun(); // What: Place Record Object. Why: On a place's own page the bar links to that page's sections and calls the place. How: This reads the place whose page is showing, or undefined on the guide's own pages, under its own name.

	const linCouNum = plaRecObj ? SEC_LIN_ARR.length : NAV_LIN_ARR.length;         // What: Link Count Number. Why: The phone menu's rows fade in one after another, and the button and the panel follow the links. How: This counts the links showing, the section links on a place's page and the page links elsewhere.



	const cloMenFun = () => setMenOpeBoo( false );                                                        // What: Close Menu Function. Why: The menu should get out of the way once a link is chosen, however the link opens. How: This closes it.
	const auxCloFun = ( auxEveObj : React.MouseEvent ) => { if ( auxEveObj.button === 1 ) cloMenFun(); }; // What: Auxiliary Close Function. Why: A middle click opens a link in a new tab through the auxclick event, which no click handler sees. How: This closes the menu when the middle button sent it.



	useEffect( () => { // What: Open Menu Effect. Why: The open menu sits over a dimmed page, so keyboard and screen reader users should stay in the bar until it closes, and it needs the usual ways out. How: While the menu is open, this makes the bar's siblings other than the scrim inert and listens for Escape and resizing, and its cleanup undoes both.


		if ( !menOpeBoo ) return; // What: Closed Menu Guard. Why: Only the open menu changes the rest of the page. How: This leaves everything alone while the menu is closed.



		const navBarEle = navBarRef.current!; // What: Navigation Bar Element. Why: The bar stays usable. How: This reads the bar. // What: Non-Null Note. Why: TypeScript can't see the ref is attached. How: Effects run after the bar has mounted.
		const scrDivEle = scrDivRef.current!; // What: Scrim Div Element. Why: The scrim stays tappable to close the menu. How: This reads the scrim. // What: Non-Null Note. Why: TypeScript can't see the ref is attached. How: Effects run after the scrim has mounted.
		const sibEleArr = Array.from( navBarEle.parentElement!.children ).filter( ( sibCurEle ) => sibCurEle !== navBarEle && sibCurEle !== scrDivEle ); // What: Sibling Element Array. Why: The skip link, the page's main content, and the footer sit beside the bar. How: This lists the bar's siblings, leaving out the scrim. // What: Non-Null Note. Why: TypeScript can't see the bar has a parent. How: The app root always renders it inside its wrapper.
		const togButEle = togButRef.current!; // What: Toggle Button Element. Why: Escape returns focus here, and its visibility says whether the menu still applies. How: This reads the toggle. // What: Non-Null Note. Why: TypeScript can't see the ref is attached. How: Effects run after the toggle has mounted.


		const onKeyDowFun = ( keyEveObj : KeyboardEvent ) => { // What: On Key Down Function. Why: Escape is the expected way out of a layer over the page. How: This closes the menu and puts focus back on the toggle when Escape is pressed.


			if ( keyEveObj.key !== 'Escape' ) return; // What: Escape Key Guard. Why: This handler acts only on Escape. How: This ignores every other key.



			setMenOpeBoo( false ); // What: Menu Close Call. Why: Escape closes the menu. How: This sets the menu state to closed.

			togButEle.focus(); // What: Toggle Focus Call. Why: Focus would otherwise be left inside the closing menu. How: This moves it to the toggle, where the visitor opened the menu.


		};



		const onResWinFun = () => { if ( !togButEle.getClientRects().length ) setMenOpeBoo( false ); }; // What: On Resize Window Function. Why: A screen widened past the phone layout hides the toggle, which would leave the page inert with no way to close the menu. How: This closes the menu once the toggle has no box.


		for ( const sibCurEle of sibEleArr ) sibCurEle.setAttribute( 'inert', '' ); // What: Sibling Inert Loop. Why: Content under the scrim shouldn't take focus or be read while the menu is open. How: This marks each sibling inert, removing it from the tab order and the accessibility tree.



		document.addEventListener( 'keydown', onKeyDowFun ); // What: Key Down Listener Registration. Why: Escape should close the menu wherever focus is. How: This listens on the whole document.
		window.addEventListener( 'resize', onResWinFun );    // What: Resize Listener Registration. Why: Widening the screen can hide the toggle. How: This rechecks on every resize.



		return () => { // What: Open Menu Cleanup. Why: Closing the menu gives the page back. How: This removes the inert marks and both listeners.


			for ( const sibCurEle of sibEleArr ) sibCurEle.removeAttribute( 'inert' ); // What: Sibling Restore Loop. Why: The page has to be usable again once the menu closes. How: This removes each sibling's inert mark.



			document.removeEventListener( 'keydown', onKeyDowFun ); // What: Key Down Listener Cleanup. Why: Escape should do nothing once the menu is closed. How: This removes the listener.
			window.removeEventListener( 'resize', onResWinFun );    // What: Resize Listener Cleanup. Why: Resizing doesn't matter once the menu is closed. How: This removes the listener.


		};


	}, [ menOpeBoo ] ); // What: Effect Dependency Array. Why: The page's inert state and the listeners have to follow the menu opening and closing. How: menOpeBoo changing reruns the effect, which applies them while it's true and its cleanup removes them.



	return (


		<>{ /* What: Navigation Fragment. Why: The skip link, the scrim, and the bar render together, the skip link first so it's the page's first stop, then the scrim. How: This groups them without adding a wrapper element. */ }


			<a
				className={ cssModObj.navSkiAnc }

				href='#main'

				onClick={ ( cliEveObj ) => { // What: Skip Click Handler. Why: The jump should land in the page's content without leaving a hash in the address. How: This leaves a modified click to the browser, and otherwise cancels the default and focuses the main element.


					if ( modCliFun( cliEveObj ) ) return; // What: Modified Click Guard. Why: A Ctrl, Cmd, Shift, or Alt click asks the browser to open the link its own way. How: This returns before the default is cancelled.



					cliEveObj.preventDefault(); // What: Default Prevent Call. Why: The browser's own jump would put #main in the address. How: This cancels it.

					document.getElementById( 'main' )?.focus(); // What: Main Focus Call. Why: Focus has to land past the bar, so the next Tab continues into the content. How: This focuses the page's main element, which also brings it into view.


				} }
			>Skip to main content</a>{ /* What: Navigation Skip Anchor Element. Why: A keyboard user shouldn't have to Tab through every link in the bar to reach the page. How: This is the page's first stop, waiting above the screen until it's focused, when it slides down over the bar's corner, and its click moves focus to the main element. */ }

			<div
				ref={ scrDivRef }

				className={ cssModObj.navScrDiv }

				data-mobile-menu-open={ menOpeBoo || undefined } // What: Mobile Menu Open Flag. Why: The scrim fades in only while the menu is open. How: This marks the scrim while menOpeBoo is true, and drops the attribute otherwise.

				aria-hidden='true'

				onClick={ cloMenFun }
			/>{ /* What: Navigation Scrim Div Element. Why: The open menu should stand apart from the dimmed page, and a tap anywhere on the page should close it. How: This covers the whole page, layered beneath the bar, at 960px wide and below, dimmed while the menu is open, closing the menu when tapped, and hidden from screen readers as decoration. */ }



			<header
				ref={ navBarRef }

				className={ cssModObj.navBarHed }
			>{ /* What: Navigation Bar Header Element. Why: Every page starts with the shared bar. How: This holds the bar across the top of the page. */ }


				<div className={ cssModObj.navInnDiv }>{ /* What: Navigation Inner Div Element. Why: The bar's content sits in the page's centered column. How: This lays out the brand and the links in a row above 960px wide, and the brand and the toggle in a row at 960px and below, where the links drop down as the menu. */ }


					<NavLink
						className={ cssModObj.navBraAnc }

						to='/'

						onAuxClick={ auxCloFun }
						onClick={ cloMenFun }
					>{ /* What: Navigation Brand Anchor Navigation Link. Why: The brand is the way back to the home page. How: This links to the root path and closes the phone menu on any click, a new tab's included, so the page isn't left inert behind an open menu. */ }


						<BraMarCom />{ /* What: Brand Mark Component. Why: The brand opens with the site's mark. How: This draws the mark, hidden from screen readers, so the link is announced by the name alone. */ }

						<span>Lake Pomme de Terre <span className={ cssModObj.braEatSpa }>Eats</span></span>{ /* What: Brand Name Span Element. Why: The bar names the site, its last word in the brand's coral. How: This shows the name beside the mark, with "Eats" in a span of its own. */ }


					</NavLink>



					<button
						ref={ togButRef }

						className={ cssModObj.navTogBut }

						type='button'

						aria-expanded={ menOpeBoo }
						aria-label='Toggle menu'

						onClick={ () => setMenOpeBoo( ( preOpeBoo ) => !preOpeBoo ) }
					>{ /* What: Navigation Toggle Button Element. Why: At 960px wide and below the links sit in a menu. How: This opens or closes it, tells screen readers whether it's open through aria-expanded, and turns its three bars into a cross while it is. */ }


						<span className={ cssModObj.togBarSpa } />{ /* What: Toggle Bar Span Element. Why: The toggle draws as three bars. How: This is the top bar. */ }

						<span className={ cssModObj.togBarSpa } />{ /* What: Toggle Bar Span Element. Why: The toggle draws as three bars. How: This is the middle bar. */ }

						<span className={ cssModObj.togBarSpa } />{ /* What: Toggle Bar Span Element. Why: The toggle draws as three bars. How: This is the bottom bar. */ }


					</button>



					<nav
						className={ cssModObj.navLinNav }

						data-mobile-menu-open={ menOpeBoo || undefined } // What: Mobile Menu Open Flag. Why: On a phone the links show only while the menu is open. How: This marks the nav while menOpeBoo is true, and drops the attribute otherwise.

						aria-label='Main'
					>{ /* What: Navigation Links Nav Element. Why: The page links sit in a row above 960px wide and drop down as the menu at 960px and below, and the bar's navigation landmark needs a label to tell it from the footer's. How: This holds a link to each page and the owners' button, labelled "Main", shown at 960px wide and below only while it carries data-mobile-menu-open. */ }


						{ plaRecObj && SEC_LIN_ARR.map( ( secRecObj, secIndNum ) => ( // What: Section Link Map. Why: On a place's own page each of its sections gets a link. How: This renders one link per row, with its place in the list, only while a place's page is showing.


							<a
								key={ secRecObj.ideStr }

								className={ cssModObj.navLinAnc }

								style={ { '--nav-ite-ind' : secIndNum } as React.CSSProperties } // What: Navigation Item Index. Why: The phone menu's rows fade in one after another. How: This hands each row its place in the list as a custom property. // What: Type Assertion Note. Why: React's style type doesn't list custom properties. How: The key is a custom property's name, which React sets as written.

								href={ `/places/${ plaRecObj.sluStr }#${ secRecObj.ideStr }` } // What: Section Address. Why: The link keeps a real address, so a new tab opens the place's page at that section. How: This names the page's path and the section's ID.

								onAuxClick={ auxCloFun }
								onClick={ ( cliEveObj ) => { // What: Section Click Handler. Why: A plain click should reach the section without leaving its hash in the address, and any click should close the phone menu. How: This hands the click to the shared section handler, then closes the menu.


									secCliFun( cliEveObj, secRecObj.ideStr ); // What: Section Click Call. Why: The shared handler scrolls to the section, or leaves a modified click to the browser. How: This passes it the click and the section's ID.

									cloMenFun(); // What: Menu Close Call. Why: The menu should get out of the way once a link is chosen. How: This closes it.


								} }
							>{ secRecObj.labStr }<span className={ cssModObj.linArrSpa } aria-hidden='true'>→</span></a> // What: Navigation Link Anchor Element. Why: Each link takes the visitor to one of the page's sections. How: This shows the section's name, with the arrow the phone menu's rows carry.


						))}



						{ !plaRecObj && NAV_LIN_ARR.map( ( linRecObj, linIndNum ) => ( // What: Page Link Map. Why: Each of the guide's pages gets a link. How: This renders one link per row, with its place in the list, on every page but a place's own.


							<NavLink
								key={ linRecObj.patStr }

								className={ cssModObj.navLinAnc }

								style={ { '--nav-ite-ind' : linIndNum } as React.CSSProperties } // What: Navigation Item Index. Why: The phone menu's rows fade in one after another. How: This hands each row its place, which the stylesheet multiplies into its delay. // What: Type Assertion Note. Why: React's style type doesn't list custom properties. How: The stylesheet reads this one by name.

								end={ linRecObj.patStr === '/' } // What: End Match Flag. Why: Every path starts with the root, so the "Home" link would otherwise be active on every page. How: This makes only the "Home" link match its path exactly.
								to={ linRecObj.patStr }

								onAuxClick={ auxCloFun }
								onClick={ cloMenFun }
							>{ linRecObj.labStr }<span className={ cssModObj.linArrSpa } aria-hidden='true'>→</span></NavLink> // What: Navigation Link Anchor Navigation Link. Why: Each link takes the visitor to its page. How: This routes to the row's path, carries aria-current there, and closes the phone menu on any click, a new tab's included; its arrow, hidden from screen readers, shows only in the phone menu.


						))}



						{ plaRecObj?.phoStr && ( // What: Call Button Check. Why: On a place's own page the bar's button calls the place, which only a place with a phone number allows. How: This renders the call button when the place showing has a number.


							<a
								className={` ${ cssModObj.navAddAnc }   ${ cssModObj.navAddAncPlace } `}

								style={ { '--nav-ite-ind' : linCouNum } as React.CSSProperties } // What: Navigation Item Index. Why: The button fades in after the last link. How: This hands it the next place in the list. // What: Type Assertion Note. Why: React's style type doesn't list custom properties. How: The key is a custom property's name, which React sets as written.

								href={ telHreFun( plaRecObj.phoStr ) }

								onAuxClick={ auxCloFun }
								onClick={ cloMenFun }
							>Call { plaRecObj.phoStr }</a> // What: Navigation Add Anchor Place Element. Why: Calling is the main thing a visitor on a place's page may want to do. How: This links the number to a tel: address and closes the phone menu on any click.


						) }



						{ plaRecObj && !plaRecObj.phoStr && plaRecObj.addStr && ( // What: Directions Button Check. Why: A place with no phone number can't be called, and getting there is the next most useful thing. How: This renders the directions button on such a place's page when its address is known.


							<a
								className={` ${ cssModObj.navAddAnc }   ${ cssModObj.navAddAncPlace } `}

								style={ { '--nav-ite-ind' : linCouNum } as React.CSSProperties } // What: Navigation Item Index. Why: The button fades in after the last link. How: This hands it the next place in the list. // What: Type Assertion Note. Why: React's style type doesn't list custom properties. How: The key is a custom property's name, which React sets as written.

								href={ mapHreFun( mapQueFun( plaRecObj, plaRecObj.addStr ) ) }
								rel='noopener noreferrer'
								target='_blank'

								onAuxClick={ auxCloFun }
								onClick={ cloMenFun }
							>Get directions<span className={ cssModObj.visHidSpa }> to { plaRecObj.namStr } (opens in a new tab)</span></a> // What: Navigation Add Anchor Place Element. Why: A visitor on the page of a place with no phone number most wants to know how to get there. How: This opens a map search for the address in a new tab that can't reach back to this one, saying so and naming the place to screen readers, and closes the phone menu on any click.


						) }



						{ !plaRecObj && ( // What: Add Button Check. Why: The guide's own pages keep the owners' button. How: This renders it on every page that isn't a place's.


							<Link
								className={ cssModObj.navAddAnc }

								style={ { '--nav-ite-ind' : linCouNum } as React.CSSProperties } // What: Navigation Item Index. Why: The button fades in after the last link. How: This hands it the next place in the stagger. // What: Type Assertion Note. Why: React's style type doesn't list custom properties. How: The stylesheet reads this one by name.

								to='/contact?reason=add' // What: Add Reason Address. Why: An owner choosing this wants to add a place, so the form should already say so. How: The Contact page reads the reason from the query and picks it in the form.

								onAuxClick={ auxCloFun }
								onClick={ cloMenFun }
							>Add your place</Link> // What: Navigation Add Anchor Link. Why: Owners are the guide's other audience, and the way in for them should always be in view. How: This routes to the Contact page with adding a place chosen, set as the bar's one filled button, and closes the phone menu on any click.


						) }



						<div
							className={ cssModObj.menConDiv }

							style={ { '--nav-ite-ind' : linCouNum + 1 } as React.CSSProperties } // What: Navigation Item Index. Why: The block fades in after the button. How: This hands it the next place in the stagger. // What: Type Assertion Note. Why: React's style type doesn't list custom properties. How: The stylesheet reads this one by name.
						>{ /* What: Menu Contents Div Element. Why: A few links and a button alone leave the phone menu bare, and a visitor on the go often wants the places in one town. How: This holds the towns, the guide's email, and the name's note on a pale panel under the button, shown only in the phone menu. */ }


							<p className={ cssModObj.menEyePar }>Places to eat in</p>{ /* What: Menu Eyebrow Paragraph Element. Why: The town chips need a word on what they're for. How: This labels them in small uppercase letters. */ }



							<ul className={ cssModObj.menTowUno }>{ /* What: Menu Towns Unordered Element. Why: The towns are a list, which screen readers count. How: This sets them as chips in a row that wraps. */ }


								{ TOW_NAM_ARR.map( ( towNamStr ) => ( // What: Town Chip Map. Why: Each town gets a chip. How: This renders one item per town in the guide.


									<li key={ towNamStr }>{ /* What: Menu Town Item Element. Why: Each town is one item of the list. How: This holds the town's chip. */ }


										<Link
											className={ cssModObj.menTowAnc }

											to={ `/places?town=${ encodeURIComponent( towNamStr ) }` } // What: Town Listing Address. Why: The chip should open the listing already narrowed to the town. How: This names the town in the listing's query.

											onAuxClick={ auxCloFun }
											onClick={ cloMenFun }
										>{ towNamStr }</Link>{ /* What: Menu Town Anchor Link. Why: Each chip opens its town's places. How: This routes to the listing filtered to the town and closes the menu on any click. */ }


									</li>


								))}


							</ul>



							<p className={ cssModObj.menEmaPar }>Questions? <a className={ cssModObj.menEmaAnc } href='mailto:contact@pommedeterreeats.com' onAuxClick={ auxCloFun } onClick={ cloMenFun }>contact@pommedeterreeats.com</a></p>{ /* What: Menu Email Paragraph Element. Why: Email is the quickest way to reach the guide without the form. How: This shows the address as a mail link that also closes the menu. */ }

							<p className={ cssModObj.menTagPar }>Pomme de terre: word for word, “apple of the earth.”</p>{ /* What: Menu Tagline Paragraph Element. Why: The menu ends on the name's note, as the footer does. How: This shows it small and quiet in the coral's text shade. */ }


						</div>


					</nav>


				</div>


			</header>


		</>


	);


}

// #endregion NavBarCom

// #endregion Components



// #region Exports

export { NavBarCom }; // What: Named Export. Why: The app root renders the bar above the routes. How: This exports NavBarCom.

// #endregion Exports


