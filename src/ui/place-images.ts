


// #region Imports

import caeFroUrl from '../assets/places/cashew-express-front.webp';                                         // What: Cashew-Express Front URL. Why: Cashew Express's hero shows a photo of its trailer. How: Vite resolves this to the photo's hashed address.
import caeFrsUrl from '../assets/places/cashew-express-front-small.webp';                                   // What: Cashew-Express Front-Small URL. Why: A narrow screen gets a smaller copy of Cashew Express's photo. How: Vite resolves this to the smaller copy's hashed address.
import caeLogUrl from '../assets/places/cashew-express-logo.svg';                                           // What: Cashew-Express Logo URL. Why: Cashew Express's page and card show the badge made for it. How: Vite resolves this to the drawing's hashed address.
import cahFroUrl from '../assets/places/caseys-at-hermitage-front.webp';                                    // What: Caseys-At-Hermitage Front URL. Why: Casey's at Hermitage's hero shows the store's front. How: Vite resolves this to the photo's hashed address.
import cahFrsUrl from '../assets/places/caseys-at-hermitage-front-small.webp';                              // What: Caseys-At-Hermitage Front-Small URL. Why: A narrow screen gets a smaller copy of the photo. How: Vite resolves this to the smaller copy's hashed address.
import casLogUrl from '../assets/places/caseys-logo.svg';                                                   // What: Caseys Logo URL. Why: Both Casey's pages and cards show the chain's logo, its name on a red barn under a weathervane. How: Vite resolves this drawing to its hashed address, which stays sharp at both sizes.
import cawFroUrl from '../assets/places/caseys-at-wheatland-front.webp';                                    // What: Caseys-At-Wheatland Front URL. Why: Casey's at Wheatland's hero shows the store's front. How: Vite resolves this to the photo's hashed address.
import cawFrsUrl from '../assets/places/caseys-at-wheatland-front-small.webp';                              // What: Caseys-At-Wheatland Front-Small URL. Why: A narrow screen gets a smaller copy of the photo. How: Vite resolves this to the smaller copy's hashed address.
import chbFroUrl from '../assets/places/crappie-hole-bar-and-grill-front.webp';                             // What: Crappie-Hole Front URL. Why: Crappie Hole Bar & Grill's hero shows its brick building and sign. How: Vite resolves this to the hashed file.
import chbFrsUrl from '../assets/places/crappie-hole-bar-and-grill-front-small.webp';                       // What: Crappie-Hole Front-Small URL. Why: A narrow screen gets a smaller copy of the photo. How: Vite resolves this to the hashed file.
import chbLogUrl from '../assets/places/crappie-hole-bar-and-grill-logo.svg';                               // What: Crappie-Hole Logo URL. Why: Crappie Hole Bar & Grill's page and card show the logo made for the guide from its menu. How: Vite resolves this to the hashed file.
import gpeFroUrl from '../assets/places/godfathers-pizza-express-front.webp';                               // What: Godfathers-Pizza-Express Front URL. Why: Godfather's Pizza Express's hero shows the front of Hobo's Eagle Stop, the store it's inside. How: Vite resolves this to the photo's hashed address.
import gpeFrsUrl from '../assets/places/godfathers-pizza-express-front-small.webp';                         // What: Godfathers-Pizza-Express Front-Small URL. Why: A narrow screen gets a smaller copy of the photo. How: Vite resolves this to the smaller copy's hashed address.
import gpeLogUrl from '../assets/places/godfathers-pizza-express-logo.svg';                                 // What: Godfathers-Pizza-Express Logo URL. Why: Godfather's Pizza Express's page and card show its wide logo, a steaming pizza beside its name. How: Vite resolves this drawing to its hashed address, which stays sharp at both sizes.
import hbaFroUrl from '../assets/places/hunt-brothers-pizza-at-alps-front.webp';                            // What: Hunt-Brothers-Alps Front URL. Why: The ALPS Foods counter's hero shows the front of the store it's inside. How: Vite resolves this to the photo's hashed address.
import hbaFrsUrl from '../assets/places/hunt-brothers-pizza-at-alps-front-small.webp';                      // What: Hunt-Brothers-Alps Front-Small URL. Why: A narrow screen gets a smaller copy of the photo. How: Vite resolves this to the smaller copy's hashed address.
import hbbFroUrl from '../assets/places/hunt-brothers-pizza-at-bullseye-front.webp';                        // What: Hunt-Brothers-Bullseye Front URL. Why: The Bullseye counter's hero shows the gas station it's inside. How: Vite resolves this to the photo's hashed address.
import hbbFrsUrl from '../assets/places/hunt-brothers-pizza-at-bullseye-front-small.webp';                  // What: Hunt-Brothers-Bullseye Front-Small URL. Why: A narrow screen gets a smaller copy of the photo. How: Vite resolves this to the smaller copy's hashed address.
import hbpLogUrl from '../assets/places/hunt-brothers-pizza-logo.svg';                                      // What: Hunt-Brothers-Pizza Logo URL. Why: Both Hunt Brothers counters' pages and cards show the chain's wide logo, its name on a green badge. How: Vite resolves this drawing to its hashed address, which stays sharp at both sizes.
import hcsFroUrl from '../assets/places/hermitage-coffee-shop-front.webp';                                  // What: Hermitage-Coffee-Shop Front URL. Why: Hermitage Coffee Shop's hero shows a photo of its front. How: Vite resolves this to the photo's hashed address.
import hcsFrsUrl from '../assets/places/hermitage-coffee-shop-front-small.webp';                            // What: Hermitage-Coffee-Shop Front-Small URL. Why: A narrow screen gets a smaller copy of Hermitage Coffee Shop's photo. How: Vite resolves this to the smaller copy's hashed address.
import hcsLogUrl from '../assets/places/hermitage-coffee-shop-logo.svg';                                    // What: Hermitage-Coffee-Shop Logo URL. Why: Hermitage Coffee Shop's page and card show the badge made for it. How: Vite resolves this to the drawing's hashed address.
import hicFroUrl from '../assets/places/hickamo-country-store-cafe-front.webp';                             // What: Hickamo Front URL. Why: Hickamo Country Store Cafe's hero shows the store's long front. How: Vite resolves this to the photo's hashed address.
import hicFrsUrl from '../assets/places/hickamo-country-store-cafe-front-small.webp';                       // What: Hickamo Front-Small URL. Why: A narrow screen gets a smaller copy of Hickamo's photo. How: Vite resolves this to the smaller copy's hashed address.
import hicLogUrl from '../assets/places/hickamo-country-store-cafe-logo.svg';                               // What: Hickamo Logo URL. Why: Hickamo Country Store Cafe's page and card show its sign-shaped logo. How: Vite resolves this drawing to its hashed address, which stays sharp at both sizes.
import hipFroUrl from '../assets/places/hickory-pit-bbq-front.webp';                                        // What: Hickory-Pit Front URL. Why: Hickory Pit BBQ's hero shows its trailer and smoker. How: Vite resolves this to the photo's hashed address.
import hipFrsUrl from '../assets/places/hickory-pit-bbq-front-small.webp';                                  // What: Hickory-Pit Front-Small URL. Why: A narrow screen gets a smaller copy of the photo. How: Vite resolves this to the smaller copy's hashed address.
import hipLogUrl from '../assets/places/hickory-pit-bbq-logo.svg';                                          // What: Hickory-Pit Logo URL. Why: Hickory Pit BBQ's page and card show its wide logo, a smoker over its name and a pig. How: Vite resolves this drawing to its hashed address, which stays sharp at both sizes.
import hirFroUrl from '../assets/places/hickory-ridge-hwy-83-resort-and-marina-front.webp';                 // What: Hickory-Ridge Front URL. Why: Hickory Ridge's hero shows the resort from the air. How: Vite resolves this to the photo's hashed address.
import hirFrsUrl from '../assets/places/hickory-ridge-hwy-83-resort-and-marina-front-small.webp';           // What: Hickory-Ridge Front-Small URL. Why: A narrow screen gets a smaller copy of Hickory Ridge's photo. How: Vite resolves this to the smaller copy's hashed address.
import hirLogUrl from '../assets/places/hickory-ridge-hwy-83-resort-and-marina-logo.svg';                   // What: Hickory-Ridge Logo URL. Why: Hickory Ridge's page and card show its round logo. How: Vite resolves this drawing to its hashed address, which stays sharp at both sizes.
import hjcFroUrl from '../assets/places/hot-jos-and-cold-mos-front.webp';                                   // What: Hot-Jos-Cold Front URL. Why: Hot Jo's & Cold Mo's hero shows its stone building and its sign. How: Vite resolves this to the photo's hashed address.
import hjcFrsUrl from '../assets/places/hot-jos-and-cold-mos-front-small.webp';                             // What: Hot-Jos-Cold Front-Small URL. Why: A narrow screen gets a smaller copy of the photo. How: Vite resolves this to the smaller copy's hashed address.
import hjcLogUrl from '../assets/places/hot-jos-and-cold-mos-logo.svg';                                     // What: Hot-Jos-Cold Logo URL. Why: Hot Jo's & Cold Mo's page and card show its round logo, its name over a cup of coffee. How: Vite resolves this drawing to its hashed address, which stays sharp at both sizes.
import htdFroUrl from '../assets/places/home-town-diner-front.webp';                                        // What: Home-Town-Diner Front URL. Why: Home Town Diner's hero shows the diner's front. How: Vite resolves this to the photo's hashed address.
import htdFrsUrl from '../assets/places/home-town-diner-front-small.webp';                                  // What: Home-Town-Diner Front-Small URL. Why: A narrow screen gets a smaller copy of the diner's photo. How: Vite resolves this to the smaller copy's hashed address.
import htdLogUrl from '../assets/places/home-town-diner-logo.svg';                                          // What: Home-Town-Diner Logo URL. Why: Home Town Diner's page shows the round badge made for the guide. How: Vite resolves this to the badge's hashed address, which the card shows too, since a drawing stays sharp at any size.
import ldcFroUrl from '../assets/places/latte-da-coffee-co-front.webp';                                     // What: Latte-Da-Coffee Front URL. Why: Latte-Da Coffee Co.'s hero shows a photo of its trailer. How: Vite resolves this to the photo's hashed address.
import ldcFrsUrl from '../assets/places/latte-da-coffee-co-front-small.webp';                               // What: Latte-Da-Coffee Front-Small URL. Why: A narrow screen gets a smaller copy of Latte-Da Coffee Co.'s photo. How: Vite resolves this to the smaller copy's hashed address.
import ldcLogUrl from '../assets/places/latte-da-coffee-co-logo.svg';                                       // What: Latte-Da-Coffee Logo URL. Why: Latte-Da Coffee Co.'s page and card show its round logo, its name inside a ring of leaves. How: Vite resolves this drawing to its hashed address, which stays sharp at both sizes.
import mddFroUrl from '../assets/places/marva-lous-day-donuts-front.webp';                                  // What: Marva-Day-Donuts Front URL. Why: Marva-Lous Day Donuts' hero shows its front window. How: Vite resolves this to the photo's hashed address.
import mddFrsUrl from '../assets/places/marva-lous-day-donuts-front-small.webp';                            // What: Marva-Day-Donuts Front-Small URL. Why: A narrow screen gets a smaller copy of the photo. How: Vite resolves this to the smaller copy's hashed address.
import mddLogUrl from '../assets/places/marva-lous-day-donuts-logo.svg';                                    // What: Marva-Day-Donuts Logo URL. Why: Marva-Lous Day Donuts' page and card show its sunflower logo. How: Vite resolves this drawing to its hashed address, which stays sharp at both sizes.
import medFroUrl from '../assets/places/mr-eds-drive-in-front.webp';                                        // What: Mr-Eds-Drive Front URL. Why: Mr. Ed's Drive In's hero shows its front. How: Vite resolves this to the photo's hashed address.
import medFrsUrl from '../assets/places/mr-eds-drive-in-front-small.webp';                                  // What: Mr-Eds-Drive Front-Small URL. Why: A narrow screen gets a smaller copy of the photo. How: Vite resolves this to the smaller copy's hashed address.
import medLogUrl from '../assets/places/mr-eds-drive-in-logo.svg';                                          // What: Mr-Eds-Drive Logo URL. Why: Mr. Ed's Drive In's page and card show a badge made for the guide from its sign, a soft-serve cone over its name on a red diamond. How: Vite resolves this drawing to its hashed address, which stays sharp at both sizes.
import mpbFroUrl from '../assets/places/mikes-pomme-bbq-front.webp';                                        // What: Mikes-Pomme-BBQ Front URL. Why: Mike's Pomme BBQ's hero shows its trailer under its awning. How: Vite resolves this to the photo's hashed address.
import mpbFrsUrl from '../assets/places/mikes-pomme-bbq-front-small.webp';                                  // What: Mikes-Pomme-BBQ Front-Small URL. Why: A narrow screen gets a smaller copy of the trailer's photo. How: Vite resolves this to the smaller copy's hashed address.
import mpbLogUrl from '../assets/places/mikes-pomme-bbq-logo.svg';                                          // What: Mikes-Pomme-BBQ Logo URL. Why: Mike's Pomme BBQ's page and card show its round logo of Mike at the grill. How: Vite resolves this drawing to its hashed address, which stays sharp at both sizes.
import mssFroUrl from '../assets/places/memaws-shake-shack-front.webp';                                     // What: Memaws-Shake-Shack Front URL. Why: Memaw's Shake Shack's hero shows its pink and teal dining room. How: Vite resolves this to the photo's hashed address.
import mssFrsUrl from '../assets/places/memaws-shake-shack-front-small.webp';                               // What: Memaws-Shake-Shack Front-Small URL. Why: A narrow screen gets a smaller copy of the shack's photo. How: Vite resolves this to the smaller copy's hashed address.
import mssLogUrl from '../assets/places/memaws-shake-shack-logo.svg';                                       // What: Memaws-Shake-Shack Logo URL. Why: Memaw's Shake Shack's page and card show its square tile logo. How: Vite resolves this drawing to its hashed address, which stays sharp at both sizes.
import nlsFroUrl from '../assets/places/nemo-lanes-and-sports-bar-cafe-front.webp';                         // What: Nemo-Lanes-Sports Front URL. Why: Nemo Lanes' hero shows its long building and its sign. How: Vite resolves this to the photo's hashed address.
import nlsFrsUrl from '../assets/places/nemo-lanes-and-sports-bar-cafe-front-small.webp';                   // What: Nemo-Lanes-Sports Front-Small URL. Why: A narrow screen gets a smaller copy of the photo. How: Vite resolves this to the smaller copy's hashed address.
import nlsLogUrl from '../assets/places/nemo-lanes-and-sports-bar-cafe-logo.svg';                           // What: Nemo-Lanes-Sports Logo URL. Why: Nemo Lanes' page and card show its wordmark. How: Vite resolves this drawing to its hashed address, which stays sharp at both sizes.
import pccFroUrl from '../assets/places/pretty-caffeinated-coffee-co-front.webp';                           // What: Pretty-Caffeinated-Coffee Front URL. Why: Pretty Caffeinated Coffee Co.'s hero shows its own photo of two pink mugs and its punch card. How: Vite resolves this to the photo's hashed address.
import pccFrsUrl from '../assets/places/pretty-caffeinated-coffee-co-front-small.webp';                     // What: Pretty-Caffeinated-Coffee Front-Small URL. Why: A narrow screen gets a smaller copy of the photo. How: Vite resolves this to the smaller copy's hashed address.
import pccLogUrl from '../assets/places/pretty-caffeinated-coffee-co-logo.svg';                             // What: Pretty-Caffeinated-Coffee Logo URL. Why: Pretty Caffeinated Coffee Co.'s page and card show its round logo, its name under a pink bow inside a pink ring. How: Vite resolves this drawing to its hashed address, which stays sharp at both sizes.
import pdpFroUrl from '../assets/places/paulie-ds-pizza-front.webp';                                        // What: Paulie-Ds-Pizza Front URL. Why: Paulie D's hero shows its red building and sign. How: Vite resolves this to the photo's hashed address.
import pdpFrsUrl from '../assets/places/paulie-ds-pizza-front-small.webp';                                  // What: Paulie-Ds-Pizza Front-Small URL. Why: A narrow screen gets a smaller copy of the photo. How: Vite resolves this to the smaller copy's hashed address.
import pdpLogUrl from '../assets/places/paulie-ds-pizza-logo.svg';                                          // What: Paulie-Ds-Pizza Logo URL. Why: Paulie D's page and card show its round logo. How: Vite resolves this drawing to its hashed address, which stays sharp at both sizes.
import pdrFroUrl from '../assets/places/pomme-de-ritas-front.webp';                                         // What: Pomme-de-Ritas Front URL. Why: Pomme de Ritas' hero shows its building with flags and motorcycles out front. How: Vite resolves this to the photo's hashed address.
import pdrFrsUrl from '../assets/places/pomme-de-ritas-front-small.webp';                                   // What: Pomme-de-Ritas Front-Small URL. Why: A narrow screen gets a smaller copy of the photo. How: Vite resolves this to the smaller copy's hashed address.
import pdrLogUrl from '../assets/places/pomme-de-ritas-logo.webp';                                          // What: Pomme-de-Ritas Logo URL. Why: Pomme de Ritas' page shows its round logo, built on a sunset photo. How: Vite resolves this to the logo's hashed address.
import pdrLomUrl from '../assets/places/pomme-de-ritas-logo-medium.webp';                                   // What: Pomme-de-Ritas Logo-Medium URL. Why: A phone at three times its pixels needs less than the full logo. How: Vite resolves this to the 415px copy's hashed address.
import pdrLopUrl from '../assets/places/pomme-de-ritas-logo-phone.webp';                                    // What: Pomme-de-Ritas Logo-Phone URL. Why: Most phones need far less than the full logo. How: Vite resolves this to the 277px copy's hashed address.
import pdrLosUrl from '../assets/places/pomme-de-ritas-logo-small.webp';                                    // What: Pomme-de-Ritas Logo-Small URL. Why: A card's badge only needs a small copy of the logo. How: Vite resolves this to the smaller copy's hashed address.
import pdrLotUrl from '../assets/places/pomme-de-ritas-logo-tiny.webp';                                     // What: Pomme-de-Ritas Logo-Tiny URL. Why: A card's badge at twice its pixels needs less than the small copy. How: Vite resolves this to the 119px copy's hashed address.
import pepFroUrl from '../assets/places/petes-paradise-front.webp';                                         // What: Petes-Paradise Front URL. Why: Pete's Paradise's hero shows its white building and sign. How: Vite resolves this to the photo's hashed address.
import pepFrsUrl from '../assets/places/petes-paradise-front-small.webp';                                   // What: Petes-Paradise Front-Small URL. Why: A narrow screen gets a smaller copy of the photo. How: Vite resolves this to the smaller copy's hashed address.
import pepLogUrl from '../assets/places/petes-paradise-logo.svg';                                           // What: Petes-Paradise Logo URL. Why: Pete's Paradise's page and card show its round logo. How: Vite resolves this drawing to its hashed address, which stays sharp at both sizes.
import plmFroUrl from '../assets/places/pollo-loco-mexican-restaurant-front.webp';                          // What: Pollo-Loco-Mexican Front URL. Why: Pollo Loco Mexican Restaurant's hero shows chips, salsa, and its menus on a table in its dining room. How: Vite resolves this to the photo's hashed address.
import plmFrsUrl from '../assets/places/pollo-loco-mexican-restaurant-front-small.webp';                    // What: Pollo-Loco-Mexican Front-Small URL. Why: A narrow screen gets a smaller copy of the photo. How: Vite resolves this to the smaller copy's hashed address.
import plmLogUrl from '../assets/places/pollo-loco-mexican-restaurant-logo.svg';                            // What: Pollo-Loco-Mexican Logo URL. Why: Pollo Loco Mexican Restaurant's page and card show its square logo, a rooster in a sombrero raising a beer. How: Vite resolves this drawing to its hashed address, which stays sharp at both sizes.
import pohFroUrl from '../assets/places/pomme-haven-front.webp';                                            // What: Pomme-Haven Front URL. Why: Pomme Haven's hero shows its long metal building beside its picnic tables. How: Vite resolves this to the photo's hashed address.
import pohFrsUrl from '../assets/places/pomme-haven-front-small.webp';                                      // What: Pomme-Haven Front-Small URL. Why: A narrow screen gets a smaller copy of the photo. How: Vite resolves this to the smaller copy's hashed address.
import pohLogUrl from '../assets/places/pomme-haven-logo.svg';                                              // What: Pomme-Haven Logo URL. Why: Pomme Haven's page and card show its square logo, its sign by the lake with a pizza slice and an ice cream cone. How: Vite resolves this drawing to its hashed address, which stays sharp at both sizes.
import rsdFroUrl from '../assets/places/rural-sips-and-dips-front.webp';                                    // What: Rural-Sips-Dips Front URL. Why: Rural Sips & Dips' hero shows its building and its porch. How: Vite resolves this to the hashed file.
import rsdFrsUrl from '../assets/places/rural-sips-and-dips-front-small.webp';                              // What: Rural-Sips-Dips Front-Small URL. Why: A narrow screen gets a smaller copy of the photo. How: Vite resolves this to the hashed file.
import rsdLogUrl from '../assets/places/rural-sips-and-dips-logo.svg';                                      // What: Rural-Sips-Dips Logo URL. Why: Rural Sips & Dips' page and card show its round milkshake logo. How: Vite resolves this to the hashed file.
import spmFroUrl from '../assets/places/pomme-de-terre-state-park-marina-store-and-grill-front.webp';       // What: State-Park-Marina Front URL. Why: The State Park Marina's hero shows its store and grill on the dock. How: Vite resolves this to the photo's hashed address.
import spmFrsUrl from '../assets/places/pomme-de-terre-state-park-marina-store-and-grill-front-small.webp'; // What: State-Park-Marina Front-Small URL. Why: A narrow screen gets a smaller copy of the photo. How: Vite resolves this to the smaller copy's hashed address.
import spmLogUrl from '../assets/places/pomme-de-terre-state-park-marina-store-and-grill-logo.svg';         // What: State-Park-Marina Logo URL. Why: The State Park Marina's page and card show the Missouri flag logo from its menu. How: Vite resolves this drawing to its hashed address, which stays sharp at both sizes.
import tbgFroUrl from '../assets/places/turn-1-bar-and-grill-front.webp';                                   // What: Turn-Bar-Grill Front URL. Why: Turn 1 Bar & Grill's hero shows its dining room, its tables under racing signs on tin walls. How: Vite resolves this to the photo's hashed address.
import tbgFrsUrl from '../assets/places/turn-1-bar-and-grill-front-small.webp';                             // What: Turn-Bar-Grill Front-Small URL. Why: A narrow screen gets a smaller copy of the photo. How: Vite resolves this to the smaller copy's hashed address.
import tbgLogUrl from '../assets/places/turn-1-bar-and-grill-logo.svg';                                     // What: Turn-Bar-Grill Logo URL. Why: Turn 1 Bar & Grill's page and card show its wide logo, its name under checkered flags. How: Vite resolves this drawing to its hashed address, which stays sharp at both sizes.
import tffFroUrl from '../assets/places/254-cafe-front.webp';                                               // What: Two-Five-Four Front URL. Why: 254 Cafe's hero shows a photo of the place. How: Vite resolves this to the photo's hashed address.
import tffFrsUrl from '../assets/places/254-cafe-front-small.webp';                                         // What: Two-Five-Four Front-Small URL. Why: A narrow screen gets a smaller copy of 254 Cafe's front photo. How: Vite resolves this to the smaller copy's hashed address.
import tffLogUrl from '../assets/places/254-cafe-logo.svg';                                                 // What: Two-Five-Four Logo URL. Why: 254 Cafe's page and card show its round logo. How: Vite resolves this drawing to its hashed address, which stays sharp at both sizes.
import thhFroUrl from '../assets/places/the-harbor-front.webp';                                             // What: The-Harbor Front URL. Why: The Harbor's hero shows its covered deck floating at the end of its dock at sunset. How: Vite resolves this to the photo's hashed address.
import thhFrsUrl from '../assets/places/the-harbor-front-small.webp';                                       // What: The-Harbor Front-Small URL. Why: A narrow screen gets a smaller copy of the photo. How: Vite resolves this to the smaller copy's hashed address.
import thhLogUrl from '../assets/places/the-harbor-logo.svg';                                               // What: The-Harbor Logo URL. Why: The Harbor's page and card show its wide logo, a lighthouse and an anchor around its name. How: Vite resolves this drawing to its hashed address, which stays sharp at both sizes.
import tpcFroUrl from '../assets/places/the-preston-cafe-front.webp';                                       // What: The-Preston-Cafe Front URL. Why: The Preston Cafe's hero shows its shingled building and signs. How: Vite resolves this to the photo's hashed address.
import tpcFrsUrl from '../assets/places/the-preston-cafe-front-small.webp';                                 // What: The-Preston-Cafe Front-Small URL. Why: A narrow screen gets a smaller copy of the photo. How: Vite resolves this to the smaller copy's hashed address.
import tpcLogUrl from '../assets/places/the-preston-cafe-logo.svg';                                         // What: The-Preston-Cafe Logo URL. Why: The Preston Cafe's page and card show the round badge made for the guide. How: Vite resolves this drawing to its hashed address, which stays sharp at both sizes.
import trsFroUrl from '../assets/places/the-rustic-spoon-front.webp';                                       // What: The-Rustic-Spoon Front URL. Why: The Rustic Spoon's hero shows its banner, its name on a wooden sign over a burger and biscuits. How: Vite resolves this to the photo's hashed address.
import trsFrsUrl from '../assets/places/the-rustic-spoon-front-small.webp';                                 // What: The-Rustic-Spoon Front-Small URL. Why: A narrow screen gets a smaller copy of the photo. How: Vite resolves this to the smaller copy's hashed address.
import trsLogUrl from '../assets/places/the-rustic-spoon-logo.svg';                                         // What: The-Rustic-Spoon Logo URL. Why: The Rustic Spoon's page and card show its round logo, its name in script inside a ring. How: Vite resolves this drawing to its hashed address, which stays sharp at both sizes.

// #endregion Imports



/**
 * place-images.ts = Place Images
 *
 * @summary
 * The photos and logos the guide holds for the places with pages of their
 * own, looked up by a place's slug, so a place's page and its card read the
 * same pictures. The files themselves are rendered into src/assets/places by
 * the photo script.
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

type PlaImaTyp = { // What: Place Images Type. Why: A place's page may show a photo in its hero and its logo, which its card shows smaller. How: This types the images' addresses and sizes and the hero photo's focus.


	frmUrlStr? : string,  // What: Front-Medium URL String. Why: A phone a little over 400px wide at about twice its pixels needs less than the 1,280px copy. How: This holds the address of a copy 800px wide, where the place has a small copy too.
	froHeiNum? : number,  // What: Front Height Number. Why: The page shouldn't shift while the hero photo loads. How: This holds the photo's height in pixels.
	froLigBoo? : boolean, // What: Front Light Boolean. Why: A pale photo, such as a white wall, shows through the hero's usual shade enough to wash out the words over it. How: This is true for a pale photo, which the hero gives a heavier shade on wide screens.
	froPosStr? : string,  // What: Front Position String. Why: What matters in a photo isn't always where the page's own crop holds it. How: This holds a CSS object position for the hero photo, used in place of the page's own.
	froUrlStr? : string,  // What: Front URL String. Why: The hero shows the photo. How: This holds its address.
	froWidNum? : number,  // What: Front Width Number. Why: The page shouldn't shift while the hero photo loads, and a browser choosing between copies needs each one's width. How: This holds the photo's width in pixels.
	frsUrlStr? : string,  // What: Front-Small URL String. Why: A narrow screen shouldn't download a large photo. How: This holds the address of a copy 1,280px wide, where the photo is large enough to need one.
	logHeiNum? : number,  // What: Logo Height Number. Why: The page shouldn't shift while the logo loads, and a logo wider than it's tall is set as a sign rather than a round badge. How: This holds the logo's height in pixels.
	logSetStr? : string,  // What: Logo Set String. Why: A logo that's a photo weighs far more at its full size than a phone needs, while a drawing is one file at every size. How: This lists the page logo's copies by width, in an image's srcset form, for a logo that has them.
	logTilBoo? : boolean, // What: Logo Tile Boolean. Why: A square logo filled to its corners, such as a tile, would lose its corners in a round badge. How: This is true for such a logo, which is set as a square with rounded corners.
	logUrlStr? : string,  // What: Logo URL String. Why: A place's page shows its logo where it has one. How: This holds the logo's address.
	logWidNum? : number,  // What: Logo Width Number. Why: The logo's shape decides how the page sets it. How: This holds the logo's width in pixels.
	losSetStr? : string,  // What: Logo-Small Set String. Why: A card's badge needs an even smaller copy of a logo that's a photo. How: This lists the card logo's copies by width, in the same form.
	losUrlStr? : string   // What: Logo-Small URL String. Why: A place's card shows its logo far smaller than its page does. How: This holds the smaller copy's address.


};

// #endregion Types



// #region Constants

const FRM_URL_OBJ = import.meta.glob< string >( '../assets/places/*-front-medium.webp', { eager : true, import : 'default' } ); // What: Front-Medium URL Object. Why: Every place with a small hero copy has a medium one, rendered beside it by the photo script and named for its slug. How: This has Vite resolve each medium copy's built address, keyed by its path.

const PLA_IMA_OBJ : Record< string, PlaImaTyp > = { // What: Place Images Object. Why: A place's page and card show its photo and logo where the guide has them. How: This maps a place's slug to its images.


	'254-cafe' : { // What: 254 Cafe Images. Why: 254 Cafe has a photo of the place and a logo. How: This holds the photo in two sizes and the logo in two.


		froHeiNum : 1024,
		froUrlStr : tffFroUrl,
		froWidNum : 2048,
		frsUrlStr : tffFrsUrl,
		logHeiNum : 2048,
		logUrlStr : tffLogUrl,
		logWidNum : 2048,
		losUrlStr : tffLogUrl


	},

	'caseys-at-hermitage' : { // What: Caseys-At-Hermitage Images. Why: Casey's at Hermitage has a photo of its store and the chain's logo, a little wider than it's tall. How: This holds the photo in two sizes, marked pale for the heavier shade its cloudy sky needs and held to its middle, where the Casey's sign shows past the words, and the logo as a drawing on white at its own shape, used at both sizes.


		froHeiNum : 1024,
		froLigBoo : true,
		froPosStr : 'center',
		froUrlStr : cahFroUrl,
		froWidNum : 2048,
		frsUrlStr : cahFrsUrl,
		logHeiNum : 1170,
		logUrlStr : casLogUrl,
		logWidNum : 1460,
		losUrlStr : casLogUrl


	},

	'caseys-at-wheatland' : { // What: Caseys-At-Wheatland Images. Why: Casey's at Wheatland has a photo of its store and the chain's logo, a little wider than it's tall. How: This holds the photo in two sizes, marked pale for the heavier shade its bright sky needs and held to its middle, where the Casey's sign shows past the words, and the logo as a drawing on white at its own shape, used at both sizes.


		froHeiNum : 1024,
		froLigBoo : true,
		froPosStr : 'center',
		froUrlStr : cawFroUrl,
		froWidNum : 2048,
		frsUrlStr : cawFrsUrl,
		logHeiNum : 1170,
		logUrlStr : casLogUrl,
		logWidNum : 1460,
		losUrlStr : casLogUrl


	},

	'cashew-express' : { // What: Cashew Express Images. Why: Cashew Express has a photo of its trailer and a badge made for the guide in place of a logo. How: This holds the photo in two sizes and the badge as one drawing at every size.


		froHeiNum : 1024,
		froUrlStr : caeFroUrl,
		froWidNum : 2048,
		frsUrlStr : caeFrsUrl,
		logHeiNum : 1974,
		logUrlStr : caeLogUrl,
		logWidNum : 1974,
		losUrlStr : caeLogUrl


	},

	'crappie-hole-bar-and-grill' : { // What: Crappie-Hole Images. Why: Crappie Hole Bar & Grill has a photo of its building and a square logo made for the guide from its menu. How: This holds the photo in two sizes, marked pale for the heavier shade its bright sky needs and held left of its middle so the sign sits clear of the words, and the logo as a drawing set as a square tile, used at both sizes.


		froHeiNum : 1024,
		froLigBoo : true,
		froPosStr : '40% center',
		froUrlStr : chbFroUrl,
		froWidNum : 2048,
		frsUrlStr : chbFrsUrl,
		logHeiNum : 1976,
		logTilBoo : true,
		logUrlStr : chbLogUrl,
		logWidNum : 1976,
		losUrlStr : chbLogUrl


	},

	'godfathers-pizza-express' : { // What: Godfathers-Pizza-Express Images. Why: Godfather's Pizza Express has a photo of the store it's inside and a logo wider than it's tall. How: This holds the photo in two sizes, marked pale for the heavier shade its lit sign and bright sky need and held left of its middle, which moves the Eagle Stop sign out past the words, and the logo as a drawing on white at its own wide shape, used at both sizes.


		froHeiNum : 1024,
		froLigBoo : true,
		froPosStr : '15% center',
		froUrlStr : gpeFroUrl,
		froWidNum : 2048,
		frsUrlStr : gpeFrsUrl,
		logHeiNum : 1152,
		logUrlStr : gpeLogUrl,
		logWidNum : 3500,
		losUrlStr : gpeLogUrl


	},

	'hermitage-coffee-shop' : { // What: Hermitage Coffee Shop Images. Why: Hermitage Coffee Shop has a photo of its front and a badge made for the guide in place of a logo. How: This holds the photo in two sizes, marked pale for the heavier shade its light brick needs and held right of its middle, where its sign hangs, and the badge as one drawing at every size.


		froHeiNum : 1024,
		froLigBoo : true,
		froPosStr : '65% center',
		froUrlStr : hcsFroUrl,
		froWidNum : 2048,
		frsUrlStr : hcsFrsUrl,
		logHeiNum : 874,
		logUrlStr : hcsLogUrl,
		logWidNum : 874,
		losUrlStr : hcsLogUrl


	},

	'hickamo-country-store-cafe' : { // What: Hickamo Images. Why: Hickamo Country Store Cafe has a photo of its front and a sign-shaped logo. How: This holds the photo in two sizes, marked pale for the heavier shade its sky and lot need, and the logo in two sizes at its own wide shape.


		froHeiNum : 1024,
		froLigBoo : true,
		froUrlStr : hicFroUrl,
		froWidNum : 2048,
		frsUrlStr : hicFrsUrl,
		logHeiNum : 1472,
		logUrlStr : hicLogUrl,
		logWidNum : 2878,
		losUrlStr : hicLogUrl


	},

	'hickory-pit-bbq' : { // What: Hickory-Pit Images. Why: Hickory Pit BBQ has a photo of its trailer and a logo wider than it's tall. How: This holds the photo in two sizes, marked pale for the heavier shade its sky and gravel need, and the logo as a drawing on white at its own wide shape, used at both sizes.


		froHeiNum : 1024,
		froLigBoo : true,
		froPosStr : '65% center',
		froUrlStr : hipFroUrl,
		froWidNum : 2048,
		frsUrlStr : hipFrsUrl,
		logHeiNum : 1606,
		logUrlStr : hipLogUrl,
		logWidNum : 1948,
		losUrlStr : hipLogUrl


	},

	'hickory-ridge-hwy-83-resort-and-marina' : { // What: Hickory-Ridge Images. Why: Hickory Ridge Hwy 83 Resort and Marina has a photo of its dock building and a round logo. How: This holds the photo in two sizes, marked pale for the heavier shade its metal roof needs, and the logo as a drawing, used at both sizes.


		froHeiNum : 1024,
		froLigBoo : true,
		froUrlStr : hirFroUrl,
		froWidNum : 2048,
		frsUrlStr : hirFrsUrl,
		logHeiNum : 1946,
		logUrlStr : hirLogUrl,
		logWidNum : 1946,
		losUrlStr : hirLogUrl


	},

	'home-town-diner' : { // What: Home-Town-Diner Images. Why: Home Town Diner has a photo of its front and a round badge made for the guide. How: This holds the photo in two sizes, marked pale for the heavier shade its sky and lot need and held a little right of its middle, where its sign sits, and the badge as a drawing, used at both sizes.


		froHeiNum : 1024,
		froLigBoo : true,
		froPosStr : '60% center',
		froUrlStr : htdFroUrl,
		froWidNum : 2048,
		frsUrlStr : htdFrsUrl,
		logHeiNum : 1750,
		logUrlStr : htdLogUrl,
		logWidNum : 1750,
		losUrlStr : htdLogUrl


	},

	'hot-jos-and-cold-mos' : { // What: Hot-Jos-Cold Images. Why: Hot Jo's & Cold Mo's has a photo of its stone building and a round logo. How: This holds the photo in two sizes, marked pale for the heavier shade its sky and white sign need and held a little left of its middle, where its sign stands, and the logo as a drawing, used at both sizes.


		froHeiNum : 1024,
		froLigBoo : true,
		froPosStr : '45% center',
		froUrlStr : hjcFroUrl,
		froWidNum : 2048,
		frsUrlStr : hjcFrsUrl,
		logHeiNum : 1880,
		logUrlStr : hjcLogUrl,
		logWidNum : 1880,
		losUrlStr : hjcLogUrl


	},

	'hunt-brothers-pizza-at-alps' : { // What: Hunt-Brothers-Pizza-At-Alps Images. Why: Hunt Brothers Pizza at ALPS Foods has a photo of the store it's inside and a logo wider than it's tall. How: This holds the photo in two sizes, marked pale for the heavier shade its dusk sky needs and held toward its right end, which moves the Hunt Brothers sign out past the words, and the logo as a drawing on white at its own wide shape, used at both sizes.


		froHeiNum : 1024,
		froLigBoo : true,
		froPosStr : '85% center',
		froUrlStr : hbaFroUrl,
		froWidNum : 2048,
		frsUrlStr : hbaFrsUrl,
		logHeiNum : 905,
		logUrlStr : hbpLogUrl,
		logWidNum : 1872,
		losUrlStr : hbpLogUrl


	},

	'hunt-brothers-pizza-at-bullseye' : { // What: Hunt-Brothers-Pizza-At-Bullseye Images. Why: Hunt Brothers Pizza at Bullseye has a photo of the gas station it's inside and the chain's wide logo. How: This holds the photo in two sizes, marked pale for the heavier shade its bright sky needs and held right of its middle, where the canopy's end and the store's door show past the words, and the logo as a drawing on white at its own wide shape, used at both sizes.


		froHeiNum : 1024,
		froLigBoo : true,
		froPosStr : '70% center',
		froUrlStr : hbbFroUrl,
		froWidNum : 2048,
		frsUrlStr : hbbFrsUrl,
		logHeiNum : 905,
		logUrlStr : hbpLogUrl,
		logWidNum : 1872,
		losUrlStr : hbpLogUrl


	},

	'latte-da-coffee-co' : { // What: Latte-Da-Coffee Images. Why: Latte-Da Coffee Co. has a photo of its trailer and a round logo. How: This holds the photo in two sizes, marked pale for the heavier shade its sky and white sign need and held a little right of its middle, where its sign sits, and the logo as a drawing, used at both sizes.


		froHeiNum : 1024,
		froLigBoo : true,
		froPosStr : '60% center',
		froUrlStr : ldcFroUrl,
		froWidNum : 2048,
		frsUrlStr : ldcFrsUrl,
		logHeiNum : 1865,
		logUrlStr : ldcLogUrl,
		logWidNum : 1865,
		losUrlStr : ldcLogUrl


	},

	'marva-lous-day-donuts' : { // What: Marva-Day-Donuts Images. Why: Marva-Lous Day Donuts has a photo of its front and its sunflower logo. How: This holds the photo in two sizes, marked pale for the heavier shade its light siding needs and held a little right of its middle, where its window sits, and the logo as a drawing, used at both sizes.


		froHeiNum : 1024,
		froLigBoo : true,
		froPosStr : '60% center',
		froUrlStr : mddFroUrl,
		froWidNum : 2048,
		frsUrlStr : mddFrsUrl,
		logHeiNum : 1024,
		logUrlStr : mddLogUrl,
		logWidNum : 1024,
		losUrlStr : mddLogUrl


	},

	'memaws-shake-shack' : { // What: Memaws-Shake-Shack Images. Why: Memaw's Shake Shack has a photo of its gabled front and a square tile logo, filled to its corners. How: This holds the photo in two sizes, marked pale for the heavier shade its white gable needs, and the logo as a drawing, used at both sizes and set as a tile.


		froHeiNum : 1024,
		froLigBoo : true,
		froUrlStr : mssFroUrl,
		froWidNum : 2048,
		frsUrlStr : mssFrsUrl,
		logHeiNum : 2048,
		logTilBoo : true,
		logUrlStr : mssLogUrl,
		logWidNum : 2048,
		losUrlStr : mssLogUrl


	},

	'mikes-pomme-bbq' : { // What: Mikes-Pomme-BBQ Images. Why: Mike's Pomme BBQ has a photo of its trailer and a round logo of Mike at the grill. How: This holds the photo in two sizes, cut around the trailer, and the logo as a drawing, used at both sizes.


		froHeiNum : 717,
		froUrlStr : mpbFroUrl,
		froWidNum : 1792,
		frsUrlStr : mpbFrsUrl,
		logHeiNum : 2048,
		logUrlStr : mpbLogUrl,
		logWidNum : 2048,
		losUrlStr : mpbLogUrl


	},

	'mr-eds-drive-in' : { // What: Mr-Eds-Drive Images. Why: Mr. Ed's Drive In has a photo of its front and a round badge made for the guide from its sign. How: This holds the photo in two sizes, marked pale for the heavier shade its gray sky and white walls need and held to its middle, where its window sits, and the badge as a drawing on white, used at both sizes.


		froHeiNum : 1024,
		froLigBoo : true,
		froPosStr : 'center',
		froUrlStr : medFroUrl,
		froWidNum : 2048,
		frsUrlStr : medFrsUrl,
		logHeiNum : 2048,
		logUrlStr : medLogUrl,
		logWidNum : 2048,
		losUrlStr : medLogUrl


	},

	'nemo-lanes-and-sports-bar-cafe' : { // What: Nemo-Lanes-Sports Images. Why: Nemo Lanes has a photo of its long building and a black wordmark. How: This holds the photo in two sizes, marked pale for the heavier shade its bright sky needs and kept to its right edge so its sign stays whole, and the wordmark as a drawing on white with room around it, used at both sizes.


		froHeiNum : 1024,
		froLigBoo : true,
		froPosStr : 'right center',
		froUrlStr : nlsFroUrl,
		froWidNum : 2048,
		frsUrlStr : nlsFrsUrl,
		logHeiNum : 2448,
		logUrlStr : nlsLogUrl,
		logWidNum : 2448,
		losUrlStr : nlsLogUrl


	},

	'paulie-ds-pizza' : { // What: Paulie-Ds-Pizza Images. Why: Paulie D's Pizza has a photo of its red building and a round logo. How: This holds the photo in two sizes, held to its middle, where the sign sits, and the logo as a drawing, used at both sizes.


		froHeiNum : 1024,
		froPosStr : 'center',
		froUrlStr : pdpFroUrl,
		froWidNum : 2048,
		frsUrlStr : pdpFrsUrl,
		logHeiNum : 2048,
		logUrlStr : pdpLogUrl,
		logWidNum : 2048,
		losUrlStr : pdpLogUrl


	},

	'petes-paradise' : { // What: Petes-Paradise Images. Why: Pete's Paradise has a photo of its white building and a round logo. How: This holds the photo in two sizes, marked pale for the heavier shade its white wall needs, and the logo as a drawing, used at both sizes.


		froHeiNum : 1024,
		froLigBoo : true,
		froUrlStr : pepFroUrl,
		froWidNum : 2048,
		frsUrlStr : pepFrsUrl,
		logHeiNum : 1894,
		logUrlStr : pepLogUrl,
		logWidNum : 1894,
		losUrlStr : pepLogUrl


	},

	'pollo-loco-mexican-restaurant' : { // What: Pollo-Loco-Mexican Images. Why: Pollo Loco Mexican Restaurant has a photo of its low gray building and a logo filled to its corners. How: This holds the photo in two sizes, marked pale for the heavier shade its bright sky needs and held right of its middle, where the canopy's end and the store's door show past the words, and the logo as a drawing cropped square, used at both sizes and set as a tile.


		froHeiNum : 1024,
		froLigBoo : true,
		froUrlStr : plmFroUrl,
		froWidNum : 2048,
		frsUrlStr : plmFrsUrl,
		logHeiNum : 1600,
		logTilBoo : true,
		logUrlStr : plmLogUrl,
		logWidNum : 1600,
		losUrlStr : plmLogUrl


	},

	'pomme-de-ritas' : { // What: Pomme-de-Ritas Images. Why: Pomme de Ritas has a photo of its building and a round logo built on a photo. How: This holds the photo in two sizes, marked pale for the heavier shade its pale walls need and held just right of its middle, where the sign sits, and the logo as cropped photos, three sizes for its page and two for its card, since a photo can't be drawn as an SVG.


		froHeiNum : 1024,
		froLigBoo : true,
		froPosStr : '60% center',
		froUrlStr : pdrFroUrl,
		froWidNum : 2048,
		frsUrlStr : pdrFrsUrl,
		logHeiNum : 727,
		logSetStr : `${ pdrLopUrl } 277w, ${ pdrLomUrl } 415w, ${ pdrLogUrl } 727w`,
		logUrlStr : pdrLogUrl,
		logWidNum : 727,
		losSetStr : `${ pdrLotUrl } 119w, ${ pdrLosUrl } 178w`,
		losUrlStr : pdrLosUrl


	},

	'pomme-de-terre-state-park-marina-store-and-grill' : { // What: State-Park-Marina Images. Why: Pomme de Terre State Park Marina Store & Grill has a photo of its store on the dock and a Missouri flag logo taken from its menu. How: This holds the photo in two sizes, marked pale for the heavier shade its sunlit walls need and held right of its middle, where the store sits, and the logo as a drawing on white at its own wide shape, used at both sizes.


		froHeiNum : 1024,
		froLigBoo : true,
		froPosStr : '70% center',
		froUrlStr : spmFroUrl,
		froWidNum : 2048,
		frsUrlStr : spmFrsUrl,
		logHeiNum : 1457,
		logUrlStr : spmLogUrl,
		logWidNum : 1952,
		losUrlStr : spmLogUrl


	},

	'pomme-haven' : { // What: Pomme-Haven Images. Why: Pomme Haven has the user's photo of its building and a square logo filled to its corners. How: This holds the photo in two sizes, marked pale for the heavier shade its sky and bare lot need and held right of its middle, where the building sits, and the logo as a drawing, used at both sizes and set as a tile.


		froHeiNum : 1024,
		froLigBoo : true,
		froPosStr : '65% center',
		froUrlStr : pohFroUrl,
		froWidNum : 2048,
		frsUrlStr : pohFrsUrl,
		logHeiNum : 1024,
		logTilBoo : true,
		logUrlStr : pohLogUrl,
		logWidNum : 1024,
		losUrlStr : pohLogUrl


	},

	'pretty-caffeinated-coffee-co' : { // What: Pretty-Caffeinated-Coffee Images. Why: Pretty Caffeinated Coffee Co. has its own photo of its mugs and a round logo. How: This holds the photo in two sizes, marked pale for the heavier shade its pink wallpaper needs and held right of its middle, where the mugs and punch card sit, and the logo as a drawing on a white disc inside its ring, used at both sizes.


		froHeiNum : 1024,
		froLigBoo : true,
		froPosStr : '65% center',
		froUrlStr : pccFroUrl,
		froWidNum : 2048,
		frsUrlStr : pccFrsUrl,
		logHeiNum : 2048,
		logUrlStr : pccLogUrl,
		logWidNum : 2048,
		losUrlStr : pccLogUrl


	},

	'rural-sips-and-dips' : { // What: Rural-Sips-Dips Images. Why: Rural Sips & Dips has a photo of its building and a round logo. How: This holds the photo in two sizes, marked pale for the heavier shade its sky and gravel need and held to its middle, where the building sits, and the logo as a drawing, used at both sizes.


		froHeiNum : 1024,
		froLigBoo : true,
		froPosStr : 'center',
		froUrlStr : rsdFroUrl,
		froWidNum : 2048,
		frsUrlStr : rsdFrsUrl,
		logHeiNum : 1384,
		logUrlStr : rsdLogUrl,
		logWidNum : 1384,
		losUrlStr : rsdLogUrl


	},

	'the-harbor' : { // What: The-Harbor Images. Why: The Harbor has a photo of its sign over the ramp to its floating deck and a wide logo of its own. How: This holds the photo in two sizes, marked pale for the heavier shade its bright sky needs and held just right of its middle, where the sign hangs, and the logo as a drawing at its own wide shape, used at both sizes.


		froHeiNum : 1024,
		froLigBoo : true,
		froPosStr : '60% center',
		froUrlStr : thhFroUrl,
		froWidNum : 2048,
		frsUrlStr : thhFrsUrl,
		logHeiNum : 1244,
		logUrlStr : thhLogUrl,
		logWidNum : 2616,
		losUrlStr : thhLogUrl


	},

	'the-preston-cafe' : { // What: The-Preston-Cafe Images. Why: The Preston Cafe has a photo of its building and a round badge made for the guide, since it has no logo. How: This holds the photo in two sizes, marked pale for the heavier shade its sky and lot need and held to its middle, where the building sits, and the badge as a drawing, used at both sizes.


		froHeiNum : 1024,
		froLigBoo : true,
		froPosStr : 'center',
		froUrlStr : tpcFroUrl,
		froWidNum : 2048,
		frsUrlStr : tpcFrsUrl,
		logHeiNum : 1080,
		logUrlStr : tpcLogUrl,
		logWidNum : 1080,
		losUrlStr : tpcLogUrl


	},

	'the-rustic-spoon' : { // What: The-Rustic-Spoon Images. Why: The Rustic Spoon has a banner of its own and a round logo. How: This holds the banner in two sizes and the logo as a drawing on a cream ground, used at both sizes.


		froHeiNum : 1101,
		froUrlStr : trsFroUrl,
		froWidNum : 2752,
		frsUrlStr : trsFrsUrl,
		logHeiNum : 1880,
		logUrlStr : trsLogUrl,
		logWidNum : 1880,
		losUrlStr : trsLogUrl


	},

	'turn-1-bar-and-grill' : { // What: Turn-Bar-Grill Images. Why: Turn 1 Bar & Grill has a photo of its blue and white striped building and a wide logo. How: This holds the photo in two sizes, marked pale for the heavier shade its white stripes need and held to its middle, where the door sits, and the logo as a drawing at its own wide shape, used at both sizes.


		froHeiNum : 1024,
		froLigBoo : true,
		froPosStr : 'center',
		froUrlStr : tbgFroUrl,
		froWidNum : 2048,
		frsUrlStr : tbgFrsUrl,
		logHeiNum : 840,
		logUrlStr : tbgLogUrl,
		logWidNum : 1362,
		losUrlStr : tbgLogUrl


	}


};

// #endregion Constants



// #region Helpers

// #region imaLooFun

/**
 * imaLooFun = Images Lookup Function
 *
 * @summary
 * Finds the images the guide holds for a place, with the address of its
 * hero photo's medium copy added from the copies the photo script renders.
 * The check is by the table's own keys, so a slug that happens to match a
 * built-in property name finds nothing.
 *
 * @author z4nta0 <https://github.com/z4nta0>
 *
 * @param sluKeyStr - Slug Key String: The place's slug, as its listing record
 *                    and its page's address carry it.
 *
 * @returns The place's images, or undefined when the guide holds none.
 *
 * @example
 * ```ts
 * imaLooFun('254-cafe') // => { froUrlStr : '/assets/front.webp', ... }
 * ```
 *
*/

const imaLooFun = ( sluKeyStr : string ) : PlaImaTyp | undefined => Object.hasOwn( PLA_IMA_OBJ, sluKeyStr ) ? { ...PLA_IMA_OBJ[ sluKeyStr ], frmUrlStr : FRM_URL_OBJ[ `../assets/places/${ sluKeyStr }-front-medium.webp` ] } : undefined; // What: Images Lookup Function. Why: Only some places have a photo and a logo, and each small hero copy has a medium one beside it. How: This reads the place's row by the table's own keys and adds its medium copy's address, if it has one, or returns undefined.

// #endregion imaLooFun

// #endregion Helpers



// #region Exports

export { imaLooFun }; // What: Named Export. Why: A place's page and its card both show its pictures. How: This exports the lookup.

// #endregion Exports


