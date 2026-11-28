


// #region Imports

import cssModObj from './page-header.module.css'; // What: CSS Module Object. Why: The header is styled in its own module, whose class names Vite hashes. How: Each class an element carries is read from this object.

// #endregion Imports



/**
 * page-header.tsx = Page Header
 *
 * @summary
 * The header band that opens an inner page: a navy band across the page
 * holding the page's eyebrow, its one heading, its lead, and an optional
 * note, over faint contour lines with a pin, ending in a wave where it meets
 * the page. The drawings are decoration, hidden from screen readers.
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

const RIN_RAD_ARR = [ 46, 104, 172, 250, 340, 444, 564 ]; // What: Ring Radius Array. Why: The contour lines ring one rise of ground, spreading wider as they go out. How: Each number is a ring's shorter radius in the map's drawing units, smallest first.

// #endregion Constants



// #region Components

type PhcProTyp = { // What: Page-Header-Component Props Type. Why: Each page hands the band its own words. How: This types the three lines every page has and the note only some do.


	children? : React.ReactNode, // What: Children. Why: A page may add a quiet note under its lead. How: This is the note's content, left out where a page has none.
	eyeTexStr : string,          // What: Eyebrow Text String. Why: A short label names the page above its heading. How: This is the label's words.
	leaTexStr : string,          // What: Lead Text String. Why: A sentence or two under the heading says what the page holds. How: This is the lead's words.
	titTexStr : string           // What: Title Text String. Why: Every page has one heading. How: This is the heading's words.


};

// #region PagHeaCom

/**
 * PagHeaCom = Page Header Component
 *
 * @summary
 * Renders the band as a header element holding the page's h1. The contour
 * lines sit toward the band's right and fade out toward its words, the pin
 * shows above 640px wide, and the note's paragraph renders only when the
 * page hands the band children.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param props.children  - Children: The note's content, shown small under
 *                          the lead, or nothing.
 * @param props.eyeTexStr - Eyebrow Text String: The short label above the
 *                          heading.
 * @param props.leaTexStr - Lead Text String: The sentence or two under the
 *                          heading.
 * @param props.titTexStr - Title Text String: The page's one heading.
 *
 * @returns The band's header element.
 *
 * @example
 * ```tsx
 * PagHeaCom({ eyeTexStr, leaTexStr, titTexStr }) // => <PagHeaCom />
 * ```
 *
*/

function PagHeaCom ( { children, eyeTexStr, leaTexStr, titTexStr } : PhcProTyp ) : React.JSX.Element {


	return (


		<header className={ cssModObj.pagHeaHed }>{ /* What: Page Header Header Element. Why: An inner page opens with a band that names it. How: This sets the page's words over the map drawing on navy, ending in the wave. */ }


			<svg
				className={ cssModObj.heaMapSvg }

				preserveAspectRatio='xMaxYMid slice'
				viewBox='0 0 1440 260'

				aria-hidden='true'
			>{ /* What: Header Map SVG Element. Why: The band sits on a corner of the home page's map. How: This covers the band with the drawing, sliced to fill it from its right edge, hidden from screen readers as decoration. */ }


				<g className={ cssModObj.mapConGro }>{ /* What: Map Contours Group Element. Why: Contour lines read as a map at a glance. How: This strokes every ring in the group in the raised navy, with no fill. */ }


					{ RIN_RAD_ARR.map( ( rinRadNum ) => ( // What: Ring Map. Why: Each contour line gets a ring. How: This renders one ring per radius in RIN_RAD_ARR.


						<ellipse
							key={ rinRadNum }

							cx='1150'
							cy='150'
							rx={ rinRadNum * 1.55 } // What: Ring Width. Why: The rise of ground is longer than it is tall. How: This stretches each ring to a little over one and a half times its shorter radius.
							ry={ rinRadNum }
							transform='rotate( -9 1150 150 )'
						/> // What: Map Contour Ellipse Element. Why: The contours ring a rise of ground. How: This draws the ring around the map's one center, tipped a little.


					))}


				</g>



				<g className={ cssModObj.mapPinGro }>{ /* What: Map Pin Group Element. Why: One pin marks the middle of the rise, the band's small focal point. How: This groups the pin's body and its dot, shown above 640px wide. */ }


					<path
						className={ cssModObj.pinBodPat }

						d='M1150 150c0 0-13-14-13-23a13 13 0 0 1 26 0c0 9-13 23-13 23z'
					/>{ /* What: Pin Body Path Element. Why: The marker is the site's teardrop pin. How: This fills it in the pale lake blue, its tip on the rings' center. */ }

					<circle
						className={ cssModObj.pinDotCir }

						cx='1150'
						cy='127'
						r='5'
					/>{ /* What: Pin Dot Circle Element. Why: The pin's head carries a coral dot. How: This draws the dot at the head's center. */ }


				</g>


			</svg>



			<div className={ cssModObj.heaInnDiv }>{ /* What: Header Inner Div Element. Why: The band's words sit in the page's centered column, above the drawing. How: This stacks the eyebrow, the heading, the lead, and the note. */ }


				<p className={ cssModObj.heaEyePar }>{ eyeTexStr }</p>{ /* What: Header Eyebrow Paragraph Element. Why: A short label names the page. How: This shows it small and uppercase in the light coral. */ }

				<h1 className={ cssModObj.heaTitHea }>{ titTexStr }</h1>{ /* What: Header Title Heading Element. Why: The page's one heading names it. How: This shows it large in white. */ }

				<p className={ cssModObj.heaLeaPar }>{ leaTexStr }</p>{ /* What: Header Lead Paragraph Element. Why: A sentence or two says what the page holds. How: This shows it a step larger than body text in the pale blue. */ }

				{ children && <p className={ cssModObj.heaNotPar }>{ children }</p> }{ /* What: Header Note Paragraph Element. Why: A page may add a quiet aside under its lead. How: This shows the page's own content small in the pale blue, only when it hands some in. */ }


			</div>



			<svg
				className={ cssModObj.heaWavSvg }

				preserveAspectRatio='none'
				viewBox='0 0 1440 48'

				aria-hidden='true'
			>{ /* What: Header Wave SVG Element. Why: The band meets the page like the lake's edge, as the footer does. How: This stretches two waves across the band's bottom edge, hidden from screen readers as decoration. */ }


				<path
					className={ cssModObj.wavBacPat }

					d='M0 22C240 0 480 0 720 22S1200 46 1440 18V45H0z'
				/>{ /* What: Wave Back Path Element. Why: A lighter wave behind gives the edge depth. How: This fills the taller wave in the raised navy, closing it 3 units above the bottom, under the front wave. */ }

				<path
					className={ cssModObj.wavFroPat }

					d='M0 34C300 14 560 14 820 32S1240 48 1440 30V48H0z'
				/>{ /* What: Wave Front Path Element. Why: The front wave is the page rising into the band. How: This fills the lower wave in the page's own gray. */ }


			</svg>


		</header>


	);


}

// #endregion PagHeaCom

// #endregion Components



// #region Exports

export { PagHeaCom }; // What: Named Export. Why: Each inner page opens with the band. How: This exports PagHeaCom.

// #endregion Exports


