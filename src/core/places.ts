


/**
 * places.ts = Places
 *
 * @summary
 * Every place to eat the guide lists, as one table of records, plus the town
 * and kind lists the listing's filters offer, worked out from the table, and
 * the helper that turns a record into a Google Maps search. The
 * first records come from research of public sources (each place's own site
 * or page, and directory and lake guide listings) and are still to be
 * curated by hand before launch: each carries the level of confidence its
 * sources gave it, and a detail no source confirmed is left out rather than
 * guessed.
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

type CheLevTyp = 'high' | 'low' | 'maybe-closed' | 'medium'; // What: Check Level Type. Why: Each record says how sure its sources made it, so curation can start with the shakiest. How: This lists the four levels, from confirmed by the place's own page or an official listing to possibly closed.

type PlaRecTyp = { // What: Place Record Type. Why: The listing, the search, and the home page's picks all read the same record. How: This types one row of PLA_REC_ARR, whose shape block describes each field.


	addStr?    : string,    // What: Address String. Why: A visitor needs to know where the place is. How: This holds its street address, left out where no source gave one.
	cheStr     : CheLevTyp, // What: Check String. Why: Curation needs to know how well each record is confirmed. How: This holds one of the check levels.
	desStr     : string,    // What: Description String. Why: A card says in a sentence what the place is. How: This holds that sentence, written for the guide.
	fraBoo?    : boolean,   // What: Franchise Boolean. Why: A chain's counter inside a store still feeds a visitor, though the home page's picks show off local places. How: This is true for a chain's counter, which the picks leave out.
	latNum     : number,    // What: Latitude Number. Why: The listing measures how far each place is from a starting point. How: This holds the place's latitude in degrees, to five places.
	lonNum     : number,    // What: Longitude Number. Why: The listing measures how far each place is from a starting point. How: This holds the place's longitude in degrees, to five places.
	mapStr?    : string,    // What: Map String. Why: A map link should open the place's own listing on Google Maps, which some places carry under another name. How: This holds the name Google lists it under where that differs, or is empty where Google doesn't list it.
	mapTowBoo? : boolean,   // What: Map Town Boolean. Why: Some places' Google listings give only their town, so a search with the street address lands on the address instead. How: This is true where the map search should pair the place's map name with its town alone.
	namStr     : string,    // What: Name String. Why: Every place is listed by its name. How: This holds the name as the place writes it.
	phoStr?    : string,    // What: Phone String. Why: A visitor may want to call ahead. How: This holds the number as dashed digits, left out where no source gave one.
	seaBoo?    : boolean,   // What: Seasonal Boolean. Why: Some lakeside places open only for the warm months. How: This is true where a source says so.
	sluStr     : string,    // What: Slug String. Why: Each place will have its own page at its own address. How: This holds the kebab-case name that address will use.
	tagArr     : string[],  // What: Tag Array. Why: Visitors look for a kind of food or a kind of place. How: This lists the place's kinds, which the search and the kind filter read.
	towStr     : string,    // What: Town String. Why: Visitors look for places near where they're staying. How: This holds the town the place's address names.
	unlBoo?    : boolean,   // What: Unlisted Boolean. Why: A place can sit outside the area the guide covers for now without losing its page. How: This is true for a place left out of everything a visitor browses.
	webStr?    : string     // What: Website String. Why: A visitor may want the place's own site or page. How: This holds its address, left out where no source gave one.


};

// #endregion Types



// #region Constants

// #region PLA_REC_ARR

/**
 * PLA_REC_ARR = Place Record Array
 *
 * @summary
 * Every place to eat with a row in the guide, unlisted ones included, in
 * alphabetical order by name. Each row is a PlaRecTyp, with these fields:
 *
 *  - `addStr` (string, optional): the street address.
 *
 *  - `cheStr` (CheLevTyp): how well the record is confirmed: `high` by the
 *    place's own page or an official listing, `medium` by several
 *    directories that agree, `low` by a single or stale source, and
 *    `maybe-closed` where a source says it closed or nothing recent turned
 *    up.
 *
 *  - `desStr` (string): one sentence about the place, for its card.
 *
 *  - `fraBoo` (boolean, optional): true for a chain's counter inside a
 *    store, which the home page's picks leave out.
 *
 *  - `latNum` and `lonNum` (number): the place's map position in degrees,
 *    to five places, read from the place's pin on Google Maps, or from its
 *    address's pin where Google doesn't list it.
 *
 *  - `mapStr` (string, optional): the name Google Maps lists the place
 *    under, where it differs from `namStr`, or empty where Google doesn't
 *    list the place, so its map links search the address alone.
 *
 *  - `mapTowBoo` (boolean, optional): true where Google's listing gives
 *    only the place's town, so its map links search the map name with the
 *    town rather than the street address.
 *
 *  - `namStr` (string): the place's name.
 *
 *  - `phoStr` (string, optional): the phone number, as dashed digits.
 *
 *  - `seaBoo` (boolean, optional): true where the place opens only for the
 *    warm months.
 *
 *  - `sluStr` (string): the kebab-case name its own page's address will use.
 *
 *  - `tagArr` (string[]): its kinds of food or place.
 *
 *  - `towStr` (string): the town its address names.
 *
 *  - `unlBoo` (boolean, optional): true for a place that's unlisted: its page
 *    still opens at its address, kept out of search results, but the
 *    listing, the filters, the picks, and the counts all leave it out.
 *
 *  - `webStr` (string, optional): its own site or page.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
*/

const PLA_REC_ARR : PlaRecTyp[] = [ // What: Place Record Array. Why: The guide's places live in one table that every page reads. How: This holds one row per place, in alphabetical order by name.


	{ // What: 254 Cafe Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr : '20254 Highway 254, Wheatland, MO 65779',
		cheStr : 'high',
		latNum : 37.89176,
		lonNum : -93.38071,
		namStr : '254 Cafe',
		phoStr : '417-282-1520',
		sluStr : '254-cafe',
		tagArr : [ 'Diner', 'Breakfast' ],
		towStr : 'Wheatland',
		webStr : 'https://www.facebook.com/people/254-Cafe/100090630271972/',

		desStr : 'A family-style diner on Highway 254 on the way to the lake, serving breakfast all day and a jumbo pork tenderloin.'


	},

	{ // What: Caseys At Hermitage Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr : '23573 US-54, Hermitage, MO 65668',
		cheStr : 'high',
		fraBoo : true,
		latNum : 37.94278,
		lonNum : -93.31699,
		namStr : 'Casey’s',
		phoStr : '417-434-9420',
		sluStr : 'caseys-at-hermitage',
		tagArr : [ 'Pizza', 'Breakfast' ],
		towStr : 'Hermitage',
		webStr : 'https://www.caseys.com/',

		desStr : 'A Casey’s gas station and store on Highway 54 in Hermitage, with round and pan pizzas, breakfast pizzas, wings, and sides from its own kitchen.'


	},

	{ // What: Caseys At Wheatland Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr : '19024 US-54, Wheatland, MO 65779',
		cheStr : 'high',
		fraBoo : true,
		latNum : 37.94595,
		lonNum : -93.40027,
		namStr : 'Casey’s',
		phoStr : '417-263-3529',
		sluStr : 'caseys-at-wheatland',
		tagArr : [ 'Pizza', 'Breakfast' ],
		towStr : 'Wheatland',
		webStr : 'https://www.caseys.com/',

		desStr : 'A Casey’s gas station and store on Highway 54 in Wheatland, with round and pan pizzas, breakfast pizzas, wings, and sides from its own kitchen.'


	},

	{ // What: Cashew Express Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr : '18565 Museum St, Hermitage, MO 65668',
		cheStr : 'high',
		latNum : 37.94268,
		lonNum : -93.31789,
		mapStr : '',
		namStr : 'Cashew Express',
		sluStr : 'cashew-express',
		tagArr : [ 'Chinese', 'Food Truck' ],
		towStr : 'Hermitage',
		webStr : 'https://www.facebook.com/profile.php?id=61579756747505',

		desStr : 'A food truck on US-54 in Hermitage serving Springfield-style cashew chicken, with fried rice, egg rolls, and crab rangoon.'


	},

	{ // What: Crappie Hole Bar And Grill Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr : '20774 CR 295, Hermitage, MO 65668',
		cheStr : 'high',
		latNum : 37.91013,
		lonNum : -93.30274,
		mapStr : 'The Crappie Hole',
		namStr : 'Crappie Hole Bar & Grill',
		phoStr : '417-745-0220',
		sluStr : 'crappie-hole-bar-and-grill',
		tagArr : [ 'Bar & Grill' ],
		towStr : 'Hermitage',
		webStr : 'https://www.facebook.com/people/Crappie-Hole-Bar-Grill/100057376071437/',

		desStr : 'A brick bar and grill near Hermitage serving appetizers, half-pound burgers, hot beef sandwiches, and catfish and country fried steak dinners.'


	},

	{ // What: Godfathers Pizza Express Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr : '22888 MO Hwy 64, Hermitage, MO 65668',
		cheStr : 'high',
		fraBoo : true,
		latNum : 37.87650,
		lonNum : -93.26606,
		mapStr : 'Hobo’s Eagle Stop',
		namStr : 'Godfather’s Pizza Express',
		phoStr : '417-993-0301',
		sluStr : 'godfathers-pizza-express',
		tagArr : [ 'Pizza', 'Breakfast' ],
		towStr : 'Hermitage',
		webStr : 'https://www.facebook.com/EagleStopHermitage',

		desStr : 'A Godfather’s Pizza counter inside Hobo’s Eagle Stop on Highway 64 near Nemo, with specialty pies, breakfast pizzas, and cheesesticks.'


	},

	{ // What: Hermitage Coffee Shop Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr : '208 S Spring St, Hermitage, MO 65668',
		cheStr : 'high',
		latNum : 37.94094,
		lonNum : -93.31659,
		namStr : 'Hermitage Coffee Shop',
		phoStr : '417-745-6448',
		sluStr : 'hermitage-coffee-shop',
		tagArr : [ 'Cafe', 'Breakfast' ],
		towStr : 'Hermitage',

		desStr : 'A small-town cafe in Hermitage serving breakfast and lunch on weekdays, known for its biscuits and gravy.'


	},

	{ // What: Hickamo Country Store Cafe Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr : '18718 Highway 54, Wheatland, MO 65779',
		cheStr : 'high',
		latNum : 37.94588,
		lonNum : -93.40701,
		mapStr : 'Hickamo',
		namStr : 'Hickamo Country Store Cafe',
		phoStr : '417-282-1271',
		sluStr : 'hickamo-country-store-cafe',
		tagArr : [ 'Cafe', 'Breakfast', 'Fried Chicken' ],
		towStr : 'Wheatland',
		webStr : 'https://www.hickamo.com/cafe',

		desStr : 'A country store on Highway 54 with a cafe serving breakfast, burgers, tacos, fried chicken, pizza, and ice cream.'


	},

	{ // What: Hickory Pit BBQ Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr : 'Urbana, MO 65767',
		cheStr : 'high',
		latNum : 37.84226,
		lonNum : -93.16686,
		mapStr : '',
		namStr : 'Hickory Pit BBQ',
		phoStr : '417-770-3816',
		sluStr : 'hickory-pit-bbq',
		tagArr : [ 'BBQ', 'Food Truck' ],
		towStr : 'Urbana',
		webStr : 'https://www.facebook.com/profile.php?id=61568454152508',

		desStr : 'A barbecue food trailer based in Urbana that sets up around Hickory and Dallas counties, with brisket, ribs, burnt ends, and smoked mac and cheese.'


	},

	{ // What: Hickory Ridge Hwy 83 Resort And Marina Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr : '26933 Lightfoot Park, Flemington, MO 65650',
		cheStr : 'high',
		latNum : 37.82220,
		lonNum : -93.35949,
		mapStr : 'Hickory Ridge Hwy 83 Marina',
		namStr : 'Hickory Ridge Hwy 83 Resort and Marina',
		phoStr : '417-282-6341',
		seaBoo : true,
		sluStr : 'hickory-ridge-hwy-83-resort-and-marina',
		tagArr : [ 'Marina', 'Breakfast', 'Pizza' ],
		towStr : 'Flemington',

		desStr : 'A resort and marina off Highway 83 whose dock cafe serves weekend breakfasts and 16-inch pizzas in the warm months.'


	},

	{ // What: Home Town Diner Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr : '902 West Highway 54, Hermitage, MO 65668',
		cheStr : 'high',
		latNum : 37.94669,
		lonNum : -93.33749,
		namStr : 'Home Town Diner',
		phoStr : '417-912-6704',
		sluStr : 'home-town-diner',
		tagArr : [ 'Diner', 'Breakfast', 'Home Cooking' ],
		towStr : 'Hermitage',
		webStr : 'https://www.facebook.com/p/Home-Town-Diner-100036275084144/',

		desStr : 'A friendly diner on Highway 54 serving homemade breakfast and lunch, with fried chicken on Sundays and homemade rolls and pies.'


	},

	{ // What: Hot Jos And Cold Mos Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr : '202 S Spring St, Hermitage, MO 65668',
		cheStr : 'high',
		latNum : 37.94126,
		lonNum : -93.31662,
		mapStr : '',
		namStr : 'Hot Jo’s & Cold Mo’s',
		phoStr : '417-594-6485',
		sluStr : 'hot-jos-and-cold-mos',
		tagArr : [ 'Coffee', 'Breakfast', 'Home Cooking' ],
		towStr : 'Hermitage',
		webStr : 'https://www.facebook.com/profile.php?id=61595633173766',

		desStr : 'A coffee shop on the Hermitage square with home-cooked breakfast and lunch, fresh pastries, and family dinners to pick up.'


	},

	{ // What: Hunt Brothers Pizza At Alps Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr : '25817 MO-64, Pittsburg, MO 65724',
		cheStr : 'high',
		fraBoo : true,
		latNum : 37.83655,
		lonNum : -93.29765,
		mapStr : 'ALPS Supermarket',
		namStr : 'Hunt Brothers Pizza',
		phoStr : '417-852-1111',
		sluStr : 'hunt-brothers-pizza-at-alps',
		tagArr : [ 'Pizza', 'Breakfast' ],
		towStr : 'Pittsburg',
		webStr : 'https://www.facebook.com/alpsgrocery',

		desStr : 'A Hunt Brothers Pizza counter inside ALPS Foods on Highway 64 near Pittsburg, with 12-inch pizzas, Hunk A Pizza slices, and wings.'


	},

	{ // What: Hunt Brothers Pizza At Bullseye Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr : '25516 MO-64, Pittsburg, MO 65724',
		cheStr : 'high',
		fraBoo : true,
		latNum : 37.84063,
		lonNum : -93.29822,
		namStr : 'Hunt Brothers Pizza',
		phoStr : '417-852-4488',
		sluStr : 'hunt-brothers-pizza-at-bullseye',
		tagArr : [ 'Pizza', 'Breakfast' ],
		towStr : 'Pittsburg',
		webStr : 'https://www.huntbrotherspizza.com/',

		desStr : 'A Hunt Brothers Pizza counter inside the Bullseye gas station on Highway 64 in Pittsburg, with 12-inch pizzas, Hunk A Pizza slices, and wings.'


	},

	{ // What: Latte Da Coffee Co Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr : '19040 4th Ave, Wheatland, MO 65779',
		cheStr : 'high',
		latNum : 37.94553,
		lonNum : -93.40079,
		namStr : 'Latte-Da Coffee Co.',
		phoStr : '417-912-5717',
		sluStr : 'latte-da-coffee-co',
		tagArr : [ 'Coffee', 'Energy Drinks' ],
		towStr : 'Wheatland',
		webStr : 'https://www.facebook.com/profile.php?id=61558483534459',

		desStr : 'A coffee trailer in Wheatland with seasonal lattes and energy drinks, plus a second truck that travels. Drinks only, no food.'


	},

	{ // What: Marva Lous Day Donuts Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr : '23503 US Hwy 54, Hermitage, MO 65668',
		cheStr : 'high',
		latNum : 37.94252,
		lonNum : -93.31853,
		namStr : 'Marva-Lous Day Donuts',
		phoStr : '417-718-6930',
		sluStr : 'marva-lous-day-donuts',
		tagArr : [ 'Donuts', 'Coffee' ],
		towStr : 'Hermitage',
		webStr : 'https://www.facebook.com/profile.php?id=61572518097087',

		desStr : 'A veteran-owned donut shop on Highway 54 with fresh donuts, fritters, kolaches, coffee, and Lotus energy drinks.'


	},

	{ // What: Memaws Shake Shack Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr : '24145 State Hwy 254, Hermitage, MO 65668',
		cheStr : 'high',
		latNum : 37.90836,
		lonNum : -93.30841,
		mapStr : 'Memaw’s',
		namStr : 'Memaw’s Shake Shack',
		phoStr : '417-745-0053',
		sluStr : 'memaws-shake-shack',
		tagArr : [ 'Burgers', 'Ice Cream' ],
		towStr : 'Hermitage',
		webStr : 'https://www.facebook.com/profile.php?id=100057264617282',

		desStr : 'A retro roadside diner on Highway 254 with burgers, chili dogs, fish baskets, and soft serve shakes and concretes.'


	},

	{ // What: Mikes Pomme BBQ Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr : 'Wheatland, MO 65779',
		cheStr : 'high',
		latNum : 37.94614,
		lonNum : -93.40103,
		mapStr : '',
		namStr : 'Mike’s Pomme BBQ',
		phoStr : '417-298-7776',
		sluStr : 'mikes-pomme-bbq',
		tagArr : [ 'BBQ', 'Food Truck' ],
		towStr : 'Wheatland',
		webStr : 'https://www.facebook.com/profile.php?id=61566395879275',

		desStr : 'A barbecue food truck near Wheatland with hickory-smoked brisket, ribs, burnt ends, and bacon-wrapped Hogs and Dogs.'


	},

	{ // What: Mr Eds Drive In Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr : '3192 US Highway 65, Urbana, MO 65767',
		cheStr : 'high',
		latNum : 37.86004,
		lonNum : -93.17691,
		namStr : 'Mr. Ed’s Drive In',
		phoStr : '417-993-5316',
		sluStr : 'mr-eds-drive-in',
		tagArr : [ 'Burgers', 'Ice Cream' ],
		towStr : 'Urbana',
		webStr : 'https://www.mredsdrivein.net/Menu.html',

		desStr : 'A drive-in on Highway 65 just north of Urbana since 1963, with cheeseburgers, hand-cut tenderloins, Suzy Q’s, and ice cream.'


	},

	{ // What: Nemo Lanes And Sports Bar Cafe Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr : '26868 Highway NN, Hermitage, MO 65668',
		cheStr : 'high',
		latNum : 37.87637,
		lonNum : -93.26059,
		namStr : 'Nemo Lanes & Sports Bar Cafe',
		phoStr : '417-993-4274',
		sluStr : 'nemo-lanes-and-sports-bar-cafe',
		tagArr : [ 'Pizza', 'Sports Bar', 'Bowling' ],
		towStr : 'Hermitage',
		webStr : 'https://www.nemolanes.com/menu',

		desStr : 'A ten-lane bowling alley near Nemo with a sports bar and cafe serving homemade pizza, sandwiches, wraps, and appetizers.'


	},

	{ // What: Paulie Ds Pizza Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr : '21062 MO 254 Highway, Galmey, MO 65779',
		cheStr : 'high',
		latNum : 37.89375,
		lonNum : -93.36563,
		namStr : 'Paulie D’s Pizza',
		phoStr : '417-406-0959',
		sluStr : 'paulie-ds-pizza',
		tagArr : [ 'Pizza' ],
		towStr : 'Wheatland',
		webStr : 'https://www.pauliedspizza.com/menu',

		desStr : 'A locally owned pizza place near Wheatland, with dough made fresh every day and hand-tossed or thin crusts.'



	},

	{ // What: Petes Paradise Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr : '19998 Hwy 254, Wheatland, MO 65779',
		cheStr : 'high',
		latNum : 37.89091,
		lonNum : -93.38593,
		mapStr : 'Pete’s Paradise LLC',
		namStr : 'Pete’s Paradise',
		phoStr : '417-557-1015',
		sluStr : 'petes-paradise',
		tagArr : [ 'Bar & Grill', 'Live Music' ],
		towStr : 'Wheatland',
		webStr : 'https://www.facebook.com/people/Petes-Paradise/61577450480116/',

		desStr : 'A bar and grill on Highway 254 near Wheatland, with burgers, sliders, street tacos, wings, and live music some nights.'


	},

	{ // What: Pollo Loco Mexican Restaurant Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr : '23776 County Road 277, Pittsburg, MO 65724',
		cheStr : 'high',
		latNum : 37.86685,
		lonNum : -93.31392,
		namStr : 'Pollo Loco Mexican Restaurant',
		phoStr : '417-991-6660',
		sluStr : 'pollo-loco-mexican-restaurant',
		tagArr : [ 'Mexican' ],
		towStr : 'Pittsburg',
		webStr : 'https://www.facebook.com/profile.php?id=61588626234065',

		desStr : 'A Mexican restaurant on County Road 277 near Pittsburg, with fajitas, enchiladas, chicken specialties, lunch specials, and margaritas.'


	},

	{ // What: Pomme de Ritas Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr : '24474 Hwy 254, Hermitage, MO 65668',
		cheStr : 'high',
		latNum : 37.90633,
		lonNum : -93.30297,
		namStr : 'Pomme de Ritas',
		phoStr : '417-745-6900',
		sluStr : 'pomme-de-ritas',
		tagArr : [ 'Tex-Mex', 'BBQ', 'Live Music' ],
		towStr : 'Hermitage',
		webStr : 'https://www.facebook.com/profile.php?id=100076350699376',

		desStr : 'A Tex-Mex and barbecue restaurant on Highway 254 in Hermitage, with burritos, tacos, smoked brisket, ribs, and live music.'


	},

	{ // What: Pomme De Terre State Park Marina Store And Grill Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr    : 'Highway 64 B 23451 Park Entrance Rd., Pittsburg, MO 65724',
		cheStr    : 'high',
		latNum    : 37.87607,
		lonNum    : -93.31562,
		mapStr    : 'Marina Store',
		mapTowBoo : true,
		namStr    : 'Pomme de Terre State Park Marina Store & Grill',
		phoStr    : '417-852-1031',
		seaBoo    : true,
		sluStr    : 'pomme-de-terre-state-park-marina-store-and-grill',
		tagArr    : [ 'Marina', 'Burgers', 'Ice Cream' ],
		towStr    : 'Pittsburg',
		webStr    : 'https://mofunparks.com/',

		desStr : 'The store and grill on the state park marina’s dock near Pittsburg, serving burgers, tacos, nachos, baskets, and hand-dipped ice cream, in season.'


	},

	{ // What: Pomme Haven Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr : '24305 State Hwy 64B, Pittsburg, MO 65724',
		cheStr : 'high',
		latNum : 37.85874,
		lonNum : -93.29640,
		mapStr : 'Pomme Haven LLC',
		namStr : 'Pomme Haven',
		phoStr : '417-861-9351',
		sluStr : 'pomme-haven',
		tagArr : [ 'Pizza', 'Ice Cream' ],
		towStr : 'Pittsburg',
		webStr : 'https://www.facebook.com/p/Pomme-Haven-LLC-61575656517583/',

		desStr : 'A pizza and soft serve stop on Highway 64B near Pittsburg, with specialty pizzas, wings, cones, sundaes, floats, and shakes.'


	},

	{ // What: Pretty Caffeinated Coffee Co Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr : '22940 State Highway 64, Hermitage, MO 65668',
		cheStr : 'high',
		latNum : 37.87633,
		lonNum : -93.26455,
		namStr : 'Pretty Caffeinated Coffee Co.',
		phoStr : '360-580-7331',
		sluStr : 'pretty-caffeinated-coffee-co',
		tagArr : [ 'Coffee', 'Energy Drinks', 'Food Truck' ],
		towStr : 'Hermitage',
		webStr : 'https://www.facebook.com/profile.php?id=61592096632472',

		desStr : 'A coffee truck on Highway 64 near Nemo, pouring signature lattes and mochas, Lotus energy drinks, dirty sodas, and Red Bull spritzers.'


	},

	{ // What: Rural Sips And Dips Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr : '18314 US Hwy 65, Preston, MO 65732',
		cheStr : 'high',
		latNum : 37.94432,
		lonNum : -93.20884,
		namStr : 'Rural Sips & Dips',
		phoStr : '417-718-9337',
		sluStr : 'rural-sips-and-dips',
		tagArr : [ 'Ice Cream', 'Coffee' ],
		towStr : 'Preston',
		webStr : 'https://www.facebook.com/people/Rural-Sips-Dips/61577094878722/',

		desStr : 'A drive-thru stop on Highway 65 in Preston for coffee, sodas, energy drinks, lemonade, and hand-dipped ice cream, with drinks that change each season.'


	},

	{ // What: The Harbor Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr    : '23140 Quarry Point Rd., Hermitage, MO 65668',
		cheStr    : 'high',
		latNum    : 37.89472,
		lonNum    : -93.32419,
		mapStr    : 'Harbor Marina',
		mapTowBoo : true,
		namStr    : 'The Harbor',
		phoStr    : '417-745-6865',
		seaBoo    : true,
		sluStr    : 'the-harbor',
		tagArr    : [ 'Marina', 'Bar & Grill', 'Live Music' ],
		towStr    : 'Hermitage',
		webStr    : 'https://www.theharboratpomme.com/eating',

		desStr : 'A restaurant and bar on a floating deck at a lakeside campground and marina, with smashed burgers, pizza, frozen drinks, and weekend music.'


	},

	{ // What: The Preston Cafe Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr : 'Highways 65 and 54, Preston, MO 65732',
		cheStr : 'high',
		latNum : 37.94164,
		lonNum : -93.20760,
		mapStr : 'Preston Cafe',
		namStr : 'The Preston Cafe',
		phoStr : '417-722-4227',
		sluStr : 'the-preston-cafe',
		tagArr : [ 'Diner', 'Breakfast' ],
		towStr : 'Preston',
		webStr : 'https://www.facebook.com/profile.php?id=61559053642462',

		desStr : 'A locally owned diner where Highways 65 and 54 meet in Preston, with breakfast all day, plate lunches, and all-you-can-eat weekend dinners.'


	},

	{ // What: The Rustic Spoon Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr : '11446 US 54, Weaubleau, MO 65774',
		cheStr : 'high',
		latNum : 37.89073,
		lonNum : -93.54353,
		namStr : 'The Rustic Spoon',
		phoStr : '417-428-3019',
		sluStr : 'the-rustic-spoon',
		tagArr : [ 'Breakfast', 'BBQ', 'Desserts' ],
		towStr : 'Weaubleau',
		unlBoo : true,
		webStr : 'https://www.therusticspoonweaubleau.com/the-rustic-spoon-restaurant-in-weaubleau-missouri-menu',

		desStr : 'A family restaurant on Highway 54 serving breakfast, smoked brisket, pork, and chicken, and desserts such as sundaes and cheesecake.'


	},

	{ // What: Turn 1 Bar And Grill Row. Why: This is one place to eat in the guide. How: The shape block above describes its fields.


		addStr : '19502 State Highway 254, Wheatland, MO 65779',
		cheStr : 'high',
		latNum : 37.89453,
		lonNum : -93.39209,
		namStr : 'Turn 1 Bar & Grill',
		phoStr : '417-282-1662',
		sluStr : 'turn-1-bar-and-grill',
		tagArr : [ 'Bar & Grill', 'Sports Bar' ],
		towStr : 'Wheatland',
		webStr : 'https://www.facebook.com/people/Turn-1-Bar-Grill/61550854203518/',

		desStr : 'A NASCAR-themed bar and grill near Lucas Oil Speedway with daily specials, pool, and darts.'


	}


];

// #endregion PLA_REC_ARR


const LIS_PLA_ARR = PLA_REC_ARR.filter( ( plaRecObj ) => !plaRecObj.unlBoo );                          // What: Listed Place Array. Why: Whatever a visitor browses should leave the unlisted places out. How: This keeps the rows not marked unlisted, in the table's order.
const TAG_NAM_ARR = [ ...new Set( LIS_PLA_ARR.flatMap( ( plaRecObj ) => plaRecObj.tagArr ) ) ].sort(); // What: Tag Name Array. Why: The kind filter offers every kind some listed place carries, and only those. How: This gathers every listed row's tags, drops repeats, and sorts them alphabetically.
const TOW_NAM_ARR = [ ...new Set( LIS_PLA_ARR.map( ( plaRecObj ) => plaRecObj.towStr ) ) ].sort();     // What: Town Name Array. Why: The town filter offers every town some listed place is in, and only those. How: This gathers every listed row's town, drops repeats, and sorts them alphabetically.

// #endregion Constants



// #region Helpers

// #region mapQueFun

/**
 * mapQueFun = Map Query Function
 *
 * @summary
 * Builds the text a map search or a map frame looks for, so a search opens
 * the place's own listing on Google Maps rather than a pin on its address.
 * It pairs the name Google lists the place under (its `mapStr`, or else its
 * own name) with its address, or with only the town for a place whose
 * listing gives no street (`mapTowBoo`), and gives the address alone for a
 * place Google doesn't list.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param plaRecObj - Place Record Object: The place's listing record.
 * @param addTexStr - Address Text String: The place's address, as the link
 *                    shows it, its street before the first comma.
 *
 * @returns The search text.
 *
 * @example
 * ```ts
 * mapQueFun(plaRecObj, '20254 Highway 254, Wheatland, MO 65779')
 * // => '254 Cafe, 20254 Highway 254, Wheatland, MO 65779'
 * ```
 *
*/

function mapQueFun ( plaRecObj : PlaRecTyp, addTexStr : string ) : string {


	const mapNamStr = plaRecObj.mapStr ?? plaRecObj.namStr;                                               // What: Map Name String. Why: Google's name for a place can differ from the guide's. How: This takes the place's map name where it has one, or else its own name.
	const seaAddStr = plaRecObj.mapTowBoo ? addTexStr.slice( addTexStr.indexOf( ', ' ) + 2 ) : addTexStr; // What: Search Address String. Why: A listing with no street address isn't found by one. How: This drops the street, everything up to the first comma, where the place's listing gives only its town.



	return mapNamStr === '' ? addTexStr : `${ mapNamStr }, ${ seaAddStr }`; // What: Search Text Return. Why: Google finds a business by its name and address, while a place it doesn't list is found only by address. How: This joins the name and the search address, or gives the full address alone when the map name is empty.


}

// #endregion mapQueFun

// #endregion Helpers



// #region Exports

export { LIS_PLA_ARR, mapQueFun, PLA_REC_ARR, type PlaRecTyp, TAG_NAM_ARR, TOW_NAM_ARR }; // What: Named Exports. Why: The pages read the places and the filter lists, type the records they pass around, and link each place to its map listing. How: This exports the listed places, the whole table, its record type, the two lists, and the map search helper.

// #endregion Exports


