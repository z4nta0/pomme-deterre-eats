


// #region Imports

import reaPluFun from '@vitejs/plugin-react'; // What: React Plugin Function. Why: Vite needs the React plugin to compile JSX. How: This is called first in the plugins array.


import { defineConfig } from 'vite';                        // What: Define Config. Why: Vite's config helper passes the config through with its types. How: This wraps VIT_CON_OBJ.
import { existsSync   } from 'node:fs';                     // What: Exists Sync. Why: A place without a detail file has no page. How: This checks for the file.
import { froSizFun    } from './src/hero-sizes.ts';         // What: Front Sizes Function. Why: A place's preload has to ask for the same copy of the hero's photo as the hero does. How: This works out the photo's drawn width from its shape.
import { mkdir        } from 'node:fs/promises';            // What: Make Directory. Why: The place pages are written into a folder of the build. How: This creates it.
import { PLA_REC_ARR  } from './src/core/places.ts';        // What: Place Record Array. Why: Each place with a page of its own gets a raw page carrying its preview. How: This reads the listings table.
import { readdir      } from 'node:fs/promises';            // What: Read Directory. Why: A place page preloads its hero's photo, whose built name carries a hash. How: This lists the built assets to find it.
import { readFile     } from 'node:fs/promises';            // What: Read File. Why: The place pages are copies of the built page. How: This reads the built index.html and _redirects, and each place's built photo.
import { readFileSync } from 'node:fs';                     // What: Read File Sync. Why: A place's raw page and the slim copies read its detail file, the list of pages before anything else runs. How: This reads a file whole.
import { resolve      } from 'node:path';                   // What: Resolve. Why: The place pages are written beside the built index.html. How: This joins the build folder with each file name.
import { writeFile    } from 'node:fs/promises';            // What: Write File. Why: Each place page and the updated rules are files of the build. How: This writes them.


import type { PlaDetTyp } from './src/core/place-details.ts'; // What: Place Detail Type. Why: A place page's preview reads the place's detail. How: This types the detail each page row holds.
import type { PlaRecTyp } from './src/core/places.ts';        // What: Place Record Type. Why: A place page's preview reads the place's listing. How: This types the listing each page row holds.
import type { Plugin    } from 'vite';                        // What: Plugin. Why: The page minifier and the place pages are Vite plugins. How: This types minHtmFun's and plaPagFun's returns, which type their hooks.
import type { Rollup    } from 'vite';                        // What: Rollup. Why: The place pages preload the scripts the build split out for them. How: This names the types of the bundle the build hands its plugins.

// #endregion Imports



/**
 * vite.config.ts = Vite Config
 *
 * @summary
 * The build and dev server config. It compiles React, reads CSS module class
 * names as camelCase keys, ships every imported asset as its own file rather
 * than a data URL, which the Content-Security-Policy would block, and, for
 * production builds only, compacts index.html, which Vite processes but never
 * minifies, so the page's comments, indentation, and JSON-LD whitespace stay
 * out of what visitors download. It also gives each place with a page of its
 * own a raw page carrying that place's link preview, served by the dev
 * server and written into the build, has each main page's raw page preload
 * what that page needs, writes the guide's llms.txt, writes a source map
 * beside each script, and preloads the font from the page.
 * The dev server's file watcher leaves out logs, the build, the photo
 * originals, and the test output. Every other
 * setting stays at Vite's default, including copying the files in public/
 * (such as Netlify's _headers) into the build untouched.
 *
 * Sections:
 *  - Types
 *  - Constants
 *  - Helpers
 *  - Exports
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Types

type PlaPagTyp = { detRecObj : PlaDetTyp, plaRecObj : PlaRecTyp }; // What: Place Page Type. Why: A place's raw page reads both its listing and its detail. How: This pairs them.

// #endregion Types



// #region Constants

const LIV_URL_STR = 'https://pommedeterreeats.com/';              // What: Live URL String. Why: A link preview needs absolute addresses for the page and its image. How: This is the live site's root, with its closing slash.
const MAI_PAG_ARR = [ 'about', 'contact', 'places', 'privacy' ]; // What: Main Pages Array. Why: Every main page but Home loads its own code after the app's, so each gets a raw page that asks for it early. How: Each entry is a page's address, its folder in src/pages, and its file's name.

// #endregion Constants



// #region Helpers

const detReaFun = ( sluStr : string ) : PlaDetTyp | undefined => { // What: Detail Read Function. Why: The config can't load the app's detail files the way the app does, since the app finds them through the bundler. How: This reads a place's detail file from disk, or gives undefined when the place has none.


	const detUrlObj = new URL( `./src/core/details/${ sluStr }.json`, import.meta.url ); // What: Detail URL Object. Why: Each place's detail file is named for its slug. How: This builds the file's address beside this config.



	return existsSync( detUrlObj ) ? JSON.parse( readFileSync( detUrlObj, 'utf8' ) ) as PlaDetTyp : undefined; // What: Detail Return. Why: A place without a file has no page. How: This parses the file, or gives undefined. // What: Type Assertion Note. Why: JSON.parse returns any. How: The file is a place's detail, which the app's own build types.


};



const PLA_PAG_ARR : PlaPagTyp[] = PLA_REC_ARR.flatMap( ( plaRecObj ) => { // What: Place Page Array. Why: Only a place with a page of its own gets a raw page of its own. How: This pairs each such place's listing with its detail.


	const detRecObj = detReaFun( plaRecObj.sluStr ); // What: Detail Record Object. Why: A place without a detail has no page. How: This reads the place's detail file, if it has one.



	return detRecObj ? [ { detRecObj, plaRecObj } ] : []; // What: Pair Return. Why: flatMap drops a place with no page. How: This returns the pair, or nothing.


} );



const webWidFun = ( webBufObj : Buffer ) : number => { // What: WebP Width Function. Why: A preload has to offer the same widths as the hero's own sources, and the large photo's width varies. How: This reads the width from the file's header, which each WebP format stores in its own place.


	const chuTypStr = webBufObj.toString( 'ascii', 12, 16 ); // What: Chunk Type String. Why: Extended, lossless, and plain lossy WebP files store the width differently. How: This reads the first chunk's type.



	return chuTypStr === 'VP8X' // What: Width Return. Why: The width is read where the file's format keeps it. How: This picks the reader by the chunk type.
		? 1 + webBufObj.readUIntLE( 24, 3 )                     // What: Extended Width. Why: An extended file stores the width less one in 3 bytes. How: This reads them and adds one.
		: chuTypStr === 'VP8L'                                  // What: Lossless Check. Why: A lossless file packs the width into its first bits. How: This checks the chunk type.
		? 1 + ( webBufObj.readUInt16LE( 21 ) & 0x3fff )         // What: Lossless Width. Why: A lossless file stores the width less one in 14 bits. How: This masks them and adds one.
		: webBufObj.readUInt16LE( 26 ) & 0x3fff;                // What: Lossy Width. Why: A plain lossy file stores the width in 14 bits of its frame header. How: This masks them.


};



const webHeiFun = ( webBufObj : Buffer ) : number => { // What: WebP Height Function. Why: A place's preload works out how wide the hero draws its photo from the photo's shape. How: This reads the height from the file's header, which each WebP format stores in its own place.


	const chuTypStr = webBufObj.toString( 'ascii', 12, 16 ); // What: Chunk Type String. Why: Extended, lossless, and plain lossy WebP files store the height differently. How: This reads the first chunk's type.



	return chuTypStr === 'VP8X' // What: Height Return. Why: The height is read where the file's format keeps it. How: This picks the reader by the chunk type.
		? 1 + webBufObj.readUIntLE( 27, 3 )                        // What: Extended Height. Why: An extended file stores the height less one in the 3 bytes after the width. How: This reads them and adds one.
		: chuTypStr === 'VP8L'                                     // What: Lossless Check. Why: A lossless file packs the height into the bits after the width. How: This checks the chunk type.
		? 1 + ( ( webBufObj.readUInt32LE( 21 ) >>> 14 ) & 0x3fff ) // What: Lossless Height. Why: A lossless file stores the height less one in the 14 bits after the width's. How: This shifts past the width, masks them, and adds one.
		: webBufObj.readUInt16LE( 28 ) & 0x3fff;                   // What: Lossy Height. Why: A plain lossy file stores the height in 14 bits after the width. How: This masks them.


};



const htmEscFun = ( rawTexStr : string ) : string => rawTexStr.replace( /&/g, '&amp;' ).replace( /'/g, '&#39;' ).replace( /</g, '&lt;' ).replace( />/g, '&gt;' ); // What: HTML Escape Function. Why: A place's text goes into single-quoted attributes and the title, and some names hold an ampersand. How: This escapes the characters that would break them.



// #region plaTagFun

/**
 * plaTagFun = Place Tag Function
 *
 * @summary
 * Rewrites the home page's raw HTML as a place's raw page, for link scrapers
 * and crawlers that never run the site's script. It swaps the page's title,
 * its description, and every Open Graph and Twitter tag that names the page,
 * its address, or its image for the place's own: its page title, its search
 * description, its address, and its preview image in public/previews. Every
 * other tag, the bundle's included, stays as it was, so the page still loads
 * the app, which renders the place as usual.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param htmTexStr - HTML Text String: The home page's HTML, as served or
 *                    built.
 * @param plaPagObj - Place Page Object: The place's listing and detail.
 *
 * @returns The place's raw page.
 *
 * @example
 * ```ts
 * plaTagFun(indHtmStr, plaPagObj) // => '<!doctype html>...'
 * ```
 *
*/

const plaTagFun = ( htmTexStr : string, plaPagObj : PlaPagTyp ) : string => { // What: Place Tag Function. Why: Each place's raw page has to name the place to link scrapers. How: This swaps each of the home page's tags for the place's.


	const plaAltStr = htmEscFun( `A photo of ${ plaPagObj.plaRecObj.namStr } behind its logo, its name, its town, and what it serves.` ); // What: Place Alternative String. Why: The preview image needs a description. How: This describes the card, naming the place without a possessive, which reads badly after a name such as Hot Jo’s & Cold Mo’s, and escapes it.
	const plaDesStr = htmEscFun( plaPagObj.detRecObj.seoStr );                                                                            // What: Place Description String. Why: The place's search description is its preview's summary too. How: This escapes it.
	const plaImaStr = `${ LIV_URL_STR }previews/${ plaPagObj.plaRecObj.sluStr }.jpg`;                                                     // What: Place Image String. Why: Each place's preview shows its own card. How: This is its card's absolute address.
	const plaTitStr = htmEscFun( plaPagObj.detRecObj.titStr );                                                                            // What: Place Title String. Why: The raw title and the preview's title match the page's own title. How: This escapes it.
	const plaUrlStr = `${ LIV_URL_STR }places/${ plaPagObj.plaRecObj.sluStr }`;                                                           // What: Place URL String. Why: The preview links to the place's own page. How: This is its absolute address.


	const tagRowArr : [ string, string ][] = [ // What: Tag Row Array. Why: Every tag the place changes is found and replaced the same way. How: Each row pairs a tag's name or property with its place value.


		[ 'description', plaDesStr ],         // What: Description Row. Why: Search listings and many previews read the plain description. How: This sets the place's.
		[ 'og:description', plaDesStr ],      // What: Open Graph Description Row. Why: Most previews show this summary. How: This sets the place's.
		[ 'og:image', plaImaStr ],            // What: Open Graph Image Row. Why: Most previews show this picture. How: This points at the place's own card.
		[ 'og:image:alt', plaAltStr ],        // What: Open Graph Image Alt Row. Why: The picture needs a description. How: This sets the card's.
		[ 'og:image:type', 'image/jpeg' ],    // What: Open Graph Image Type Row. Why: A place's card is a JPEG, since a photo makes a PNG too large. How: This names its type.
		[ 'og:title', plaTitStr ],            // What: Open Graph Title Row. Why: Most previews lead with this title. How: This sets the place's.
		[ 'og:url', plaUrlStr ],              // What: Open Graph URL Row. Why: The preview points at the place's page. How: This sets its address.
		[ 'twitter:description', plaDesStr ], // What: Twitter Description Row. Why: X shows this summary. How: This sets the place's.
		[ 'twitter:image', plaImaStr ],       // What: Twitter Image Row. Why: X shows this picture. How: This points at the place's own card.
		[ 'twitter:image:alt', plaAltStr ],   // What: Twitter Image Alt Row. Why: X describes the picture with this. How: This sets the card's.
		[ 'twitter:title', plaTitStr ]        // What: Twitter Title Row. Why: X leads with this title. How: This sets the place's.


	];



	return tagRowArr.reduce( ( curHtmStr, [ tagKeyStr, tagValStr ] ) => curHtmStr.replace( new RegExp( `(?<=<meta\\s+(?:name|property)='${ tagKeyStr }'\\s+content=)'[^']*'` ), () => `'${ tagValStr }'` ), htmTexStr.replace( /<title>[^<]*<\/title>/, () => `<title>${ plaTitStr }</title>` ) ); // What: Tagged Page Return. Why: Each tag is changed where it stands, so the page keeps its order and layout. How: This swaps the title, then each tag's single-quoted content value in turn, through replacer functions so a dollar sign in the text stays literal.


};

// #endregion plaTagFun



// #region preTagFun

/**
 * preTagFun = Preload Tag Function
 *
 * @summary
 * Builds the tags that have a raw page, a place's or Home's, fetch its
 * hero's photo while the app's script is still loading, rather than only
 * once the script has rendered the page. The photo is the page's largest
 * paint, so this is what a slow phone waits on. The tag offers the same
 * copies by width as the hero's own sources, with the sizes its function
 * works out from the photo's shape, the same as the hero's, so the
 * browser fetches the copy the hero will use. A photo with a portrait copy
 * for phones gets a second tag for it, each tag limited to the widths its
 * copies show at. A photo that isn't in the build gets no tag.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param assFilArr - Asset Files Array: The names of the built assets.
 * @param assDirStr - Asset Directory String: The built assets' folder.
 * @param phoNamStr - Photo Name String: The photo's file name, without its
 *                    size or extension.
 * @param sizGetFun - Sizes Get Function: Works out the sizes value from
 *                    the full photo's width and height, the same as the
 *                    page's own image.
 *
 * @returns A promise that resolves with the preload tags, or an empty string.
 *
 * @example
 * ```ts
 * preTagFun(assFilArr, assDirStr, '254-cafe-front', froSizFun) // => tags
 * ```
 *
*/

const preTagFun = async ( assFilArr : string[], assDirStr : string, phoNamStr : string, sizGetFun : ( froWidNum : number, froHeiNum : number ) => string ) : Promise< string > => { // What: Preload Tag Function. Why: A slow phone shouldn't wait for the app's script before fetching the hero's photo. How: This builds the preload tags from the photo's built copies.


	const froFilStr = assFilArr.find( ( assFilStr ) => new RegExp( `^${ phoNamStr }-[\\w-]{8}\\.webp$` ).test( assFilStr ) );        // What: Front File String. Why: The full photo's built name carries a hash. How: This finds the name that adds only a hash to the photo's own.
	const frmFilStr = assFilArr.find( ( assFilStr ) => new RegExp( `^${ phoNamStr }-medium-[\\w-]{8}\\.webp$` ).test( assFilStr ) ); // What: Front-Medium File String. Why: The medium copy's built name carries a hash too. How: This finds it the same way, if the photo has one.
	const frpFilStr = assFilArr.find( ( assFilStr ) => new RegExp( `^${ phoNamStr }-phone-[\\w-]{8}\\.webp$` ).test( assFilStr ) );  // What: Front-Phone File String. Why: Home's photo has a portrait copy for phones. How: This finds it the same way, if the photo has one.
	const frsFilStr = assFilArr.find( ( assFilStr ) => new RegExp( `^${ phoNamStr }-small-[\\w-]{8}\\.webp$` ).test( assFilStr ) );  // What: Front-Small File String. Why: The smaller copy's built name carries a hash too. How: This finds it the same way.



	if ( !froFilStr || !frsFilStr ) return ''; // What: Missing Photo Guard. Why: A photo without both copies has nothing to preload. How: This returns no tag.



	const froBufObj = await readFile( resolve( assDirStr, froFilStr ) ); // What: Front Buffer Object. Why: The photo's width and height are read from its header. How: This reads the built file.


	const froHeiNum = webHeiFun( froBufObj ); // What: Front Height Number. Why: The sizes value reads the photo's shape. How: This reads the height from the file's header.
	const froWidNum = webWidFun( froBufObj ); // What: Front Width Number. Why: The preload offers the full photo by its width, as the hero does, and the sizes value reads its shape. How: This reads the width from the file's header.



	const porTagStr = frpFilStr ? `<link rel='preload' as='image' href='/assets/${ frpFilStr }' media='(max-width: 480px)' fetchpriority='high'>` : ''; // What: Portrait Tag String. Why: At 480px wide and below the hero shows the portrait copy. How: This preloads it there alone, or is empty for a photo without one.
	const widMedStr = frpFilStr ? `media='not all and (max-width: 480px)' ` : '';                                                                        // What: Wide Media String. Why: A phone given the portrait copy shouldn't fetch the whole photo too. How: This limits the whole photo's tag to wider screens, where there's a portrait copy.



	return `${ porTagStr }<link rel='preload' as='image' href='/assets/${ frsFilStr }' imagesrcset='${ frmFilStr ? `/assets/${ frmFilStr } 800w, ` : '' }/assets/${ frsFilStr } 1280w, /assets/${ froFilStr } ${ froWidNum }w' imagesizes='${ sizGetFun( froWidNum, froHeiNum ) }' ${ widMedStr }fetchpriority='high'>`; // What: Tags Return. Why: The browser should choose the same copy the hero will. How: This offers every copy by width at the sizes the hero gives, fetched first, after the portrait copy's tag.


};

// #endregion preTagFun



// #region modTagFun

/**
 * modTagFun = Module Tag Function
 *
 * @summary
 * Builds the tags that have a raw page fetch the scripts and stylesheets its
 * page needs while the app's own script is still loading: the page's code,
 * a place's detail on a place's page, each split out by the build, and the
 * shared code they import. What the built page already loads, the app's own
 * script, what it imports, and their stylesheets, is left out. A stylesheet
 * is only fetched early here, not applied, so it never holds up the first
 * paint, and the app applies it when it loads the page.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param bunOutObj - Bundle Output Object: The bundle the build wrote.
 * @param modEndArr - Module Ends Array: The source files the page loads, each
 *                    as the end of its path.
 *
 * @returns The preload tags, joined, or an empty string.
 *
 * @example
 * ```ts
 * modTagFun(bunOutObj, ['/src/pages/about/about.tsx']) // => '<link ...>'
 * ```
 *
*/

const modTagFun = ( bunOutObj : Rollup.OutputBundle, modEndArr : string[] ) : string => { // What: Module Tag Function. Why: A slow phone shouldn't wait for the app's script before fetching the page's own. How: This lists the page's scripts and stylesheets as preload tags.


	const chuOutArr = Object.values( bunOutObj ).filter( ( bunIteObj ) => bunIteObj.type === 'chunk' );                                                                                                        // What: Chunk Output Array. Why: Only the bundle's scripts are walked. How: This keeps its chunks, each of which lists its own stylesheets.
	const entChuObj = chuOutArr.find( ( chuIteObj ) => chuIteObj.isEntry );                                                                                                                                    // What: Entry Chunk Object. Why: The built page already loads the app's own script. How: This finds it.
	const fouSetObj = new Set< string >( [ entChuObj?.fileName ?? '', ...entChuObj?.imports ?? [] ] );                                                                                                         // What: Found Set Object. Why: A script the page already loads, or one already listed, isn't listed again. How: This starts with the app's script and its imports.
	const appStySet = new Set( chuOutArr.flatMap( ( chuIteObj ) => fouSetObj.has( chuIteObj.fileName ) ? [ ...chuIteObj.viteMetadata?.importedCss ?? [] ] : [] ) );                                            // What: App Styles Set. Why: The built page already loads the app's own stylesheets. How: This gathers those of the app's script and its imports.
	const pagFilArr = chuOutArr.flatMap( ( chuIteObj ) => modEndArr.some( ( modEndStr ) => chuIteObj.facadeModuleId?.endsWith( modEndStr ) ) ? [ chuIteObj.fileName ] : [] );                                  // What: Page Files Array. Why: The page's own files are where the walk starts. How: This finds the chunk built from each.
	const styFilSet = new Set< string >();                                                                                                                                                                     // What: Style Files Set. Why: Two scripts can share a stylesheet, which needs one tag. How: This gathers the page's stylesheets once each.

	const tagFilArr : string[] = [];                                                                                                                             // What: Tag Files Array. Why: Each script the page needs gets one tag. How: This gathers their names.


	while ( pagFilArr.length > 0 ) { // What: Import Walk Loop. Why: A split-out script may import shared code split out beside it. How: This takes each script in turn, lists it, and queues what it imports.


		const chuFilStr = pagFilArr.pop()!; // What: Chunk File String. Why: Each script is handled once. How: This takes the next one. // What: Non-Null Note. Why: The loop runs only while the list holds a name. How: The list isn't empty here.


		if ( fouSetObj.has( chuFilStr ) ) continue; // What: Seen Guard. Why: A script is listed once, and the app's own aren't listed. How: This skips one already found.



		const chuCurObj = chuOutArr.find( ( chuIteObj ) => chuIteObj.fileName === chuFilStr ); // What: Chunk Current Object. Why: The script's imports and stylesheets are needed too. How: This finds its chunk by its file name.


		fouSetObj.add( chuFilStr ); // What: Found Add Call. Why: The script shouldn't be listed twice. How: This marks it found.

		tagFilArr.push( chuFilStr );                    // What: Tag File Push. Why: The script gets a tag. How: This lists it.
		pagFilArr.push( ...chuCurObj?.imports ?? [] ); // What: Imports Push. Why: What the script imports is needed too. How: This queues its imports.


		for ( const styFilStr of chuCurObj?.viteMetadata?.importedCss ?? [] ) if ( !appStySet.has( styFilStr ) ) styFilSet.add( styFilStr ); // What: Style Files Loop. Why: The page can't show until its stylesheets load too. How: This lists each one the app's own page doesn't already load.


	}



	return [ // What: Tags Return. Why: The tags go into the page's head. How: This builds a tag for each stylesheet and each script, in the CORS mode the app loads both in, so it reuses them.


		...Array.from( styFilSet, ( styFilStr ) => `<link rel='preload' as='style' crossorigin href='/${ styFilStr }'>` ), // What: Style Tags Spread. Why: Each stylesheet is fetched early. How: This builds a preload tag for each.
		...tagFilArr.map( ( tagFilStr ) => `<link rel='modulepreload' crossorigin href='/${ tagFilStr }'>` )                 // What: Script Tags Spread. Why: Each script is fetched early. How: This builds a modulepreload tag for each.


	].join( '' );


};

// #endregion modTagFun



// #region llmTexFun

/**
 * llmTexFun = Large Language Model Text Function
 *
 * @summary
 * Builds the site's llms.txt, a Markdown summary of the guide for AI
 * assistants, which read it to learn what a site holds before they read its
 * pages. It opens with the guide's name and a one-line summary, then links
 * each of the main pages with a line on what it holds, then each listed place
 * with a page of its own, with the sentence its card shows. The places come
 * from the listings table, so the file never falls behind it.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param void - This function takes no parameters.
 *
 * @returns The file's text.
 *
 * @example
 * ```ts
 * llmTexFun() // => '# Lake Pomme de Terre Eats\n\n> A guide to ...'
 * ```
 *
*/

const llmTexFun = () : string => { // What: Large Language Model Text Function. Why: AI assistants look for llms.txt to learn what a site holds. How: This writes the guide's summary and links as Markdown.


	const pagLinArr = [ // What: Page Line Array. Why: Each main page gets a line saying what it holds. How: Each row is a Markdown link and its description.


		`- [Home](${ LIV_URL_STR }): What the guide is, with a few places picked at random.`,
		`- [Places](${ LIV_URL_STR }places): Every place to eat, with a search, town and kind filters, and distances from each town.`,
		`- [About](${ LIV_URL_STR }about): Who’s behind the guide and how it’s kept current.`,
		`- [Contact](${ LIV_URL_STR }contact): How an owner adds or updates a place, and how anyone sends a tip or a question.`,
		`- [Privacy](${ LIV_URL_STR }privacy): What the guide does with a visitor’s information.`


	];

	const plaLinArr = PLA_PAG_ARR.filter( ( plaPagObj ) => !plaPagObj.plaRecObj.unlBoo ).map( ( plaPagObj ) => `- [${ plaPagObj.plaRecObj.namStr }](${ LIV_URL_STR }places/${ plaPagObj.plaRecObj.sluStr }): ${ plaPagObj.plaRecObj.desStr }` ); // What: Place Line Array. Why: Each listed place's page is worth reading on its own. How: This links each one with the sentence its card shows.



	return [ // What: Text Return. Why: The file reads as one Markdown document. How: This joins the title, the summary, and both lists with blank lines between them.


		'# Lake Pomme de Terre Eats',
		'> A guide to every place to eat around Lake Pomme de Terre in southwest Missouri, with each place’s menu, hours, and directions.',
		'The guide is one neighbor’s project, free to use, with no ads or paid listings. Each place below has a page of its own.',
		`## Pages\n\n${ pagLinArr.join( '\n' ) }`,
		`## Places\n\n${ plaLinArr.join( '\n' ) }`


	].join( '\n\n' ) + '\n';


};

// #endregion llmTexFun



// #region plaPagFun

/**
 * plaPagFun = Place Pages Function
 *
 * @summary
 * Builds the Vite plugin that gives every place with a page of its own a raw
 * page carrying its link preview. On the dev server it rewrites the page it
 * serves for a place's address, so during development a place's raw page
 * carries its own tags, as the built site does. After a production build it
 * writes one copy of the built index.html per place, as
 * places/<slug>.html, through plaTagFun, with preloads of the place's hero
 * photo from preTagFun and of its page's scripts and styles from modTagFun.
 * It writes one copy per page in MAI_PAG_ARR too, as pages/<name>.html, with
 * that page's preloads, then adds the preloads of Home's photo to index.html
 * itself. It puts a rewrite rule for each of those addresses ahead of the
 * site's catch-all in _redirects, so Netlify serves each page's own raw page
 * at its address, while every other path still loads index.html. It also
 * writes llms.txt, the guide's summary for AI assistants, from llmTexFun.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param void - This function takes no parameters.
 *
 * @returns The plugin object, for the config's plugins array.
 *
 * @example
 * ```ts
 * plaPagFun() // => { closeBundle, generateBundle, name, transformIndexHtml }
 * ```
 *
*/

const plaPagFun = () : Plugin => { // What: Place Pages Function. Why: Link scrapers read only a page's raw HTML, so each place needs a raw page of its own. How: This returns a plugin that serves and writes them.


	let bunRecObj : { bunOutObj : Rollup.OutputBundle, outStr : string } | undefined; // What: Bundle Record Object. Why: The pages are written only after a production build, into its output folder, and preload scripts whose built names carry hashes. How: This holds the build's bundle and output folder once a build has made them, and stays undefined on the dev server.



	return { // What: Plugin Return. Why: Vite runs each hook at its own stage. How: This returns the plugin's hooks.


		name : 'place-pages', // What: Name. Why: Vite reports a plugin's warnings and errors under its name. How: This names the plugin.

		closeBundle : async () => { // What: Close Bundle Hook. Why: The place pages copy the built page, which exists only once the build is written. How: This writes each place's page and its rewrite rules after the build.


			const bunCurObj = bunRecObj; // What: Bundle Current Object. Why: The place pages are written inside callbacks, where TypeScript can't see the build guard still holds. How: This keeps the record as it is now.


			if ( !bunCurObj ) return; // What: Build Guard. Why: The dev server writes nothing, and nor does a build that failed before writing its bundle. How: This returns early without a bundle.



			const assDirStr = resolve( bunCurObj.outStr, 'assets' );                                                                                                            // What: Asset Directory String. Why: Each place page preloads its photo from the built assets. How: This is their folder.
			const assFilArr = await readdir( assDirStr );                                                                                                                         // What: Asset Files Array. Why: The photos' built names carry hashes. How: This lists the folder's files.
			const indHtmStr = await readFile( resolve( bunCurObj.outStr, 'index.html' ), 'utf8' );                                                                                // What: Index HTML String. Why: Every place page starts from the built page, bundle tags and all. How: This reads it.
			const redPatStr = resolve( bunCurObj.outStr, '_redirects' );                                                                                                          // What: Redirects Path String. Why: The rewrite rules go into the built copy of _redirects. How: This is its path.
			const redTexStr = await readFile( redPatStr, 'utf8' );                                                                                                                // What: Redirects Text String. Why: The place rules go ahead of the site's existing rules. How: This reads the built copy.
			const maiRulStr = MAI_PAG_ARR.map( ( pagNamStr ) => `/${ pagNamStr }    /pages/${ pagNamStr }.html    200` ).join( '\n' ); // What: Main Rules String. Why: Each main page's address has to serve its own raw page rather than index.html, which is Home's. How: This writes a rewrite rule per page.
			const plaRulStr = PLA_PAG_ARR.map( ( plaPagObj ) => `/places/${ plaPagObj.plaRecObj.sluStr }    /places/${ plaPagObj.plaRecObj.sluStr }.html    200` ).sort().join( '\n' ); // What: Place Rules String. Why: Each place's address has to serve its own page rather than index.html. How: This writes a rewrite rule per place, sorted by address, since each matches only its own.


			await mkdir( resolve( bunCurObj.outStr, 'pages' ), { recursive : true } );  // What: Pages Folder Call. Why: The main pages' raw pages sit in a folder of their own, apart from places/, which shares a name with an address. How: This creates it in the build.
			await mkdir( resolve( bunCurObj.outStr, 'places' ), { recursive : true } ); // What: Places Folder Call. Why: The pages sit under places/, beside the addresses they serve. How: This creates the folder in the build.

			await Promise.all( PLA_PAG_ARR.map( async ( plaPagObj ) => writeFile( resolve( bunCurObj.outStr, 'places', `${ plaPagObj.plaRecObj.sluStr }.html` ), plaTagFun( indHtmStr, plaPagObj ).replace( '</head>', `${ await preTagFun( assFilArr, assDirStr, `${ plaPagObj.plaRecObj.sluStr }-front`, froSizFun ) }${ modTagFun( bunCurObj.bunOutObj, [ '/src/pages/place-detail/place-detail.tsx', `/src/core/details/${ plaPagObj.plaRecObj.sluStr }.json` ] ) }</head>` ) ) ) ); // What: Place Pages Write. Why: Each place needs its own raw page, which fetches its hero's photo and its page's scripts and styles early. How: This writes one tagged copy of the built page per place, its preloads added at the end of its head.

			await Promise.all( MAI_PAG_ARR.map( ( pagNamStr ) => writeFile( resolve( bunCurObj.outStr, 'pages', `${ pagNamStr }.html` ), indHtmStr.replace( '</head>', `${ modTagFun( bunCurObj.bunOutObj, [ `/src/pages/${ pagNamStr }/${ pagNamStr }.tsx` ] ) }</head>` ) ) ) ); // What: Main Pages Write. Why: Without its own raw page, a main page's code and styles would be fetched only once the app's script had run. How: This writes a copy of the built page per main page, with preloads of what that page loads.

			await writeFile( resolve( bunCurObj.outStr, 'index.html' ), indHtmStr.replace( '</head>', `${ await preTagFun( assFilArr, assDirStr, 'lake-sunrise', () => '100vw' ) }</head>` ) ); // What: Home Page Write. Why: Home's largest paint is its hero's photo, which the browser would otherwise find only once the app's script had run. How: This adds the photo's preloads to the built page itself, at the screen's full width, which Home's photo spans, after the other pages' copies were taken from it, so of the real pages only Home fetches the photo.

			await writeFile( resolve( bunCurObj.outStr, 'llms.txt' ), llmTexFun() ); // What: AI Summary Call. Why: AI assistants look for llms.txt at the site's root. How: This writes the guide's summary into the build.

			await writeFile( redPatStr, `# What: Place Page Rules. Why: Each place's address serves its own raw page, which carries its link preview. How: These rewrite each place's address to its page, ahead of the catch-all.\n${ plaRulStr }\n\n\n\n# What: Main Page Rules. Why: Each main page but Home has a raw page that fetches its own scripts and styles early. How: These rewrite each page's address to its raw page, ahead of the catch-all.\n${ maiRulStr }\n\n\n\n${ redTexStr }` ); // What: Redirects Write. Why: The place and main page rules must come before the catch-all, which would otherwise answer every address. How: This writes them ahead of the existing rules.


		},


		generateBundle : ( outOptObj, genBunObj ) => { // What: Generate Bundle Hook. Why: The place pages preload scripts the build names, and are written into its output folder. How: This keeps the bundle and the folder for closeBundle, which runs only for a build.


			bunRecObj = { bunOutObj : genBunObj, outStr : outOptObj.dir ?? '' }; // What: Bundle Record Assignment. Why: closeBundle needs both. How: This stores the bundle and the build's output folder.


		},

		transformIndexHtml : ( htmTexStr, cotIndObj ) => { // What: Transform Index HTML Hook. Why: On the dev server, a place's address should serve the place's own tags, as the built site does. How: This rewrites the page for a place's address and leaves every other page alone.


			const reqPatStr = new URL( cotIndObj.originalUrl ?? '/', LIV_URL_STR ).pathname;                         // What: Requested Path String. Why: The requested address names the place, if any. How: This reads the path without its query.
			const plaPagObj = PLA_PAG_ARR.find( ( plaCurObj ) => reqPatStr === `/places/${ plaCurObj.plaRecObj.sluStr }` ); // What: Place Page Object. Why: Only a place's address gets a place's tags. How: This finds the place, if the address names one.



			return plaPagObj ? plaTagFun( htmTexStr, plaPagObj ) : htmTexStr; // What: Page Return. Why: Every other page keeps the home page's tags. How: This returns the place's page or the page as it was.


		}


	};


};

// #endregion plaPagFun



// #region detSliFun

/**
 * detSliFun = Detail Slim Function
 *
 * @summary
 * Builds the Vite plugin that makes the cut-down copy of a place's detail
 * file the app loads with every page: just the place's colors and its
 * Facebook page, which the bar, the footer, and the cards read. The app asks
 * for a detail file with a ?slim query, and this answers with a module
 * whose default export holds only those two fields, so the rest of the
 * file, its menu most of all, loads only on the place's own page. It runs
 * before Vite's own handling of the file.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param void - This function takes no parameters.
 *
 * @returns The plugin object, for the config's plugins array.
 *
 * @example
 * ```ts
 * detSliFun() // => { enforce, load, name }
 * ```
 *
*/

const detSliFun = () : Plugin => ({ // What: Detail Slim Function. Why: Every page needs each place's colors, but only a place's own page needs its menu. How: This returns a Vite plugin that answers a detail file's ?slim request with the colors and Facebook page alone.


	enforce : 'pre',         // What: Enforce. Why: The cut-down copy has to be made before Vite reads the file as JSON. How: This runs the plugin ahead of Vite's own.
	name    : 'detail-slim', // What: Name. Why: Vite reports a plugin's warnings and errors under its name. How: This names the plugin.

	load : ( modIdeStr ) => { // What: Load Hook. Why: The cut-down copy replaces the file's contents. How: This answers a ?slim detail request, and leaves every other file to Vite.


		if ( !modIdeStr.endsWith( '.json?slim' ) ) return null; // What: Other File Guard. Why: Only a slim request is cut down. How: This leaves every other file to Vite.



		const detRecObj = JSON.parse( readFileSync( modIdeStr.slice( 0, -'?slim'.length ), 'utf8' ) ) as PlaDetTyp; // What: Detail Record Object. Why: The cut-down copy is taken from the whole file. How: This reads and parses the file without its query. // What: Type Assertion Note. Why: JSON.parse returns any. How: The file is a place's detail.



		return `export default ${ JSON.stringify( { facStr : detRecObj.facStr, theObj : detRecObj.theObj } ) };`; // What: Slim Return. Why: The app reads only these two fields from every page. How: This hands Vite a module whose default export is the cut-down detail, which leaves out a missing Facebook page.


	}


});

// #endregion detSliFun



// #region fonPreFun

/**
 * fonPreFun = Font Preload Function
 *
 * @summary
 * Builds the Vite plugin that has the shipped page fetch the site's font
 * alongside its stylesheet. The font is named only inside the stylesheet,
 * so the browser otherwise finds it only once the stylesheet has arrived,
 * a step later, and the text waits on it. For production builds only, this
 * adds a preload of every font file in the bundle to the page's head, in
 * the CORS mode a font face fetches in, so the preload is the copy the
 * page uses. The place pages are copies of this page, so they carry it too.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param void - This function takes no parameters.
 *
 * @returns The plugin object, for the config's plugins array.
 *
 * @example
 * ```ts
 * fonPreFun() // => { apply, name, transformIndexHtml }
 * ```
 *
*/

const fonPreFun = () : Plugin => ({ // What: Font Preload Function. Why: The text shouldn't wait for the stylesheet before its font starts loading. How: This returns a build-only Vite plugin that preloads the font from the page itself.


	apply : 'build',        // What: Apply. Why: Only a build knows the font's hashed name. How: This runs the plugin only during npm run build.
	name  : 'font-preload', // What: Name. Why: Vite reports a plugin's warnings and errors under its name. How: This names the plugin.

	transformIndexHtml : ( htmTexStr, cotIndObj ) => ({ // What: Transform Index HTML Hook. Why: The preload belongs in the page's head. How: This keeps the page and adds a tag for each font in the bundle.


		html : htmTexStr, // What: HTML. Why: The page itself stays as it is. How: This hands it back unchanged.
		tags : Object.keys( cotIndObj.bundle ?? {} ).filter( ( bunFilStr ) => bunFilStr.endsWith( '.woff2' ) ).map( ( bunFilStr ) => ({ attrs : { as : 'font', crossorigin : '', href : `/${ bunFilStr }`, rel : 'preload', type : 'font/woff2' }, injectTo : 'head' as const, tag : 'link' }) ) // What: Tags. Why: Each font the stylesheet loads should start loading with the page. How: This adds a preload link for each built font file, in the anonymous CORS mode a font face uses. // What: Type Assertion Note. Why: Vite's tag type takes only its named spots. How: The as const keeps 'head' a literal.


	})


});

// #endregion fonPreFun



// #region minHtmFun

/**
 * minHtmFun = Minify HTML Function
 *
 * @summary
 * Builds the Vite plugin that compacts the shipped index.html. Vite injects
 * the bundle's script and stylesheet tags into the page but otherwise ships
 * it as written, with every comment and indentation level the formatting
 * rules give it. For production builds only, this re-serializes the
 * page's JSON-LD on one line, which also fails the build if that JSON is
 * ever invalid, strips the page's HTML comments and the comment inside its
 * external script tag, trims every line, and drops blank lines. The
 * newlines between lines are kept, so text wrapped across lines keeps the
 * space between its words. It runs after Vite's own transforms, so the tags
 * Vite injects are compacted too. The dev server serves the page as written.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param void - This function takes no parameters.
 *
 * @returns The plugin object, for the config's plugins array.
 *
 * @example
 * ```ts
 * minHtmFun() // => { apply, name, transformIndexHtml }
 * ```
 *
*/

const minHtmFun = () : Plugin => ({ // What: Minify HTML Function. Why: index.html ships as written unless something minifies it. How: This returns a build-only Vite plugin that does.


	apply : 'build',               // What: Apply. Why: The dev server should serve the page as written. How: This runs the plugin only during npm run build.
	name  : 'minify-shipped-page', // What: Name. Why: Vite reports a plugin's warnings and errors under its name. How: This names the plugin.

	transformIndexHtml : { // What: Transform Index HTML Hook. Why: Vite processes index.html but doesn't minify it. How: This compacts the page after Vite's own changes.


		order : 'post', // What: Order. Why: The page should be compacted only after Vite has injected the bundle's script and stylesheet tags. How: This runs after Vite's own transforms.

		handler : ( htmTexStr ) => { // What: Handler. Why: This is the plugin's actual work. How: This compacts the structured data, strips comments, then drops indentation and blank lines.


			return htmTexStr                                                                               // What: Compacted Page Return. Why: Vite writes whatever this returns as the shipped page. How: This chains each compaction over the page's text.
				.replace( /(?<=<script type='application\/ld\+json'>)[\s\S]*?(?=<\/script>)/g, ( jsoTexStr ) => JSON.stringify( JSON.parse( jsoTexStr ) ) ) // What: JSON-LD Compaction. Why: Structured data reads the same without its indentation, and invalid JSON should stop the build rather than ship. How: This parses each JSON-LD script's contents and writes them back on one line.
				.replace( /(<script\b[^>]*\bsrc=[^>]*>)\s*(?:\/\*[\s\S]*?\*\/\s*)+(<\/script>)/g, '$1$2' ) // What: External Script Comment Strip. Why: An external script's only content is its comment. How: This empties the tag.
				.replace( /<!--[\s\S]*?-->/g, '' )                                                         // What: HTML Comment Strip. Why: Comments mean nothing to the browser. How: This removes every HTML comment.
				.split( '\n' )                                                                             // What: Line Split. Why: Indentation and blank lines are dropped line by line. How: This splits the page into lines.
				.map( ( linTexStr ) => linTexStr.trim() )                                                  // What: Indentation Trim. Why: Indentation means nothing to the browser. How: This trims each line.
				.filter( Boolean )                                                                         // What: Blank Line Filter. Why: Blank lines mean nothing to the browser. How: This drops every empty line.
				.join( '\n' );                                                                             // What: Line Join. Why: The page has to be one string again. How: This rejoins the remaining lines with newlines, which keep the spaces between words in wrapped text.


		}


	}


});

// #endregion minHtmFun


const VIT_CON_OBJ = defineConfig({ // What: Vite Config Object. Why: Vite reads its whole configuration from this file's default export. How: This builds the config, including the minHtmFun plugin above.


	build   : { assetsInlineLimit : 0, sourcemap : true },                                                        // What: Build. Why: The Content-Security-Policy in public/_headers allows images and fonts only from the site's own origin, which rules out the data URLs Vite would otherwise inline small files as, and a live error is easier to trace in readable source. How: This sets the inline limit to zero, so every imported asset ships as its own fingerprinted file, and writes a source map beside each script, which only a browser's developer tools download; the source is public on GitHub already.
	css     : { modules : { localsConvention : 'camelCaseOnly' } },                                               // What: CSS. Why: CSS modules expose each class name as a camelCase key only, so a modifier class such as `.butBasAnc--primary` is read as cssModObj.butBasAncPrimary, per the CSS modules rules. How: This sets the locals convention.
	plugins : [ detSliFun(), reaPluFun(), fonPreFun(), minHtmFun(), plaPagFun() ],                                // What: Plugins. Why: Vite builds the site through these plugins, in this order. How: This lists the slim details, React, the font preload, the page minifier, and the place pages.
	server  : { watch : { ignored : [ '**/*.log', '**/design/photos/**', '**/dist/**', '**/tests/output/**' ] } } // What: Server. Why: A test run writes hundreds of files a second into the test output, and the place photo originals are large, so watching them keeps every dev server busy for nothing. How: This leaves logs, the build, the photo originals, and the test output out of the dev server's file watcher.


});

// #endregion Helpers



// #region Exports

export default VIT_CON_OBJ; // What: Default Export. Why: Vite reads its config from this file's default export. How: This exports VIT_CON_OBJ.

// #endregion Exports


