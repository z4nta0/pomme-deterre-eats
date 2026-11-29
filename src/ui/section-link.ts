


// #region Imports

import { redMotFun } from '../utils/motion.ts'; // What: Reduced Motion Function. Why: A section link's smooth scroll has to respect the reduced motion setting. How: secCliFun asks it before choosing the scroll behavior.

// #endregion Imports



/**
 * section-link.ts = Section Link
 *
 * @summary
 * How a link to a section of the page showing reaches it without leaving the
 * section's hash in the address. Such a link keeps its real address, the
 * page's path and the section's ID, so a Ctrl, Cmd, Shift, Alt, or middle
 * click is left to the browser, which opens that address its own way, and the
 * page it opens jumps to the section and clears the hash itself. A plain
 * click scrolls to the section in place. Adapted from reese-roofing's, whose
 * links also reach a section from another page; here a section link only
 * shows on the page that holds its section, so it never navigates.
 *
 * Sections:
 *  - Helpers
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Helpers

// #region modCliFun

/**
 * modCliFun = Modified Click Function
 *
 * @summary
 * Whether a click on a link should be left to the browser: one made with a
 * modifier key held (Ctrl or Cmd to open a new tab, Shift for a new window,
 * Alt to download) or with any button but the main one. A link's handler
 * returns early when this is true, so the browser handles the link's own
 * address its usual way.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param cliEveObj - Click Event Object: The link's click event.
 *
 * @returns Whether the browser should handle the click itself.
 * @see {@link modCliBoo}
 *
 * @example
 * ```ts
 * modCliFun(cliEveObj) // => false for a plain click
 * ```
 *
*/

function modCliFun ( cliEveObj : React.MouseEvent< HTMLAnchorElement > ) : boolean {


	const altKeyBoo = cliEveObj.altKey;       // What: Alt Key Boolean. Why: An Alt click is one the browser handles its own way. How: This reads whether Alt was held.
	const conKeyBoo = cliEveObj.ctrlKey;      // What: Control Key Boolean. Why: Ctrl-click opens a new tab on Windows and Linux. How: This reads whether Ctrl was held.
	const metKeyBoo = cliEveObj.metaKey;      // What: Meta Key Boolean. Why: Cmd-click opens a new tab on a Mac. How: This reads whether Cmd was held.
	const othButBoo = cliEveObj.button !== 0; // What: Other Button Boolean. Why: A click with any button but the main one belongs to the browser. How: This checks the click wasn't made with the main button.
	const shiKeyBoo = cliEveObj.shiftKey;     // What: Shift Key Boolean. Why: Shift-click opens a new window. How: This reads whether Shift was held.

	const modCliBoo = metKeyBoo || conKeyBoo || shiKeyBoo || altKeyBoo || othButBoo; // What: Modified Click Boolean. Why: Any one of these means the visitor asked the browser to handle the link its own way. How: This combines them.



	return modCliBoo; // What: Modified Click Return. Why: The link's handler decides from this whether to step aside. How: This hands back the combined answer.


}

// #endregion modCliFun



// #region secCliFun

/**
 * secCliFun = Section Click Function
 *
 * @summary
 * The click handler a section link calls with its section's ID. A modified
 * click is left to the browser. Any other click stops the browser's own jump
 * to the hash, which would leave it in the address, and scrolls the element
 * with that ID into view, smoothly unless the visitor asked for reduced
 * motion. It expects the section on the page showing, and reports whether it
 * handled the click.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param cliEveObj - Click Event Object: The link's click event.
 * @param secIdeStr - Section Identifier String: The ID of the section the
 *                    link leads to.
 *
 * @returns Whether it handled the click, false for a modified one.
 *
 * @example
 * ```ts
 * secCliFun(cliEveObj, 'menu') // => true, after scrolling to the menu
 * ```
 *
*/

function secCliFun ( cliEveObj : React.MouseEvent< HTMLAnchorElement >, secIdeStr : string ) : boolean {


	if ( modCliFun( cliEveObj ) ) return false; // What: Modified Click Guard. Why: A Ctrl, Cmd, Shift, or Alt click asks the browser to handle the link its own way. How: This leaves the click alone and reports it unhandled.



	cliEveObj.preventDefault(); // What: Default Navigation Cancel. Why: The browser would otherwise follow the link itself, leaving the hash in the address. How: This stops the link's own navigation.

	document.getElementById( secIdeStr )?.scrollIntoView( { behavior : redMotFun() ? 'auto' : 'smooth' } ); // What: Section Scroll Call. Why: The visitor should land on the section they chose. How: This scrolls the element with the section's ID into view, jumping instead of gliding under reduced motion.



	return true; // What: Handled Click Return. Why: A caller may want to react, such as by closing a menu. How: This reports the click handled.


}

// #endregion secCliFun

// #endregion Helpers



// #region Exports

export { modCliFun, secCliFun }; // What: Named Exports. Why: The bar's skip link and its section links share these. How: This exports both functions.

// #endregion Exports


