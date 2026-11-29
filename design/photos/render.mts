


// #region Imports

import { chromium      } from '@playwright/test'; // What: Chromium. Why: The photos are resized and encoded in a real browser's canvas, the one image tool every machine running the tests already has. How: This launches Playwright's Chromium.
import { fileURLToPath } from 'node:url';         // What: File URL To Path. Why: The source and output paths are resolved from this script's own location. How: This turns a file URL into a path.
import { readFileSync  } from 'node:fs';          // What: Read File Sync. Why: Each original is handed to the browser as data. How: This reads it from its place's folder.
import { writeFileSync } from 'node:fs';          // What: Write File Sync. Why: Each finished photo is saved into src. How: This writes its bytes.

// #endregion Imports



/**
 * render.mts = Place Photo Renderer
 *
 * @summary
 * Rebuilds the photos and logos the places' pages show from the originals in
 * this folder, one folder per place, which git ignores since they're large.
 * Each row of PHO_REC_ARR names an original, where its copy goes under
 * src/assets/places, and the size the copy is cut to: the original is
 * cropped about its center to that shape, scaled down to that size, three
 * times the largest size the site shows it at and never larger than the
 * original, and encoded as WebP at 0.85 quality. The originals are JPEGs,
 * logos included, so each is encoded as a photograph. Run it with npm run
 * photos whenever a photo is added or replaced, or a display size changes; a
 * row whose original isn't on this machine is skipped with a message, since
 * its copy is already in the repo.
 *
 * Sections:
 *  - Constants
 *  - Module Init
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const OUT_DIR_STR = fileURLToPath( new URL( '../../src/assets/places/', import.meta.url ) ); // What: Output Directory String. Why: The pages import each copy from one folder. How: This resolves src/assets/places from this script's folder.
const PHO_DIR_STR = fileURLToPath( new URL( './', import.meta.url ) );                       // What: Photo Directory String. Why: The originals live in folders beside this script. How: This resolves this script's own folder.
const WEB_QUA_NUM = 0.85;                                                                    // What: WebP Quality Number. Why: Each copy should be as small as it can be with no visible loss. How: This is the quality every copy is encoded at.

type PhoRecTyp = { heiNum : number, outStr : string, souStr : string, widNum : number }; // What: Photo Record Type. Why: Each photo is rebuilt from the same four facts. How: This names its copy's height and width in pixels, its copy's file name, and its original's path under this folder.

// #region PHO_REC_ARR

/**
 * PHO_REC_ARR = Photo Record Array
 *
 * @summary
 * Every photo the places' pages show. Every row shares the PhoRecTyp shape,
 * so its fields carry no comments of their own:
 *
 * - `heiNum` (Number): Height Number, the copy's height in pixels.
 *
 * - `outStr` (String): Output String, the copy's file name under
 *   src/assets/places.
 *
 * - `souStr` (String): Source String, the original's path under this folder.
 *
 * - `widNum` (Number): Width Number, the copy's width in pixels, three times
 *   the largest width the site shows it at, rounded down.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const PHO_REC_ARR : PhoRecTyp[] = [ // What: Photo Record Array. Why: Every photo is rebuilt from one list. How: Each row names an original, its copy, and the size the copy is cut to.


	{ // What: 254 Cafe Front Row. Why: 254 Cafe's hero shows the front of the cafe. How: This cuts the photo to the 4 by 3 frame the hero shows it in, at three times its largest shown width of about 425px.


		heiNum : 957,
		outStr : '254-cafe-front.webp',
		souStr : '254-cafe/254 Cafe Banner Photo.jpg',
		widNum : 1276


	},

	{ // What: 254 Cafe Logo Row. Why: 254 Cafe's hero shows its round logo. How: This cuts the logo to a square at three times its largest shown width of about 138px.


		heiNum : 414,
		outStr : '254-cafe-logo.webp',
		souStr : '254-cafe/254 Cafe Logo.jpg',
		widNum : 414


	}


];

// #endregion PHO_REC_ARR

// #endregion Constants



// #region Module Init

const broInsObj = await chromium.launch();   // What: Browser Instance Object. Why: The photos are drawn in a real browser's canvas. How: This launches Chromium.
const draPagObj = await broInsObj.newPage(); // What: Draw Page Object. Why: The canvas work runs inside a page. How: This opens a blank one.


for ( const phoRecObj of PHO_REC_ARR ) { // What: Photo Loop. Why: Each photo is rebuilt the same way. How: This reads, cuts, encodes, and writes each row's photo in turn, skipping one whose original isn't here.


	let souB64Str = ''; // What: Source Base64 String. Why: The browser draws the original from data rather than a file path. How: This starts empty and gains the original's bytes as base64 when the file is here.


	try { souB64Str = readFileSync( PHO_DIR_STR + phoRecObj.souStr ).toString( 'base64' ); } // What: Original Read Attempt. Why: The originals are kept out of the repo, so one may be missing here. How: This reads the original and encodes it, when the file is here.

	catch { console.log( `Skipped ${ phoRecObj.outStr }: its original, ${ phoRecObj.souStr }, isn't on this machine.` ); } // What: Missing Original Fallback. Why: A missing original is expected on a machine without the photos. How: This says which photo was skipped and leaves the data empty.



	if ( !souB64Str ) continue; // What: Missing Original Guard. Why: The originals are kept out of the repo, so a machine may not have them all. How: This moves on to the next photo, leaving the copy already in src as it is.



	const webB64Str = await draPagObj.evaluate( async ( [ souDatStr, tarHeiNum, tarWidNum, webQuaNum ] ) => { // What: WebP Base64 String. Why: The canvas lives in the page, so the finished photo comes back as text. How: This runs the drawing in the page and returns the WebP as base64.


		const souImaEle = new Image(); // What: Source Image Element. Why: The original has to be decoded before it's drawn. How: This loads it from its base64 data.


		souImaEle.src = `data:image/jpeg;base64,${ souDatStr }`; // What: Source Address Assignment. Why: The image loads from the data handed in. How: This sets it as a JPEG data URL.


		await souImaEle.decode(); // What: Source Decode Wait. Why: Drawing an undecoded image draws nothing. How: This waits until it's ready.


		const croScaNum = Math.min( souImaEle.naturalWidth / tarWidNum, souImaEle.naturalHeight / tarHeiNum ); // What: Crop Scale Number. Why: The crop has to be the largest piece of the original with the copy's shape. How: This finds how many original pixels each copy pixel covers along the tighter side.
		const croHeiNum = tarHeiNum * croScaNum;                                                               // What: Crop Height Number. Why: The crop keeps the copy's shape. How: This scales the copy's height up to the original.
		const croWidNum = tarWidNum * croScaNum;                                                               // What: Crop Width Number. Why: The crop keeps the copy's shape. How: This scales the copy's width up to the original.

		const finCanEle = document.createElement( 'canvas' ); // What: Final Canvas Element. Why: The copy draws at its exact size. How: This creates the canvas.


		finCanEle.height = tarHeiNum; // What: Final Height Assignment. Why: The canvas is the copy's size. How: This sets the height.
		finCanEle.width  = tarWidNum; // What: Final Width Assignment. Why: The canvas is the copy's size. How: This sets the width.


		const finCotObj = finCanEle.getContext( '2d' )!; // What: Final Context Object. Why: Drawing goes through the canvas's 2D context. How: This gets it. // What: Non-Null Note. Why: getContext can return null for an unsupported type. How: A 2D context is always available on a fresh canvas.


		finCotObj.imageSmoothingQuality = 'high'; // What: Smoothing Quality Assignment. Why: A photo scaled down in one step should stay smooth. How: This asks for the browser's best resampling.


		finCotObj.drawImage( souImaEle, ( souImaEle.naturalWidth - croWidNum ) / 2, ( souImaEle.naturalHeight - croHeiNum ) / 2, croWidNum, croHeiNum, 0, 0, tarWidNum, tarHeiNum ); // What: Photo Draw Call. Why: This draws the copy itself. How: This draws the centered crop of the original across the whole canvas.



		return finCanEle.toDataURL( 'image/webp', webQuaNum ).split( ',' )[ 1 ]; // What: WebP Data Return. Why: The bytes have to leave the page as text. How: This encodes the canvas as WebP at the given quality and returns its base64 part.


	}, [ souB64Str, phoRecObj.heiNum, phoRecObj.widNum, WEB_QUA_NUM ] as const ); // What: Drawing Arguments. Why: The page can't read this script's variables. How: This hands the original's data, the copy's size, and the quality into the page. // What: Type Assertion Note. Why: Without it the array widens to one mixed type, so the page function's destructured parameters lose their own types. How: as const keeps it a readonly tuple, so each parameter is typed by its position.

	const webBufObj = Buffer.from( webB64Str, 'base64' ); // What: WebP Buffer Object. Why: The file is written as bytes, not text. How: This decodes the base64 WebP into a buffer.


	writeFileSync( OUT_DIR_STR + phoRecObj.outStr, webBufObj ); // What: Photo Write Call. Why: The page imports the copy from src. How: This writes it under src/assets/places.

	console.log( `Wrote ${ phoRecObj.outStr } (${ webBufObj.length.toLocaleString( 'en-US' ) } bytes).` ); // What: Result Log Call. Why: The run should say what it wrote. How: This prints the copy's name and size.


}



await broInsObj.close(); // What: Browser Close Call. Why: The script should exit once the photos are saved. How: This shuts Chromium down.

// #endregion Module Init


