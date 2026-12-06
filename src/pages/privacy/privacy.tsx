


// #region Imports

import cssModObj from './privacy.module.css'; // What: CSS Module Object. Why: The Privacy page is styled in its own module, whose class names Vite hashes. How: Each class an element carries is read from this object.


import { Link         } from 'react-router';                 // What: Link. Why: The page's links to the listing and the Contact page move without a full page load. How: This renders each as a router link.
import { PagHeaCom    } from '../../ui/page-header.tsx';     // What: Page Header Component. Why: The page opens with the shared header band. How: This renders the band with the page's eyebrow, heading, and lead.
import { usePagDesFun } from '../../ui/page-description.ts'; // What: Use Page Description Function. Why: The Privacy page has its own search description. How: This swaps index.html's description tag while the page shows.

// #endregion Imports



/**
 * privacy.tsx = Privacy Page
 *
 * @summary
 * The page that says what the guide does with a visitor's information: that
 * their location stays on their device, that each place's map comes from
 * Google, what happens to a message sent through the Contact form, what the
 * site keeps in the browser, and what its host receives. It reads as a
 * column of headed prose under the page's heading, dated by its last update,
 * beside a sidebar summing it up in a checklist and offering a way to ask
 * about it.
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



/**
 * GLA_ITE_ARR = Glance Items Array
 *
 * @summary
 * The "At a glance" card's checklist, each row a short promise that the prose
 * beside it explains in full, shown in this order, each beside a check mark.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const GLA_ITE_ARR = [ // What: Glance Items Array. Why: The sidebar sums the page up in a few promises. How: The card renders one checked row per entry.


	'No ads or analytics',
	'Nothing sold or shared',
	'Your location stays on your device',
	'No cookies from the guide'


];



const GOO_URL_STR = 'https://policies.google.com/privacy'; // What: Google URL String. Why: The page points to the policy that covers Google's maps. How: The Google link opens this address.
const NET_URL_STR = 'https://www.netlify.com/privacy/';    // What: Netlify URL String. Why: The page points to the policy that covers the site's host. How: The Netlify link opens this address.

// #endregion Constants



// #region Components

// #region PriPagCom

/**
 * PriPagCom = Privacy Page Component
 *
 * @summary
 * Renders the Privacy page: the heading, a lead with the short version, and
 * the date it was last updated, then the prose sections, each under its own
 * heading, beside a sidebar above 960px wide and above it from there down.
 * The sidebar holds a checklist of the page's promises and a navy card whose
 * button opens the Contact page with a question chosen. The links to the
 * listing and the Contact page route inside the site, and the links to
 * Google's and Netlify's policies open in a new tab that can't reach back to
 * this one, saying so to screen readers.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props - This component does not use any props.
 *
 * @returns The page's wrapper div.
 *
 * @example
 * ```tsx
 * PriPagCom() // => <PriPagCom />
 * ```
 *
*/

function PriPagCom () : React.JSX.Element {


	usePagDesFun( 'How Lake Pomme de Terre Eats handles your location, the Google maps on its pages, and Contact messages. Nothing is sold.' ); // What: Page Description Call. Why: Search listings should describe this page, not repeat the home page. How: This swaps the one description tag's text for the page's own while it shows.



	return (


		<div className={ cssModObj.priPagDiv }>{ /* What: Privacy Page Div Element. Why: The page arrives gently, its band and its column together. How: This fades the page in as a whole. */ }


			<title>Privacy | Lake Pomme de Terre Eats</title>{ /* What: Page Title Element. Why: A visitor's tab, history, and search listings should name the page. How: React places this ahead of index.html's title while the page shows. */ }

			<link
				href='https://pommedeterreeats.com/privacy'
				rel='canonical'
			/>{ /* What: Page Canonical Link Element. Why: Search engines should index the page at one address. How: React places this in the head while the page shows. */ }



			<PagHeaCom
				eyeTexStr='Privacy'
				leaTexStr='The short version: the guide doesn’t track you, show ads, or sell anything, and your location never leaves your device. Here’s everything it does touch, and why.'
				titTexStr='What the guide knows about you'
			>Last updated December 5, 2026.</PagHeaCom>{ /* What: Page Header Component. Why: The page opens by naming itself and dating its terms. How: This renders the shared band with the page's eyebrow, heading, lead, and the date it was last updated as its note. */ }



			<div className={ cssModObj.priColDiv }>{ /* What: Privacy Column Div Element. Why: The prose and its sidebar sit in the page's centered column, below the band. How: This holds them in the capped column. */ }


				<div className={ cssModObj.priLayDiv }>{ /* What: Privacy Layout Div Element. Why: The prose and the sidebar share the page's width. How: This sets the prose beside the sidebar above 960px wide, and above it from there down. */ }


					<div className={ cssModObj.priBodDiv }>{ /* What: Privacy Body Div Element. Why: The page's prose reads as one column of headed sections. How: This holds the headings and paragraphs, styled together as long-form prose. */ }


						<h2>Your location</h2>{ /* What: Location Heading Element. Why: Location is the most personal thing the guide uses, so the page opens with it. How: This names the section, first in the prose. */ }

						<p>The guide can show how far each place is from you. Your browser asks for your location only when you press “How far from me?” on a place’s card or choose “My location” in <Link className={ cssModObj.priBodAnc } to='/places'>the listing</Link>. Once you’ve allowed it, the guide uses it again when a page opens, without asking, until you choose a town or “Anywhere”, which keeps it off until you close the tab.</p>{ /* What: Location Asking Paragraph Element. Why: A visitor should know exactly when the guide reads their location. How: This names the two ways it's asked for, that a granted location is used again on load, and how to turn that off. */ }

						<p>Your location never leaves your device. The distances are worked out in your browser, and your position isn’t sent to me or anyone else, saved, or added to the page’s address. You can take the permission back at any time in your browser’s settings for this site.</p>{ /* What: Location Device Paragraph Element. Why: A visitor allowing their location should know where it goes. How: This says it stays on the device, is never sent, saved, or put in the address, and how to take the permission back. */ }

						<h2>The maps on each place’s page</h2>{ /* What: Maps Heading Element. Why: The map is the one part of the site that comes from someone else. How: This names the section. */ }

						<p>Each place’s page shows a Google map of where it is, which loads as you scroll near it. The map comes from Google, so loading it tells Google about your visit, and Google handles that under <a className={ cssModObj.priBodAnc } href={ GOO_URL_STR } rel='noopener noreferrer' target='_blank'>its own privacy policy<span className={ cssModObj.visHidSpa }> (opens Google’s policy in a new tab)</span></a>. The “Directions” buttons open Google Maps too, only when you press one.</p>{ /* What: Maps Paragraph Element. Why: A visitor should know the map is Google's and what loading it shares. How: This says the map loads near the scroll, that Google sees the visit, links to Google's policy in a new tab, its hidden note telling screen reader users so, and says the directions buttons open Google Maps on a press. */ }

						<h2>When you contact me</h2>{ /* What: Contact Heading Element. Why: A message holds what a visitor chose to share. How: This names the section. */ }

						<p>The <Link className={ cssModObj.priBodAnc } to='/contact'>Contact form</Link> sends me what you fill in: your name, your email address, what you’re writing about, and your message. Netlify, which hosts the site, receives the form, keeps a copy, and emails it to me. I use what you send only to reply and to keep the guide up to date, and I never add you to a mailing list or pass your details on.</p>{ /* What: Contact Paragraph Element. Why: A visitor sending a message should know who receives it and what happens to it. How: This lists the form's fields, says Netlify receives, keeps, and forwards it, and says what the message is used for. */ }

						<h2>What the site keeps in your browser</h2>{ /* What: Storage Heading Element. Why: A visitor may wonder what the site leaves behind. How: This names the section. */ }

						<p>The site keeps two small notes in your browser’s session storage, which clears when you close the tab: where you were on each page, so going back returns you there, and whether you turned your location off. Neither leaves your device. The guide sets no cookies of its own, and has no analytics or ads.</p>{ /* What: Storage Paragraph Element. Why: A visitor should know what the site stores and for how long. How: This names the two session notes, says they stay on the device and clear with the tab, and says the guide sets no cookies and runs no analytics or ads. */ }

						<h2>The site’s host</h2>{ /* What: Host Heading Element. Why: Every visit passes through the site's host. How: This names the section. */ }

						<p>Like any website’s host, Netlify receives the technical details every visit sends, such as your IP address and browser, in order to deliver the pages. It handles them under <a className={ cssModObj.priBodAnc } href={ NET_URL_STR } rel='noopener noreferrer' target='_blank'>Netlify’s privacy policy<span className={ cssModObj.visHidSpa }> (opens in a new tab)</span></a>.</p>{ /* What: Host Paragraph Element. Why: A visitor should know the host sees each request. How: This says what a request carries and links to Netlify's policy in a new tab, its hidden note telling screen reader users so. */ }

						<h2>Questions</h2>{ /* What: Questions Heading Element. Why: The page should end with a way to ask. How: This names the section. */ }

						<p>If anything here isn’t clear, or you’d like me to delete a message you sent, <Link className={ cssModObj.priBodAnc } to='/contact?reason=question'>send me a question</Link>.</p>{ /* What: Questions Paragraph Element. Why: A visitor should be able to ask about their information, or have a message deleted. How: This links to the Contact page with a question chosen. */ }


					</div>



					<aside
						className={ cssModObj.priSidAsi }

						aria-label='Privacy at a glance'
					>{ /* What: Privacy Sidebar Aside Element. Why: A visitor skimming the page should get its point without the prose. How: This stacks the checklist card and the questions card beside the prose above 960px wide, and below it from there down. */ }


						<section
							className={ cssModObj.glaCarSec }

							aria-labelledby='glaTitHea'
						>{ /* What: Glance Card Section Element. Why: The page's promises read best as a short checklist. How: This sets the heading, the list, and a note on a white card, named by its heading. */ }


							<h2
								id='glaTitHea'

								className={ cssModObj.sidTitHea }
							>At a glance</h2>{ /* What: Sidebar Title Heading Element. Why: The card names itself. How: This shows it as a small heading in navy, naming the card through its ID. */ }


							<ul className={ cssModObj.glaLisUno }>{ /* What: Glance List Unordered Element. Why: The promises read as one checklist. How: This stacks the rows a piece's tier apart, with no bullets. */ }


								{ GLA_ITE_ARR.map( ( glaIteStr ) => ( // What: Glance Item Map. Why: Each promise gets its own checked row. How: This renders one row per entry of GLA_ITE_ARR.


									<li
										key={ glaIteStr }

										className={ cssModObj.glaIteIte }
									>{ /* What: Glance Item Item Element. Why: A check mark and its promise read as one row. How: This sets the mark beside the words, centered on their first line. */ }


										<svg
											className={ cssModObj.glaCheSvg }

											viewBox='0 0 24 24'

											aria-hidden='true'
										>{ /* What: Glance Check SVG Element. Why: A check mark says each promise holds at a glance. How: This draws a green check in a pale green circle, hidden from screen readers as decoration. */ }


											<circle
												className={ cssModObj.glaCirCir }

												cx='12'
												cy='12'
												r='12'
											/>{ /* What: Glance Circle Circle Element. Why: The check sits on a soft disc so it reads as a badge. How: This fills the drawing with the pale green. */ }

											<path
												className={ cssModObj.glaPatPat }

												d='M 7 12.5 L 10.5 16 L 17 8.5'
											/>{ /* What: Glance Path Path Element. Why: The mark itself is a check. How: This strokes the check in the deep green with rounded ends. */ }


										</svg>

										{ glaIteStr }


									</li>


								))}


							</ul>


							<p className={ cssModObj.sidTexPar }>The one outside part is the Google map on each place’s page.</p>{ /* What: Sidebar Text Paragraph Element. Why: The checklist shouldn't hide the one thing that does reach someone else. How: This names Google's map below the list, in slate. */ }


						</section>



						<section
							className={ cssModObj.queCarSec }

							aria-labelledby='queTitHea'
						>{ /* What: Questions Card Section Element. Why: The sidebar should end in something a visitor can do. How: This sets the heading, a line of text, and a button on a navy panel, named by its heading. */ }


							<h2
								id='queTitHea'

								className={` ${ cssModObj.sidTitHea }   ${ cssModObj.sidTitHeaInverse } `}
							>Questions about your information?</h2>{ /* What: Sidebar Title Heading Inverse Element. Why: The card asks visitors directly. How: This shows the question as a small heading in white, naming the card through its ID. */ }

							<p className={` ${ cssModObj.sidTexPar }   ${ cssModObj.sidTexParInverse } `}>Ask me anything about what the guide keeps, or have me delete a message you sent.</p>{ /* What: Sidebar Text Paragraph Inverse Element. Why: A visitor should know what they can ask for. How: This names asking a question and having a message deleted, in the pale blue. */ }

							<Link
								className={` ${ cssModObj.butBasAnc }   ${ cssModObj.butBasAncCoral } `}

								to='/contact?reason=question'
							>Ask me</Link>{ /* What: Button Base Anchor Coral Link. Why: Asking is the card's one action. How: This routes to the Contact page with a question chosen, set as a coral button with dark text as wide as the card. */ }


						</section>


					</aside>


				</div>


			</div>


		</div>


	);


}

// #endregion PriPagCom

// #endregion Components



// #region Exports

export { PriPagCom }; // What: Named Export. Why: The Privacy route renders this page. How: This exports PriPagCom.

// #endregion Exports


