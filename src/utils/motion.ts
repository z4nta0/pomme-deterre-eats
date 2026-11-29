


/**
 * motion.ts = Motion Helpers
 *
 * @summary
 * The helper that script-driven motion asks before it moves anything, such as
 * a smooth scroll to a section: whether the visitor asked their system for
 * reduced motion. The stylesheets turn their own transitions off through a
 * media query, which can't reach motion a script starts.
 *
 * Sections:
 *  - Helpers
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Helpers

// #region redMotFun

/**
 * redMotFun = Reduced Motion Function
 *
 * @summary
 * Whether the visitor asked for reduced motion, read from the
 * prefers-reduced-motion media query at the moment it's called, so a change
 * to the setting takes effect on the next motion.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param void - This function takes no parameters.
 *
 * @returns Whether motion should be skipped.
 *
 * @example
 * ```ts
 * redMotFun() // => true when the system asks for reduced motion
 * ```
 *
*/

function redMotFun () : boolean {


	return window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches; // What: Reduced Motion Return. Why: Motion a script starts has to respect the visitor's setting. How: This reads whether the reduced motion query matches right now.


}

// #endregion redMotFun

// #endregion Helpers



// #region Exports

export { redMotFun }; // What: Named Export. Why: Script-driven motion checks the setting before it moves. How: This exports redMotFun.

// #endregion Exports


