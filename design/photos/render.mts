


// #region Imports

import { chromium      } from '@playwright/test'; // What: Chromium. Why: The photos are resized and encoded in a real browser's canvas, the one image tool every machine running the tests already has. How: This launches Playwright's Chromium.
import { fileURLToPath } from 'node:url';         // What: File URL To Path. Why: The source and output paths are resolved from this script's own location. How: This turns a file URL into a path.
import { readFileSync  } from 'node:fs';          // What: Read File Sync. Why: Each original is handed to the browser as data. How: This reads it from its place's folder.
import { writeFileSync } from 'node:fs';          // What: Write File Sync. Why: Each finished photo is saved into src. How: This writes its bytes.

// #endregion Imports



/**
 * render.mts = Photo Renderer
 *
 * @summary
 * Rebuilds the site's photos, the home page's hero and the places' pages,
 * from the originals in this folder, one folder per place and one for the
 * home page, which git ignores since they're large. Each row of
 * PHO_REC_ARR names an original, where its copy goes under src, and the
 * size the copy is cut to: the original is cropped to that shape, across
 * its middle unless the row says otherwise and as far down as the row says,
 * scaled down to that size,
 * three times the largest size the site shows it at and never larger than
 * the original, and encoded as WebP at 0.75 quality, or a quality a row
 * sets of its own, higher where 0.75 would lose detail that shows at 3x
 * zoom, or lower where a lower one shows no difference there. Each
 * 1,280px small copy also gets an 800px medium copy, cut the same way and
 * encoded at the same quality unless the row gives it its own, for phones
 * that need less than the small one. The
 * originals are JPEGs, so each is encoded as a photograph.
 * The places' logos are drawings, used as SVG files without this script,
 * except a logo built on a photograph, which is cropped here like any other
 * photo. Run it with npm run photos whenever a photo is added or replaced,
 * or a display size changes; a row whose original isn't on this machine is
 * skipped with a message, since its copy is already in the repo.
 *
 * Sections:
 *  - Constants
 *  - Module Init
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/



// #region Constants

const MED_WID_NUM = 800;                                                      // What: Medium Width Number. Why: PageSpeed's test phone shows a hero about 721 pixels wide, between the small copy's 1,280 and nothing. How: This is the width of the in-between copy each small copy gets.
const OUT_DIR_STR = fileURLToPath( new URL( '../../src/', import.meta.url ) ); // What: Output Directory String. Why: Each copy sits beside the code that imports it, all under src. How: This resolves src from this script's folder.
const PHO_DIR_STR = fileURLToPath( new URL( './', import.meta.url ) );        // What: Photo Directory String. Why: The originals live in folders beside this script. How: This resolves this script's own folder.
const SMA_WID_NUM = 1280;                                                     // What: Small Width Number. Why: Only the 1,280px small copies of a hero photo get a medium copy below them, not a logo's. How: This is the width that marks a small copy.
const WEB_QUA_NUM = 0.75;                                                     // What: WebP Quality Number. Why: Each copy should be as small as it can be with no visible loss. How: This is the quality a copy is encoded at, unless its row sets its own.

type PhoRecTyp = { focNum : number, heiNum : number, outStr : string, souStr : string, widNum : number, acrNum? : number, medNum? : number, quaNum? : number }; // What: Photo Record Type. Why: Each photo is rebuilt from the same five facts, plus a place across or a quality where it needs its own. How: This names how far down the original its crop sits, its copy's height and width in pixels, its copy's file name, its original's path under this folder, and an optional place across the original, medium copy's quality, and quality.

// #region PHO_REC_ARR

/**
 * PHO_REC_ARR = Photo Record Array
 *
 * @summary
 * Every photo the places' pages show. Every row shares the PhoRecTyp shape,
 * so its fields carry no comments of their own:
 *
 * - `focNum` (Number): Focus Number, where the crop sits down the original,
 *   from 0 for its top to 1 for its bottom, 0.5 being its middle.
 *
 * - `heiNum` (Number): Height Number, the copy's height in pixels.
 *
 * - `outStr` (String): Output String, the copy's path under src.
 *
 * - `souStr` (String): Source String, the original's path under this folder.
 *
 * - `widNum` (Number): Width Number, the copy's width in pixels, at most
 *   three times the largest width the site shows it at, and never wider than
 *   the original.
 *
 * - `acrNum` (Number, optional): Across Number, where the crop sits across
 *   the original, from 0 for its left to 1 for its right, in place of its
 *   middle.
 *
 * - `medNum` (Number, optional): Medium Number, the WebP quality for a small
 *   row's medium copy, where it shows no difference on a phone at a lower
 *   quality than the small copy's.
 *
 * - `quaNum` (Number, optional): Quality Number, the WebP quality for a
 *   photo whose fine texture 0.75 would smooth away, or one that shows no
 *   difference at a lower quality, in place of WEB_QUA_NUM.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const PHO_REC_ARR : PhoRecTyp[] = [ // What: Photo Record Array. Why: Every photo is rebuilt from one list. How: Each row names an original, its copy, and the size the copy is cut to.


	{ // What: Home Hero Row. Why: The home page's hero fills its width with the user's own photo of the lake at sunrise, edited to add the snow and the sun. How: This keeps the whole photo at its full width, which the hero crops to its own shape.


		focNum : 0.5,
		heiNum : 1728,
		outStr : 'pages/home/lake-sunrise.webp',
		souStr : 'home/Lake Pomme de Terre 1 Edited 1.jpeg',
		widNum : 2294,
		quaNum : 0.6 // What: Quality Note. Why: The full-width copy should stay under 300 KB. How: This encodes it at 0.6, which shows no difference from 0.75 at 3x zoom.,


	},

	{ // What: Home Hero Phone Row. Why: A phone's hero is taller than it's wide, so it shows only a narrow slice of the whole photo, blown up until it blurs. How: This cuts a portrait piece from the photo's full height, set far enough across to keep the sun, so a phone shows the lake more sharply.


		focNum : 0.5,
		heiNum : 960,
		outStr : 'pages/home/lake-sunrise-phone.webp',
		souStr : 'home/Lake Pomme de Terre 1 Edited 1.jpeg',
		widNum : 720,
		acrNum : 0.9 // What: Across Note. Why: The sun sits about nine tenths of the way across the photo, past what the hero's own crop point would keep in a portrait piece. How: This holds the piece nine tenths of the way across, which keeps the sun inside the part a phone's hero shows.


	},

	{ // What: Home Hero Small Row. Why: A phone shouldn't download the full-width photo. How: This keeps the whole photo at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.5,
		heiNum : 964,
		outStr : 'pages/home/lake-sunrise-small.webp',
		souStr : 'home/Lake Pomme de Terre 1 Edited 1.jpeg',
		widNum : 1280


	},

	{ // What: 254 Cafe Front Row. Why: 254 Cafe's hero fills its band with the front of the cafe, the welcome and hours painted in its windows. How: This cuts the user's own photo to a band twice as wide as it's tall, at 2,048px wide, set high enough to leave out most of the gravel.


		focNum : 0.2,
		heiNum : 1024,
		outStr : 'assets/places/254-cafe-front.webp',
		souStr : '254-cafe/254 Cafe Storefront.jpg',
		widNum : 2048


	},

	{ // What: 254 Cafe Front Small Row. Why: A phone shouldn't download the full-width photo. How: This cuts the same band at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.2,
		heiNum : 640,
		outStr : 'assets/places/254-cafe-front-small.webp',
		souStr : '254-cafe/254 Cafe Storefront.jpg',
		widNum : 1280


	},

	{ // What: Casey's At Hermitage Front Row. Why: Casey's at Hermitage's hero fills its band with the store's stone front and canopy, so a visitor knows the building. How: This cuts a photo from the store's Google listing to a band twice as wide as it's tall, at 2,048px wide, set a little below its middle, which trims the sky.


		focNum : 0.6,
		heiNum : 1024,
		outStr : 'assets/places/caseys-at-hermitage-front.webp',
		souStr : "caseys-at-hermitage/Casey's at Hermitage Banner Upscaled.jpeg",
		widNum : 2048


	},

	{ // What: Casey's At Hermitage Front Small Row. Why: A phone shouldn't download the full-width photo. How: This cuts the same band at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.6,
		heiNum : 640,
		outStr : 'assets/places/caseys-at-hermitage-front-small.webp',
		souStr : "caseys-at-hermitage/Casey's at Hermitage Banner Upscaled.jpeg",
		widNum : 1280


	},

	{ // What: Casey's At Wheatland Front Row. Why: Casey's at Wheatland's hero fills its band with the store's red front under its canopy, so a visitor knows the building. How: This cuts a photo from the store's Google listing to a band twice as wide as it's tall, at 2,048px wide, from its full height.


		focNum : 0.5,
		heiNum : 1024,
		outStr : 'assets/places/caseys-at-wheatland-front.webp',
		souStr : "caseys-at-wheatland/Casey's at Wheatland Banner Upscaled.jpeg",
		widNum : 2048,
		acrNum : 0.3 // What: Across Note. Why: The store's door and the canopy's Casey's sign sit left of the photo's middle. How: This holds the band three tenths of the way across, which keeps both inside it.


	},

	{ // What: Casey's At Wheatland Front Small Row. Why: A phone shouldn't download the full-width photo. How: This cuts the same band at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.5,
		heiNum : 640,
		outStr : 'assets/places/caseys-at-wheatland-front-small.webp',
		souStr : "caseys-at-wheatland/Casey's at Wheatland Banner Upscaled.jpeg",
		widNum : 1280,
		acrNum : 0.3 // What: Across Note. Why: The store's door and the canopy's Casey's sign sit left of the photo's middle. How: This holds the band three tenths of the way across, which keeps both inside it.


	},

	{ // What: Cashew Express Front Row. Why: Cashew Express's hero fills its band with its green trailer under its awning, its sign and rooster at the right. How: This cuts the user's own photo to a band twice as wide as it's tall, at 2,048px wide, set high enough to leave out most of the gravel.


		focNum : 0.4,
		heiNum : 1024,
		outStr : 'assets/places/cashew-express-front.webp',
		souStr : 'cashew-express/Cashew Express Storefront Edited.jpeg',
		widNum : 2048


	},

	{ // What: Cashew Express Front Small Row. Why: A phone shouldn't download the full-width photo. How: This cuts the same band at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.4,
		heiNum : 640,
		outStr : 'assets/places/cashew-express-front-small.webp',
		souStr : 'cashew-express/Cashew Express Storefront Edited.jpeg',
		widNum : 1280


	},

	{ // What: Godfather's Pizza Express Front Row. Why: Godfather's Pizza Express's hero fills its band with the front of Hobo's Eagle Stop, the store it's inside, so a visitor knows the building. How: This cuts a visitor's photo from the store's Google listing to a band twice as wide as it's tall, at 2,048px wide, held to its middle, where the sign and door sit.


		focNum : 0.5,
		heiNum : 1024,
		outStr : 'assets/places/godfathers-pizza-express-front.webp',
		souStr : "godfathers-pizza-express/Godfather's Pizza Express Banner Upscaled.jpeg",
		widNum : 2048


	},

	{ // What: Godfather's Pizza Express Front Small Row. Why: A phone shouldn't download the full-width photo. How: This cuts the same band at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.5,
		heiNum : 640,
		outStr : 'assets/places/godfathers-pizza-express-front-small.webp',
		souStr : "godfathers-pizza-express/Godfather's Pizza Express Banner Upscaled.jpeg",
		widNum : 1280


	},

	{ // What: Hermitage Coffee Shop Front Row. Why: Hermitage Coffee Shop's hero fills its band with its brick front and the coffee shop sign on its awning. How: This cuts the user's own photo to a band twice as wide as it's tall, at 2,048px wide, set high enough to leave out most of the parking lot.


		focNum : 0.25,
		heiNum : 1024,
		outStr : 'assets/places/hermitage-coffee-shop-front.webp',
		souStr : 'hermitage-coffee-shop/Hermitage Coffee Shop Storefront Edited.jpeg',
		widNum : 2048


	},

	{ // What: Hermitage Coffee Shop Front Small Row. Why: A phone shouldn't download the full-width photo. How: This cuts the same band at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.25,
		heiNum : 640,
		outStr : 'assets/places/hermitage-coffee-shop-front-small.webp',
		souStr : 'hermitage-coffee-shop/Hermitage Coffee Shop Storefront Edited.jpeg',
		widNum : 1280,
		quaNum : 0.65 // What: Quality Note. Why: The small copy is what a desktop screen fetches, and its parking lot would otherwise weigh more than a sixth of a byte per pixel, which PageSpeed flags. How: This encodes it at 0.65, which shows no difference from 0.75 at 3x zoom.


	},

	{ // What: Hickamo Front Row. Why: Hickamo Country Store Cafe's hero fills its band with the store's long front, its cafe sign at one end and its name at the other. How: This cuts the user's own photo to a band twice as wide as it's tall, at 2,048px wide, held a little above its middle, which leaves out most of the parking lot.


		focNum : 0.4,
		heiNum : 1024,
		outStr : 'assets/places/hickamo-country-store-cafe-front.webp',
		souStr : 'hickamo-country-store-cafe/Hickamo Country Store Cafe Storefront Edited.jpeg',
		widNum : 2048


	},

	{ // What: Hickamo Front Small Row. Why: A phone shouldn't download the full-width photo. How: This cuts the same band at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.4,
		heiNum : 640,
		outStr : 'assets/places/hickamo-country-store-cafe-front-small.webp',
		souStr : 'hickamo-country-store-cafe/Hickamo Country Store Cafe Storefront Edited.jpeg',
		widNum : 1280


	},

	{ // What: Hickory Pit BBQ Front Row. Why: Hickory Pit BBQ's hero fills its band with its tan trailer and its smoker under a rainbow. How: This cuts a band twice as wide as it's tall from the upscaled photo from its Facebook page, at 2,048px wide, set low enough to keep the trailer's wheels.


		focNum : 0.6,
		heiNum : 1024,
		outStr : 'assets/places/hickory-pit-bbq-front.webp',
		souStr : 'hickory-pit-bbq/Hickory Pit BBQ Banner Upscaled.jpeg',
		widNum : 2048


	},

	{ // What: Hickory Pit BBQ Front Small Row. Why: A phone shouldn't download the full-width photo. How: This cuts the same band at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.6,
		heiNum : 640,
		outStr : 'assets/places/hickory-pit-bbq-front-small.webp',
		souStr : 'hickory-pit-bbq/Hickory Pit BBQ Banner Upscaled.jpeg',
		widNum : 1280


	},

	{ // What: Hickory Ridge Front Row. Why: Hickory Ridge's hero fills its band with its teal dock building at the end of its walkway. How: This cuts the user's own photo to a band twice as wide as it's tall, at 2,048px wide, set low enough to leave out the figure hanging in the top corner.


		focNum : 0.35,
		heiNum : 1024,
		outStr : 'assets/places/hickory-ridge-hwy-83-resort-and-marina-front.webp',
		souStr : 'hickory-ridge-hwy-83-resort-and-marina/Hickory Ridge Hwy 83 Resort and Marina Storefront.jpg',
		widNum : 2048


	},

	{ // What: Hickory Ridge Front Small Row. Why: A phone shouldn't download the full-width photo. How: This cuts the same band at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.35,
		heiNum : 640,
		outStr : 'assets/places/hickory-ridge-hwy-83-resort-and-marina-front-small.webp',
		souStr : 'hickory-ridge-hwy-83-resort-and-marina/Hickory Ridge Hwy 83 Resort and Marina Storefront.jpg',
		widNum : 1280


	},

	{ // What: Home Town Diner Front Row. Why: Home Town Diner's hero fills its band with the diner's porch and the big red letters of its name. How: This cuts the user's own photo to a band twice as wide as it's tall, at 2,048px wide, set high enough to leave out most of the gravel lot.


		focNum : 0.3,
		heiNum : 1024,
		outStr : 'assets/places/home-town-diner-front.webp',
		souStr : 'hometown-diner/Home Town Diner Storefront Edited.jpeg',
		widNum : 2048,
		quaNum : 0.6 // What: Quality Note. Why: The full-width copy should stay under 300 KB. How: This encodes it at 0.6, which shows no difference from 0.75 at 3x zoom.


	},

	{ // What: Home Town Diner Front Small Row. Why: A phone shouldn't download the full-width photo. How: This cuts the same band at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.3,
		heiNum : 640,
		outStr : 'assets/places/home-town-diner-front-small.webp',
		souStr : 'hometown-diner/Home Town Diner Storefront Edited.jpeg',
		widNum : 1280,
		quaNum : 0.6 // What: Quality Note. Why: The small copy matches the full-width one, which also keeps it under a sixth of a byte per pixel, the most PageSpeed accepts. How: This encodes it at 0.6, which shows no difference from 0.75 at 3x zoom.


	},

	{ // What: Hot Jo's And Cold Mo's Front Row. Why: Hot Jo's & Cold Mo's hero fills its band with its stone building and its sign on the corner. How: This cuts the user's own photo to a band twice as wide as it's tall, at 2,048px wide, set high enough to leave out most of the sidewalk.


		focNum : 0.2,
		heiNum : 1024,
		outStr : 'assets/places/hot-jos-and-cold-mos-front.webp',
		souStr : 'hot-jos-and-cold-mos/Hot Jo’s & Cold Mo’s Storefront Edited.jpeg',
		widNum : 2048


	},

	{ // What: Hot Jo's And Cold Mo's Front Small Row. Why: A phone shouldn't download the full-width photo. How: This cuts the same band at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.2,
		heiNum : 640,
		outStr : 'assets/places/hot-jos-and-cold-mos-front-small.webp',
		souStr : 'hot-jos-and-cold-mos/Hot Jo’s & Cold Mo’s Storefront Edited.jpeg',
		widNum : 1280


	},

	{ // What: Hunt Brothers Pizza At Alps Front Row. Why: The ALPS Foods counter's hero fills its band with the front of ALPS Foods, the store it's inside, so a visitor knows the building. How: This cuts a visitor's photo from the store's Google listing to a band twice as wide as it's tall, at 2,048px wide, from its full height.


		focNum : 0.5,
		heiNum : 1024,
		outStr : 'assets/places/hunt-brothers-pizza-at-alps-front.webp',
		souStr : 'hunt-brothers-pizza-at-alps/Hunt Brothers Banner Upscaled.jpeg',
		widNum : 2048,
		acrNum : 0 // What: Across Note. Why: The ALPS Foods sign sits at the photo's left end, and the Hunt Brothers sign three quarters of the way across. How: This holds the band at the left edge, which keeps both signs inside it.


	},

	{ // What: Hunt Brothers Pizza At Alps Front Small Row. Why: A phone shouldn't download the full-width photo. How: This cuts the same band at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.5,
		heiNum : 640,
		outStr : 'assets/places/hunt-brothers-pizza-at-alps-front-small.webp',
		souStr : 'hunt-brothers-pizza-at-alps/Hunt Brothers Banner Upscaled.jpeg',
		widNum : 1280,
		acrNum : 0 // What: Across Note. Why: The small copy has to show the same two signs. How: This holds the band at the left edge, as the full copy does.


	},

	{ // What: Hunt Brothers Pizza At Bullseye Front Row. Why: The Bullseye counter's hero fills its band with the gas station it's inside, so a visitor knows the building. How: This cuts a Street View photo of its canopy and store, with the cars and a customer edited out, to a band twice as wide as it's tall, at 2,048px wide, held to its middle.


		focNum : 0.5,
		heiNum : 1024,
		outStr : 'assets/places/hunt-brothers-pizza-at-bullseye-front.webp',
		souStr : 'hunt-brothers-pizza-at-bullseye/Hunt Brothers Pizza Banner Upscaled.jpeg',
		widNum : 2048


	},

	{ // What: Hunt Brothers Pizza At Bullseye Front Small Row. Why: A phone shouldn't download the full-width photo. How: This cuts the same band at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.5,
		heiNum : 640,
		outStr : 'assets/places/hunt-brothers-pizza-at-bullseye-front-small.webp',
		souStr : 'hunt-brothers-pizza-at-bullseye/Hunt Brothers Pizza Banner Upscaled.jpeg',
		widNum : 1280


	},

	{ // What: Latte-Da Coffee Co Front Row. Why: Latte-Da Coffee Co.'s hero fills its band with its trailer under its carport, its sign across the front. How: This cuts the user's own photo to a band twice as wide as it's tall, at 2,048px wide, set a little below its middle, which leaves out most of the bare branches above the carport.


		focNum : 0.45,
		heiNum : 1024,
		outStr : 'assets/places/latte-da-coffee-co-front.webp',
		souStr : 'latte-da-coffee-co/Latte-Da Storefront.jpg',
		widNum : 2048,
		quaNum : 0.25 // What: Quality Note. Why: The full-width copy should stay under 300 KB, and the bare branches behind the trailer make it heavy. How: This encodes it at 0.25, which smooths the branches a touch at 3x zoom.


	},

	{ // What: Latte-Da Coffee Co Front Small Row. Why: A phone shouldn't download the full-width photo. How: This cuts the same band at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.45,
		heiNum : 640,
		outStr : 'assets/places/latte-da-coffee-co-front-small.webp',
		souStr : 'latte-da-coffee-co/Latte-Da Storefront.jpg',
		widNum : 1280,
		quaNum : 0.35 // What: Quality Note. Why: The small copy is what a desktop screen fetches, and its branches would otherwise weigh more than a sixth of a byte per pixel, which PageSpeed flags. How: This encodes it at 0.35, which smooths the branches a touch at 3x zoom.


	},

	{ // What: Marva-Lous Day Donuts Front Row. Why: Marva-Lous Day Donuts' hero fills its band with its front window, its name and menu lettered on the glass. How: This cuts the user's own photo to a band twice as wide as it's tall, at 2,048px wide, set high enough to leave out most of the parking lot.


		focNum : 0.3,
		heiNum : 1024,
		outStr : 'assets/places/marva-lous-day-donuts-front.webp',
		souStr : 'marva-lous-day-donuts/Marva-Lous Day Donuts Storefront.jpg',
		widNum : 2048


	},

	{ // What: Marva-Lous Day Donuts Front Small Row. Why: A phone shouldn't download the full-width photo. How: This cuts the same band at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.3,
		heiNum : 640,
		outStr : 'assets/places/marva-lous-day-donuts-front-small.webp',
		souStr : 'marva-lous-day-donuts/Marva-Lous Day Donuts Storefront.jpg',
		widNum : 1280


	},

	{ // What: Memaw's Shake Shack Front Row. Why: Memaw's Shake Shack's hero fills its band with its wide gabled front, picnic tables, and ice cream cone cutout. How: This cuts the user's own photo to a band twice as wide as it's tall, at 2,048px wide, held at the top, where the roof's peak sits.


		focNum : 0,
		heiNum : 1024,
		outStr : 'assets/places/memaws-shake-shack-front.webp',
		souStr : 'memaws-shake-shack/Memaw’s Shake Shack Storefront.jpg',
		widNum : 2048,
		quaNum : 0.7 // What: Quality Note. Why: The full-width copy should stay under 300 KB. How: This encodes it at 0.7, which shows no difference from 0.75 at 3x zoom.


	},

	{ // What: Memaw's Shake Shack Front Small Row. Why: A phone shouldn't download the full-width photo. How: This cuts the same band at 1,280px wide, which the hero offers narrow screens.


		focNum : 0,
		heiNum : 640,
		outStr : 'assets/places/memaws-shake-shack-front-small.webp',
		souStr : 'memaws-shake-shack/Memaw’s Shake Shack Storefront.jpg',
		widNum : 1280,
		quaNum : 0.7 // What: Quality Note. Why: The small copy matches the full-width one. How: This encodes it at 0.7, which shows no difference from 0.75 at 3x zoom.


	},

	{ // What: Mike's Pomme BBQ Front Row. Why: Mike's Pomme BBQ's hero fills its band with its trailer under its awning. How: This cuts a wide band from the user's upscaled photo, which stands taller than it's wide, at its full width, set about a fifth of the way down, where the trailer and its sign sit.


		focNum : 0.22,
		heiNum : 717,
		outStr : 'assets/places/mikes-pomme-bbq-front.webp',
		souStr : "mikes-pomme-bbq/Mike's Pomme BBQ Banner Upscaled.jpg",
		widNum : 1792


	},

	{ // What: Mike's Pomme BBQ Front Small Row. Why: A phone shouldn't download the full-width photo. How: This cuts the same band at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.22,
		heiNum : 512,
		outStr : 'assets/places/mikes-pomme-bbq-front-small.webp',
		souStr : "mikes-pomme-bbq/Mike's Pomme BBQ Banner Upscaled.jpg",
		widNum : 1280


	},

	{ // What: Mr. Ed's Drive In Front Row. Why: Mr. Ed's Drive In's hero fills its band with its white block front, its blue trim, and its teal awning. How: This cuts the user's own photo to a band twice as wide as it's tall, at 2,048px wide, set a little above its middle, which leaves out most of the wet lot.


		focNum : 0.45,
		heiNum : 1024,
		outStr : 'assets/places/mr-eds-drive-in-front.webp',
		souStr : "mr-eds-drive-in/Mr. Ed's Drive In Storefront Edited.jpeg",
		widNum : 2048


	},

	{ // What: Mr. Ed's Drive In Front Small Row. Why: A phone shouldn't download the full-width photo. How: This cuts the same band at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.45,
		heiNum : 640,
		outStr : 'assets/places/mr-eds-drive-in-front-small.webp',
		souStr : "mr-eds-drive-in/Mr. Ed's Drive In Storefront Edited.jpeg",
		widNum : 1280


	},

	{ // What: Nemo Lanes Front Row. Why: Nemo Lanes' hero fills its band with its long building and its pizza and bowling sign. How: This cuts the user's own photo to a band twice as wide as it's tall, at 2,048px wide, set high enough to leave out most of the lawn and the red blur along the bottom.


		focNum : 0.25,
		heiNum : 1024,
		outStr : 'assets/places/nemo-lanes-and-sports-bar-cafe-front.webp',
		souStr : 'nemo-lanes-and-sports-bar-cafe/Nemo Lanes & Sports Bar Cafe Storefront Edited.jpeg',
		widNum : 2048,
		quaNum : 0.6 // What: Quality Note. Why: The full-width copy should stay under 300 KB. How: This encodes it at 0.6, which shows no difference from 0.75 at 3x zoom.


	},

	{ // What: Nemo Lanes Front Small Row. Why: A phone shouldn't download the full-width photo. How: This cuts the same band at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.25,
		heiNum : 640,
		outStr : 'assets/places/nemo-lanes-and-sports-bar-cafe-front-small.webp',
		souStr : 'nemo-lanes-and-sports-bar-cafe/Nemo Lanes & Sports Bar Cafe Storefront Edited.jpeg',
		widNum : 1280,
		quaNum : 0.6 // What: Quality Note. Why: The small copy matches the full-width one. How: This encodes it at 0.6, which shows no difference from 0.75 at 3x zoom.


	},

	{ // What: Paulie D's Pizza Front Row. Why: Paulie D's hero fills its band with its red building and sign. How: This cuts the user's own photo to a band twice as wide as it's tall, at 2,048px wide, set near the top, which leaves out the road.


		focNum : 0.1,
		heiNum : 1024,
		outStr : 'assets/places/paulie-ds-pizza-front.webp',
		souStr : 'paulie-ds-pizza/Paulie D’s Pizza Storefront Edited.jpeg',
		widNum : 2048,
		quaNum : 0.6 // What: Quality Note. Why: The full-width copy should stay under 300 KB. How: This encodes it at 0.6, which shows no difference from 0.75 at 3x zoom.


	},

	{ // What: Paulie D's Pizza Front Small Row. Why: A phone shouldn't download the full-width photo. How: This cuts the same band at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.1,
		heiNum : 640,
		outStr : 'assets/places/paulie-ds-pizza-front-small.webp',
		souStr : 'paulie-ds-pizza/Paulie D’s Pizza Storefront Edited.jpeg',
		widNum : 1280,
		quaNum : 0.6 // What: Quality Note. Why: The small copy matches the full-width one. How: This encodes it at 0.6, which shows no difference from 0.75 at 3x zoom.


	},

	{ // What: Pete's Paradise Front Row. Why: Pete's hero fills its band with its white building, its sign, and its red arrow. How: This cuts the user's own photo to a band twice as wide as it's tall, at 2,048px wide, set a little above the middle, where the building sits.


		focNum : 0.35,
		heiNum : 1024,
		outStr : 'assets/places/petes-paradise-front.webp',
		souStr : 'petes-paradise/Pete’s Paradise Storefront.jpg',
		widNum : 2048,
		quaNum : 0.65 // What: Quality Note. Why: The full-width copy should stay under 300 KB. How: This encodes it at 0.65, which shows no difference from 0.75 at 3x zoom.


	},

	{ // What: Pete's Paradise Front Small Row. Why: A phone shouldn't download the full-width photo. How: This cuts the same band at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.35,
		heiNum : 640,
		outStr : 'assets/places/petes-paradise-front-small.webp',
		souStr : 'petes-paradise/Pete’s Paradise Storefront.jpg',
		widNum : 1280,
		quaNum : 0.65 // What: Quality Note. Why: The small copy matches the full-width one. How: This encodes it at 0.65, which shows no difference from 0.75 at 3x zoom.


	},

	{ // What: Pollo Loco Mexican Restaurant Front Row. Why: Pollo Loco's hero fills its band with its low gray building under a blue sky. How: This cuts the user's own photo to a band twice as wide as it's tall, at 2,048px wide, set a little above the middle, which leaves out most of the gravel.


		focNum : 0.35,
		heiNum : 1024,
		outStr : 'assets/places/pollo-loco-mexican-restaurant-front.webp',
		souStr : 'pollo-loco-mexican-restaurant/Pollo Loco Mexican Restaurant Storefront.jpg',
		widNum : 2048,
		quaNum : 0.5 // What: Quality Note. Why: The full-width copy should stay under 300 KB. How: This encodes it at 0.5, which shows no difference from 0.75 at 3x zoom.


	},

	{ // What: Pollo Loco Mexican Restaurant Front Small Row. Why: A phone shouldn't download the full-width photo. How: This cuts the same band at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.35,
		heiNum : 640,
		outStr : 'assets/places/pollo-loco-mexican-restaurant-front-small.webp',
		souStr : 'pollo-loco-mexican-restaurant/Pollo Loco Mexican Restaurant Storefront.jpg',
		widNum : 1280,
		quaNum : 0.5 // What: Quality Note. Why: The small copy matches the full-width one. How: This encodes it at 0.5, which shows no difference from 0.75 at 3x zoom.


	},

	{ // What: Pomme de Ritas Front Row. Why: Pomme de Ritas' hero fills its band with its gray building, its painted sign, and its wagon wheels. How: This cuts the user's own photo to a band twice as wide as it's tall, at 2,048px wide, set a little above the middle, which leaves out most of the gravel.


		focNum : 0.3,
		heiNum : 1024,
		outStr : 'assets/places/pomme-de-ritas-front.webp',
		souStr : 'pomme-de-ritas/Pomme de Ritas Storefront Edited.jpeg',
		widNum : 2048


	},

	{ // What: Pomme de Ritas Front Small Row. Why: A phone shouldn't download the full-width photo. How: This cuts the same band at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.3,
		heiNum : 640,
		outStr : 'assets/places/pomme-de-ritas-front-small.webp',
		souStr : 'pomme-de-ritas/Pomme de Ritas Storefront Edited.jpeg',
		widNum : 1280


	},

	{ // What: Pomme de Ritas Logo Row. Why: Its logo is built on a photo of a sunset over water, which can't be drawn as an SVG. How: This crops the original to a square around its gold ring at three times the About section's 242px badge.


		focNum : 0.44,
		heiNum : 727,
		outStr : 'assets/places/pomme-de-ritas-logo.webp',
		souStr : 'pomme-de-ritas/Pomme de Ritas Logo Upscaled.jpg',
		widNum : 727


	},

	{ // What: Pomme de Ritas Logo Medium Row. Why: A phone at three times its pixels needs less than the full badge. How: This crops the same square at three times the 138px badge the About section shows at 960px wide and below.


		focNum : 0.44,
		heiNum : 415,
		outStr : 'assets/places/pomme-de-ritas-logo-medium.webp',
		souStr : 'pomme-de-ritas/Pomme de Ritas Logo Upscaled.jpg',
		widNum : 415


	},

	{ // What: Pomme de Ritas Logo Phone Row. Why: Most phones need only twice the About section's small badge. How: This crops the same square at twice that 138px badge.


		focNum : 0.44,
		heiNum : 277,
		outStr : 'assets/places/pomme-de-ritas-logo-phone.webp',
		souStr : 'pomme-de-ritas/Pomme de Ritas Logo Upscaled.jpg',
		widNum : 277,
		quaNum : 0.5 // What: Quality Note. Why: The badge's water and lettering make a small copy heavy for its size. How: This encodes it at 0.5, which shows no difference from 0.75 at the size a phone shows it.


	},

	{ // What: Pomme de Ritas Logo Small Row. Why: A card's badge is far smaller than the page's. How: This crops the same square at three times the card's 59px badge.


		focNum : 0.44,
		heiNum : 178,
		outStr : 'assets/places/pomme-de-ritas-logo-small.webp',
		souStr : 'pomme-de-ritas/Pomme de Ritas Logo Upscaled.jpg',
		widNum : 178


	},

	{ // What: Pomme de Ritas Logo Tiny Row. Why: A phone at about twice its pixels needs less than the card's small copy. How: This crops the same square at twice the card's 59px badge.


		focNum : 0.44,
		heiNum : 119,
		outStr : 'assets/places/pomme-de-ritas-logo-tiny.webp',
		souStr : 'pomme-de-ritas/Pomme de Ritas Logo Upscaled.jpg',
		widNum : 119


	},

	{ // What: State Park Marina Front Row. Why: The State Park Marina's hero fills its band with its store and grill on the dock. How: This cuts the user's own photo to a band twice as wide as it's tall, at 2,048px wide, set just low enough to leave out the floodlights along the top.


		focNum : 0.2,
		heiNum : 1024,
		outStr : 'assets/places/pomme-de-terre-state-park-marina-store-and-grill-front.webp',
		souStr : 'pomme-de-terre-state-park-marina-store-and-grill/Pomme de Terre State Park Marina Store & Grill Storefront.jpg',
		widNum : 2048,
		quaNum : 0.5 // What: Quality Note. Why: The full-width copy should stay under 300 KB. How: This encodes it at 0.5, which shows no difference from 0.75 at 3x zoom.


	},

	{ // What: State Park Marina Front Small Row. Why: A phone shouldn't download the full-width photo. How: This cuts the same band at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.2,
		heiNum : 640,
		outStr : 'assets/places/pomme-de-terre-state-park-marina-store-and-grill-front-small.webp',
		souStr : 'pomme-de-terre-state-park-marina-store-and-grill/Pomme de Terre State Park Marina Store & Grill Storefront.jpg',
		widNum : 1280,
		quaNum : 0.5 // What: Quality Note. Why: The small copy matches the full-width one. How: This encodes it at 0.5, which shows no difference from 0.75 at 3x zoom.


	},

	{ // What: Pomme Haven Front Row. Why: Pomme Haven's hero fills its band with its long metal building, its ramp, and its picnic tables under fall trees. How: This cuts the user's own photo to a band twice as wide as it's tall, at 2,048px wide, set high enough to leave out most of the bare lot in front.


		focNum : 0.15,
		heiNum : 1024,
		outStr : 'assets/places/pomme-haven-front.webp',
		souStr : 'pomme-haven/Pomme Haven Storefront.jpg',
		widNum : 2048,
		quaNum : 0.3 // What: Quality Note. Why: The full-width copy should stay under 300 KB, and the lot's gravel makes it heavy. How: This encodes it at 0.3, which smooths the gravel a touch at 3x zoom.


	},

	{ // What: Pomme Haven Front Small Row. Why: A phone shouldn't download the full-width photo. How: This cuts the same band at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.15,
		heiNum : 640,
		outStr : 'assets/places/pomme-haven-front-small.webp',
		souStr : 'pomme-haven/Pomme Haven Storefront.jpg',
		widNum : 1280,
		quaNum : 0.45 // What: Quality Note. Why: The small copy is what a desktop screen fetches, and its gravel lot would otherwise weigh more than a sixth of a byte per pixel, which PageSpeed flags. How: This encodes it at 0.45, which shows no difference from 0.5 at 3x zoom.


	},

	{ // What: The Preston Cafe Front Row. Why: The Preston Cafe's hero fills its band with its shingled building and its "CAFE" signs. How: This cuts the user's own photo to a band twice as wide as it's tall, at 2,048px wide, held to its middle, where the building and its sign sit.


		focNum : 0.5,
		heiNum : 1024,
		outStr : 'assets/places/the-preston-cafe-front.webp',
		souStr : 'the-preston-cafe/The Preston Cafe Storefront Edited.jpeg',
		widNum : 2048,
		quaNum : 0.6 // What: Quality Note. Why: The full-width copy should stay under 300 KB. How: This encodes it at 0.6, which shows no difference from 0.75 at 3x zoom.


	},

	{ // What: The Preston Cafe Front Small Row. Why: A phone shouldn't download the full-width photo. How: This cuts the same band at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.5,
		heiNum : 640,
		outStr : 'assets/places/the-preston-cafe-front-small.webp',
		souStr : 'the-preston-cafe/The Preston Cafe Storefront Edited.jpeg',
		widNum : 1280,
		quaNum : 0.5 // What: Quality Note. Why: The small copy is what a desktop screen fetches, and its shingles would otherwise weigh more than a sixth of a byte per pixel, which PageSpeed flags. How: This encodes it at 0.5, which shows no difference from 0.6 at 3x zoom.


	},

	{ // What: Pretty Caffeinated Coffee Co Front Row. Why: Pretty Caffeinated Coffee Co.'s hero fills its band with its own photo of two pink mugs and its punch card under a painted bow. How: This cuts its banner to a band twice as wide as it's tall, at 2,048px wide, set a little below its middle so the punch card stays whole.


		focNum : 0.6,
		heiNum : 1024,
		outStr : 'assets/places/pretty-caffeinated-coffee-co-front.webp',
		souStr : 'pretty-caffeinated-coffee-co/Pretty Caffeinated Coffee Co. Banner Upscaled.jpeg',
		widNum : 2048


	},

	{ // What: Pretty Caffeinated Coffee Co Front Small Row. Why: A phone shouldn't download the full-width photo. How: This cuts the same band at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.6,
		heiNum : 640,
		outStr : 'assets/places/pretty-caffeinated-coffee-co-front-small.webp',
		souStr : 'pretty-caffeinated-coffee-co/Pretty Caffeinated Coffee Co. Banner Upscaled.jpeg',
		widNum : 1280


	},

	{ // What: Rural Sips And Dips Front Row. Why: Rural Sips & Dips' hero fills its band with its dark building and its wooden porch. How: This cuts the user's own photo to a band twice as wide as it's tall, at 2,048px wide, held a little above its middle, where the building sits.


		focNum : 0.4,
		heiNum : 1024,
		outStr : 'assets/places/rural-sips-and-dips-front.webp',
		souStr : 'rural-sips-and-dips/Rural Sips & Dips Storefront.jpg',
		widNum : 2048


	},

	{ // What: Rural Sips And Dips Front Small Row. Why: A phone shouldn't download the full-width photo. How: This cuts the same band at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.4,
		heiNum : 640,
		outStr : 'assets/places/rural-sips-and-dips-front-small.webp',
		souStr : 'rural-sips-and-dips/Rural Sips & Dips Storefront.jpg',
		widNum : 1280


	},

	{ // What: Crappie Hole Front Row. Why: Crappie Hole Bar & Grill's hero fills its band with its brick building and its sign. How: This cuts the user's own photo to a band twice as wide as it's tall, at 2,048px wide, set high enough to leave out most of the lawn.


		focNum : 0.2,
		heiNum : 1024,
		outStr : 'assets/places/crappie-hole-bar-and-grill-front.webp',
		souStr : 'crappie-hole-bar-and-grill/Crappie Hole Bar & Grill Storefront Edited.jpeg',
		widNum : 2048


	},

	{ // What: Crappie Hole Front Small Row. Why: A phone shouldn't download the full-width photo. How: This cuts the same band at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.2,
		heiNum : 640,
		outStr : 'assets/places/crappie-hole-bar-and-grill-front-small.webp',
		souStr : 'crappie-hole-bar-and-grill/Crappie Hole Bar & Grill Storefront Edited.jpeg',
		widNum : 1280


	},

	{ // What: The Harbor Front Row. Why: The Harbor's hero fills its band with its hanging sign over the ramp down to its floating deck. How: This cuts the user's own photo to a band twice as wide as it's tall, at 2,048px wide, set near the middle, where the sign and the ramp sit.


		focNum : 0.45,
		heiNum : 1024,
		outStr : 'assets/places/the-harbor-front.webp',
		souStr : 'the-harbor/The Harbor Storefront Edited.jpeg',
		widNum : 2048


	},

	{ // What: The Harbor Front Small Row. Why: A phone shouldn't download the full-width photo. How: This cuts the same band at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.45,
		heiNum : 640,
		outStr : 'assets/places/the-harbor-front-small.webp',
		souStr : 'the-harbor/The Harbor Storefront Edited.jpeg',
		widNum : 1280


	},

	{ // What: The Rustic Spoon Front Row. Why: The Rustic Spoon's hero fills its band with its banner, its name on a wooden sign over a burger and biscuits. How: This crops the user's upscaled banner to a wide band at its full 2,752px width, held near the top, so the whole sign shows above the food.


		focNum : 0.1,
		heiNum : 1101,
		outStr : 'assets/places/the-rustic-spoon-front.webp',
		souStr : 'the-rustic-spoon/The Rustic Spoon Banner Upscaled.jpg',
		widNum : 2752,
		quaNum : 0.8 // What: Quality Note. Why: 0.75 smooths the scratches in its sign's wood. How: This keeps it at 0.8, which shows no difference from 0.85 at 3x zoom, and the user keeps the full-width copy over 300 KB rather than lose that texture.


	},

	{ // What: The Rustic Spoon Front Small Row. Why: A phone shouldn't download the full-width photo. How: This makes the same crop at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.1,
		heiNum : 512,
		outStr : 'assets/places/the-rustic-spoon-front-small.webp',
		souStr : 'the-rustic-spoon/The Rustic Spoon Banner Upscaled.jpg',
		widNum : 1280,
		medNum : 0.45, // What: Medium Quality Note. Why: At 0.8 the texture made the medium copy over half again as heavy as any other place's. How: This encodes it at 0.45, which only softens the finest scratches at 3x zoom and shows no difference at the size a phone shows it.
		quaNum : 0.8   // What: Quality Note. Why: 0.75 smooths the scratches in its sign's wood. How: This keeps it at 0.8, which shows no difference from 0.85 at 3x zoom.


	},

	{ // What: Turn 1 Bar And Grill Front Row. Why: Turn 1 Bar & Grill's hero fills its band with its blue and white striped building. How: This cuts the user's own photo to a band twice as wide as it's tall, at 2,048px wide, set high enough to leave out most of the gravel.


		focNum : 0.25,
		heiNum : 1024,
		outStr : 'assets/places/turn-1-bar-and-grill-front.webp',
		souStr : 'turn-1-bar-and-grill/Turn 1 Bar & Grill Storefront Edited.jpeg',
		widNum : 2048


	},

	{ // What: Turn 1 Bar And Grill Front Small Row. Why: A phone shouldn't download the full-width photo. How: This cuts the same band at 1,280px wide, which the hero offers narrow screens.


		focNum : 0.25,
		heiNum : 640,
		outStr : 'assets/places/turn-1-bar-and-grill-front-small.webp',
		souStr : 'turn-1-bar-and-grill/Turn 1 Bar & Grill Storefront Edited.jpeg',
		widNum : 1280


	}


];

// #endregion PHO_REC_ARR



const PHO_ALL_ARR = PHO_REC_ARR.flatMap( ( phoRecObj ) => phoRecObj.widNum === SMA_WID_NUM ? [ phoRecObj, { ...phoRecObj, heiNum : Math.round( phoRecObj.heiNum * MED_WID_NUM / phoRecObj.widNum ), outStr : phoRecObj.outStr.replace( '-small.webp', '-medium.webp' ), quaNum : phoRecObj.medNum ?? phoRecObj.quaNum, widNum : MED_WID_NUM } ] : [ phoRecObj ] ); // What: Photo All Array. Why: A phone a little over 400px wide at about twice its pixels shouldn't download the 1,280px copy, and every hero photo needs the same in-between size. How: This adds, after each 1,280px small copy's row, a copy of it cut to the medium width with the same crop, at the row's medium quality or else its own.

// #endregion Constants



// #region Module Init

const broInsObj = await chromium.launch();   // What: Browser Instance Object. Why: The photos are drawn in a real browser's canvas. How: This launches Chromium.
const draPagObj = await broInsObj.newPage(); // What: Draw Page Object. Why: The canvas work runs inside a page. How: This opens a blank one.


for ( const phoRecObj of PHO_ALL_ARR ) { // What: Photo Loop. Why: Each photo is rebuilt the same way. How: This reads, cuts, encodes, and writes each row's photo in turn, skipping one whose original isn't here.


	let souB64Str = ''; // What: Source Base64 String. Why: The browser draws the original from data rather than a file path. How: This starts empty and gains the original's bytes as base64 when the file is here.


	try { souB64Str = readFileSync( PHO_DIR_STR + phoRecObj.souStr ).toString( 'base64' ); } // What: Original Read Attempt. Why: The originals are kept out of the repo, so one may be missing here. How: This reads the original and encodes it, when the file is here.

	catch { console.log( `Skipped ${ phoRecObj.outStr }: its original, ${ phoRecObj.souStr }, isn't on this machine.` ); } // What: Missing Original Fallback. Why: A missing original is expected on a machine without the photos. How: This says which photo was skipped and leaves the data empty.



	if ( !souB64Str ) continue; // What: Missing Original Guard. Why: The originals are kept out of the repo, so a machine may not have them all. How: This moves on to the next photo, leaving the copy already in src as it is.



	const webB64Str = await draPagObj.evaluate( async ( [ souDatStr, tarAcrNum, tarFocNum, tarHeiNum, tarWidNum, webQuaNum ] ) => { // What: WebP Base64 String. Why: The canvas lives in the page, so the finished photo comes back as text. How: This runs the drawing in the page and returns the WebP as base64.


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


		finCotObj.drawImage( souImaEle, ( souImaEle.naturalWidth - croWidNum ) * tarAcrNum, ( souImaEle.naturalHeight - croHeiNum ) * tarFocNum, croWidNum, croHeiNum, 0, 0, tarWidNum, tarHeiNum ); // What: Photo Draw Call. Why: This draws the copy itself. How: This draws the crop of the original, set across and down it by the row's two places, over the whole canvas.



		return finCanEle.toDataURL( 'image/webp', webQuaNum ).split( ',' )[ 1 ]; // What: WebP Data Return. Why: The bytes have to leave the page as text. How: This encodes the canvas as WebP at the given quality and returns its base64 part.


	}, [ souB64Str, phoRecObj.acrNum ?? 0.5, phoRecObj.focNum, phoRecObj.heiNum, phoRecObj.widNum, phoRecObj.quaNum ?? WEB_QUA_NUM ] as const ); // What: Drawing Arguments. Why: The page can't read this script's variables. How: This hands the original's data, the crop's place across, its middle unless the row says otherwise, and down, the copy's size, and the row's quality or the usual one into the page. // What: Type Assertion Note. Why: Without it the array widens to one mixed type, so the page function's destructured parameters lose their own types. How: as const keeps it a readonly tuple, so each parameter is typed by its position.

	const webBufObj = Buffer.from( webB64Str, 'base64' ); // What: WebP Buffer Object. Why: The file is written as bytes, not text. How: This decodes the base64 WebP into a buffer.


	writeFileSync( OUT_DIR_STR + phoRecObj.outStr, webBufObj ); // What: Photo Write Call. Why: The page imports the copy from src. How: This writes it at its path under src.

	console.log( `Wrote ${ phoRecObj.outStr } (${ webBufObj.length.toLocaleString( 'en-US' ) } bytes).` ); // What: Result Log Call. Why: The run should say what it wrote. How: This prints the copy's name and size.


}



await broInsObj.close(); // What: Browser Close Call. Why: The script should exit once the photos are saved. How: This shuts Chromium down.

// #endregion Module Init


