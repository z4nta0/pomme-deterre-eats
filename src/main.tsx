


// #region Imports

import { AppRooCom     } from './app.tsx';        // What: App Root Component. Why: This is the single component the whole site renders as. How: This is rendered inside the router below.
import { BrowserRouter } from 'react-router';     // What: Browser Router. Why: The routes read the real URL path. How: This wraps AppRooCom so every Route inside it can match against the address bar.
import { createRoot    } from 'react-dom/client'; // What: Create Root. Why: This is React's API for creating the root the site renders into. How: This is called once against index.html's `appMouDiv` element.
import { preRouFun     } from './app.tsx';        // What: Preload Route Function. Why: The first page shouldn't render until its code, split out from the app's, has loaded. How: This is awaited before the root renders.
import { StrictMode    } from 'react';            // What: Strict Mode. Why: Development builds should flag unsafe patterns early. How: This wraps the whole tree below.


import './styles/fonts.css';  // What: Fonts Stylesheet Import. Why: The site's own stylesheets assume the self-hosted font faces are already registered. How: This is imported first, purely for its side effect, so its @font-face rules register before styles.css is parsed.
import './styles/styles.css'; // What: Styles Stylesheet Import. Why: This is the site's global stylesheet, holding the tokens, reset, and shared styles every page relies on. How: This is imported purely for its side effect.

// #endregion Imports



/**
 * main.tsx = Main
 *
 * @summary
 * The site's entry point, loaded by index.html's module script and imported
 * nowhere else. It waits for the first page's code, and a place's detail on
 * a place's page, then creates the single React root on index.html's
 * `appMouDiv` element and renders AppRooCom into it, wrapped in StrictMode
 * for development checks and BrowserRouter for the URL-based routing between
 * the pages.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



await preRouFun( window.location.pathname ).catch( () => undefined ); // What: First Page Wait. Why: The first page should render whole at once, never an empty frame while its code loads. How: This waits for the page's code and detail, and goes on to render whatever happens, since a failed load has already asked the site to reload.



createRoot( document.getElementById( 'appMouDiv' )! ).render( // What: Root Render Call. Why: This is the site's only mount, rendering the whole app into index.html's mount element. How: This creates a React root on `appMouDiv` and renders AppRooCom inside StrictMode and the router. // What: Non-Null Note. Why: getElementById's return type allows null. How: index.html always ships the `appMouDiv` element, so the lookup can't come back empty.


	<StrictMode>{ /* What: Site Strict Mode. Why: Development builds should flag unsafe patterns early. How: This double-invokes renders and effects in development only, and does nothing in production. */ }


		<BrowserRouter>{ /* What: Site Browser Router. Why: The routes read the real URL path. How: This provides history-based routing to everything inside AppRooCom. */ }


			<AppRooCom />{ /* What: App Root Component. Why: This is the whole site. How: This renders AppRooCom's bar, routes, and footer. */ }


		</BrowserRouter>


	</StrictMode>


);


