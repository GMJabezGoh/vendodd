# VENDODD: Brand Bible

> The single source of truth for the Vendodd website. Update this file whenever a brand decision changes.
> Status: **Roster v4, pantry cans only** (2026-12-02). Website architecture confirmed (single page, section 7). Stage 2 art direction added. Stage 1 brand is revision 3. Includes Jabez's revised summary and the agreed review fixes.

---

## 1. Company & founder

**Brand name:** VENDODD. Written in caps in the logo and as "Vendodd" in running text.
**Tagline:** *CAN you collect them all?*

**Business model:** Vendodd **operates** the vending machines. It does **not** make any of the canned goods. Every can is bought in from somewhere else: knock-off factories, supermarket brands, overseas regional brands, discontinued stock, or mysterious third-party suppliers. Vendodd sells **pantry food only**, the kind of tin you'd find on a supermarket shelf or at the back of a cupboard. It sells no drinks. Ask where they come from and the official answer is "Crates, mostly."

**Terminology:** Customers are called customers, collectors, or simply "you". Never "participants".

**Founder:** **Mr. Vancheen Odswell.** Vancheen is his first name and Odswell his surname.
- **Signature quirk:** In every photograph, portrait and promotional brochure, Mr. Odswell wears the exact same painted-on 1950s salesman grin and is **raising a can to the camera in a toast**. It's always the same pose and the same unlabelled can, whether he's beside a gleaming new machine or a rusting dockside crate. Nobody has seen what's in his can. Vendodd doesn't sell drinks, so it's almost certainly food. He toasts with it anyway.

**Founding story:** In 1958, Vancheen Odswell bought a sealed warehouse at auction in a port town nobody can agree on the name of. He didn't look inside before he bought it, but he did afterwards. It was full of crates, and the crates were full of cans: knock-offs, name brands, flavours discontinued decades earlier, and a few things no factory admits to making. His staff opened every crate and inspected every can, and he gave each one its final grade in the five rarities. Then he put them in a vending machine and sold them blind, and the queue went round the block. Vendodd has been buying crates ever since. The Inspection Department opens and checks them, and Mr. Odswell, as the boss, still has the final say on every grade. Where they come from now is a trade secret.

**Vendodd's own years are redacted on the site** (decided 2026-12-02): the founding year, the Our Story timeline, Mr. Odswell's photo dates and the footer's "EST." and copyright. 1958 stays the in-world founding year for reference, but visitors only ever see a black bar (████), so the world can sit anywhere in the 1900s. Years inside can stories can stay. Never show a year after 1999.

**Brand voice:** Deadpan, polite-villain corporate copy dressed up as cheerful mid-century advertising. Everything is wonderful, nothing is explained, and the small print is slightly alarming. It writes "the Machine" with a capital M.

---

## 2. Visual world & aesthetic direction

**Style reference:** 1950s–60s atomic-age corporate optimism (instructional-pamphlet charm), paired with 1930s rubber-hose cartoon showmanship and deadpan corporate copy.

**Colour palette** (final, Stage 2; it merges the Showroom and Magazine mockups):
| Role | Name | Hex |
|---|---|---|
| Page background | Diner Cream | `#F2E8D0` |
| Main accent: headline, buttons, coin door, Machine base | Cherry Red | `#D7392E` |
| Machine cabinet, step circles | Avocado Teal | `#3C8C7E` |
| Starbursts, coin, highlights | Butter Yellow | `#F2C14E` |
| Wordmark, text, outlines | Navy Ink | `#23304A` |
| Chrome trim, cans | Chrome Silver | `#C9CED2` |

Use thick Navy Ink outlines, halftone dot shading, slightly faded print colours, and hard flat offset shadows. No modern SaaS gradients, no glassmorphism, no generic UI cards.

**The Vendodd Machine (static illustration, front-on):** A bulkier take on real 1950s soda machines. It sells tins of food, not drinks, but keeps the soda-machine shape. It borrows only the era's silhouette and parts, with no real logos or lettering.
- **Silhouette:** extra-wide and heavy, about 1 : 1.8 (width to height). It has rounded shoulders and slightly bowed sides, and stands on a chrome kick plate with short chrome feet.
- **Crown cap:** a rounded cream enamel dome carrying the bouncy navy VENDODD wordmark.
- **Cabinet:** Avocado Teal enamel, framed in chrome. The wide solid door has **no window**, so the stock stays a blind mystery.
- **Door graphic:** Can-Odd is painted on the left, pointing at a cream **Rarity Guide** card. In the art the card has five rows of coloured dots and blank lines. The text and odds are added in code, so each row can light up: "Odds per pull, as required by nobody."
- **Coin door:** a raised Cherry Red panel on the right with a chrome "10¢" price window, a coin slot and a **chunky angled chrome pull lever**. The pull is two steps: tap the coin slot, then pull the lever.
- **Base:** Cherry Red with two chrome bands, a wide dark delivery chute, and the stencilled words "SERVED BLIND". There's also a painted script "10¢" on the side.
- **Mr. Odswell** is a separate image, standing beside the Machine and raising his can.

## 3. Mascot: Can-Odd

- **Visual style:** a 1930s rubber-hose cartoon character with pie-cut eyes, gloved hands and expressive limbs.
- **Design concept:** a cheerful tin can whose front label claims it contains an entire vending machine inside. It has a small chrome vending panel on its belly, with coloured buttons, a coin slot and a little delivery chute. Its label colours are Avocado Teal, cream and Cherry Red, and it has butter-yellow noodle limbs.
- **Scroll prompt:** Can-Odd peeks up from the bottom edge of the first screen, gloves gripping the edge, beside a thin navy down arrow.
- **Site roles:** it's painted on the Machine's front panel explaining the rarities, appears as a mini guide prompting visitors to scroll down, and is used as the pins on the Find a Machine map and in the footer.

---

## 4. Rarity tiers

| Tier | Count | Drop rate | Per can | What it is | Effect (done in code, over the image) |
|---|---|---|---|---|---|
| Common | 8 | 55% | 6.88% | Misspelled knock-off staples and worst-selling supermarket shelf-warmers | Pewter grey, no effect, label slightly crooked |
| Uncommon | 6 | 28% | 4.67% | Best-selling household and regional classics (parodies of real brands), and surprisingly good "deluxe" knock-offs | Sputnik-blue rim light and a clean shine sweep |
| Rare | 4 | 13% | 3.25% | Discontinued oddities, seasonal catches, limited collabs and luxury tinned delicacies | Magenta glow with a shimmer, plus a "LIMITED" / "DISCONTINUED" ink stamp slamming on |
| Legendary | 2 | 3.5% | 1.75% | Luxury relics from defunct brands and one-time-only runs from major brands | Foil-yellow glow and light rays, rainbow holo foil, screen shake and confetti; a provenance card types out the story |
| Secret Rare | 1 | 0.5% | 0.5% | A museum-grade historical artifact with a personal story | A broken lunar transmission: static, scan lines and a crackly countdown, colours invert, Machine lights flicker; hidden on the Dex until pulled |

**Telling Rare from Legendary:** a Rare could still be bought somewhere, if you were rich or lucky. A Legendary can't be bought new at any price.

Parody brands point at the real brand without using its name, logo or label design.

**No pity rule** (decided 2026-12-02). The odds are the odds. Visitors who don't want to keep pulling can use the Dex's "Reveal all" button instead.

---

## 5. The manifest (21 cans)

Each can has two kinds of text. **On the can** is only what a real label carries: brand, product name, descriptor, claims, net weight, and sometimes an ingredients line or instructions. **Dex text** is the short back-of-can description shown on the Dex and the reveal ticket, written like real canned-food copy with the joke kept inside it. Only the Legendaries and the Secret Rare get a longer story. All cans are roughly the same size, a standard 300–425 g tin, though the shape can vary a little. Art notes are for the image prompts and never appear as site text.

### Common (8)
Four misspelled knock-offs, each with a different joke, and four shelf-warmers from one sincere brand, Earnest Pantry Co.

1. **Tunna Chunks in Olive Oil**, from Happy Lucky Food Co.
*On the can:* HAPPY LUCKY · TUNNA CHUNKS in Olive Oil · Up to 60% Tuna! · Net Wt 185 g (Drained 130 g)
*Dex text:* "Tender chunks of tuna packed in olive oil. Up to 60% tuna, every time!"

2. **Lunchin' Meat**, from Golden Pleasure Industrial.
*On the can:* GOLDEN PLEASURE · LUNCHIN' MEAT · Meats for Your Lunch! · Fully Cooked · Ingredients: Meats, Water, Salt · Net Wt 340 g
*Dex text:* "A hearty blend of meats, cooked and pressed for your lunch. Slice, fry and enjoy!"

3. **Clamms in Brine**, from Clearfresh Trading.
*On the can:* CLEARFRESH · WHOLE BABY CLAMMS in Brine · Now with Authentic Ocean Floor Grit · Net Wt 280 g
*Dex text:* "Whole baby clamms in brine, with the true taste of the ocean floor. Rinse well before use."

4. **Refried Beens**, from Hymes 58 Varieties.
*On the can:* HYMES · 58 VARIETIES · REFRIED BEENS · Traditional Style · Ingredients: Cooked Beans, Vegetable Oil, Salt · Net Wt 450 g
*Dex text:* "Slow-fried, then fried again, until perfectly smooth. Most of our beens have been beans."

5. **Banana Pieces in Light Syrup**, from Earnest Pantry Co.
*On the can:* EARNEST · Trying Since 1931 · BANANA PIECES in Light Syrup · Net Wt 425 g
*Dex text:* "Ripe banana pieces in light syrup. Colour may darken naturally. This is normal."

6. **Whole Peeled Potatoes**, from Earnest Pantry Co.
*On the can:* EARNEST · Trying Since 1931 · WHOLE PEELED POTATOES in Water · No Peeling Required! · Net Wt 400 g
*Dex text:* "Small whole potatoes, already peeled. Drain, heat and serve, exactly as you would a potato."

7. **Cream of Peanut Soup**, from Earnest Pantry Co.
*On the can:* EARNEST · Trying Since 1931 · CONDENSED CREAM OF PEANUT SOUP · Net Wt 305 g
*Dex text:* "A regional favourite, somewhere. Add one can of water, heat and stir."

8. **PB&J Flavour Bread**, from Earnest Pantry Co.
*On the can:* EARNEST · Trying Since 1931 · PB&J FLAVOUR BREAD · Baked in the Can · Contains No Peanut Butter or Jelly · Net Wt 450 g
*Dex text:* "Moist bread with the flavour of peanut butter and jelly. Open both ends, push out and slice."

### Uncommon (6)
Four household or regional classics (parodies of real brands), then two deluxe knock-offs.

9. **Campfield's Condensed Cream of Mushroom.**
*On the can:* Campfield's · CONDENSED · CREAM OF MUSHROOM SOUP · Net Wt 10.5 oz (298 g)
*Dex text:* "Rich and creamy, with tender mushrooms. Delicious as a soup, or in your favourite casserole."

10. **Itik Brand Curry Chicken.** Blue can with a duck logo (*itik* is Malay for duck).
*On the can:* ITIK BRAND · CURRY CHICKEN with Potatoes · Halal · Net Wt 160 g
*Dex text:* "Tender chicken and potatoes in a rich, spicy curry. Heat and serve with rice or bread."

11. **Libbin's Vienna Sausages.**
*On the can:* Libbin's · VIENNA SAUSAGE in Garlic Broth · Net Wt 4.6 oz (130 g)
*Dex text:* "Seven tender sausages in a savoury garlic broth. Ready to eat, hot or cold."

12. **Count Oskar Sardines in Salt Brine.**
*On the can:* COUNT OSKAR · BRISLING SARDINES in Salt Brine · Single Layer · Hand Packed · Net Wt 106 g
*Dex text:* "Delicate brisling sardines, packed by hand in a single layer. Lightly salted."

13. **SpaghettiOhs! in Black Truffle Sauce**, from Golden Pleasure Prestige.
*On the can:* GOLDEN PLEASURE PRESTIGE · SPAGHETTIOHS! · Pasta Rings in Black Truffle Sauce · Net Wt 425 g
*Dex text:* "Spaghetti rings in a silky black truffle sauce, made with our own synthetic truffle. You will not be able to tell."

14. **Ooni Royale, with Golden Flakes**, from Golden Pleasure Prestige.
*On the can:* GOLDEN PLEASURE PRESTIGE · OONI ROYALE · Imitation Sea Urchin · with Golden Flakes · Net Wt 80 g
*Dex text:* "Silky imitation sea urchin, finished with golden flakes. Serve chilled."

### Rare (4)

15. **Kanikan Snow Crab Leg Meat, Imperial Grade**, from Rausu Coast Cannery. Winter catch only.
*On the can:* RAUSU COAST CANNERY · KANIKAN · SNOW CRAB LEG MEAT · Imperial Grade · Winter Catch · Product of Hokkaido · Net Wt 300 g
*Dex text:* "Whole snow crab leg segments, hand-packed in a single layer. Winter catch only. Chill before opening."
*Art note:* a standard can with a red-and-white crab label, sitting in a black lacquered gift box.

16. **Christmas Eve Reserve: Roast Goose with Chestnuts & Cranberry.** Made once a year, for December only.
*On the can:* CHRISTMAS EVE RESERVE · ROAST GOOSE with Chestnuts & Cranberry · Limited Christmas Edition · Net Wt 400 g
*Dex text:* "Slow-roasted goose with chestnuts and cranberry, made once a year for Christmas Eve. Heat gently and serve."
*Art note:* a standard can with a holly-and-snow label and a gold foil "Christmas Edition" seal.

17. **Prismax Gattai Ramen**, Menkan Noodle Works × *Kōsen Sentai Prismax*, a 1985 limited collab with a fictional 1984 masked-hero squad show.
*On the can:* MENKAN × KŌSEN SENTAI PRISMAX · GATTAI RAMEN · Tonkotsu · Ready to Eat · Limited Edition · Net Wt 280 g
*Dex text:* "Rich tonkotsu ramen with chashu pork, red ginger, spring onion, fish cake and nori. Heat and serve."
*Art note:* the six squad members pose on the label in original suits, their colours matching the toppings: yellow noodles, brown chashu, red pickled ginger, green spring onion, pink narutomaki, black nori (the sixth member stands slightly apart).

18. **Atomic Burger**, from Rocket Drive-In (1962, pulled after nine weeks).
*On the can:* ROCKET DRIVE-IN · ATOMIC BURGER · Cheeseburger in a Can · Heat in Boiling Water · Net Wt 300 g
*Dex text:* "Our famous drive-in cheeseburger, now at home. Heat the can for 10 minutes, open and slide out."

### Legendary (2)

19. **Campfield's Centennial Turtle Consommé.**
*On the can:* Campfield's · CENTENNIAL 1871–1971 · CLEAR TURTLE CONSOMMÉ · No. 0412 of 1,871
*Look:* A gold-lithographed version of the everyday red-and-white Campfield's can, numbered by hand.
*Story:* For its 100th birthday in 1971, Campfield's made one batch of the soup its founder served at his wedding: 1,871 cans, given only to staff. The gold ink cost more than the soup. Most were opened at the party. This one sat in the founder's granddaughter's pantry, behind the flour.
*Line:* "Every Campfield's can is red and white. Except this one."

20. **Valcourt Camembert en Boîte, Première Classe.**
*On the can:* FROMAGERIE VALCOURT · CAMEMBERT EN BOÎTE · Première Classe · Normandie · 250 g
*Look:* A shallow round tin with an engraved paper band and a steamship crest.
*Story:* Fromagerie Valcourt of Normandy canned aged Camembert for the first-class galleys of ocean liners. When the liners stopped sailing in the 1960s, so did Valcourt. This tin was found in a crate of china from a scrapped ship's galley. The cheese has kept ageing inside.
*Line:* "It still tastes like Normandy. It smells like a submarine."

### Secret Rare (1)

21. **Selene I Emergency Ration: Apple Pie.**
*On the can:* SELENE I · EMERGENCY FLIGHT RATION · APPLE PIE · Baked in the Can · Ready to Eat · Lot S1-03 · Net Wt 300 g
*Sticker:* a red-bordered archive sticker added much later: "HISTORIC ARTIFACT · DO NOT EAT · Contents Unsafe."
*Story:* Selene I (fictional, 1969) was the first crewed Moon landing, and nobody knew what might go wrong, so the crew carried a week of emergency rations. Nothing went wrong. The rations came home unopened and were handed out to the ground crew as keepsakes. This one belonged to the mission's food technologist, who had packed it herself. She kept it in her kitchen cupboard for fifty years, label facing out. After she died, her son sold it to Vendodd on one condition: that someone ordinary would get to hold it.
*Line:* "It has been further from home than anything you own. Please don't eat it."
*Art note:* a plain olive-drab steel ration can with stencilled text, a flight-qualified inspection stamp, and the red archive sticker stuck on slightly crooked.

---

## 6. Fictional brands

- **Knock-off makers:** Happy Lucky Food Co. · Golden Pleasure Industrial (and its premium line, Golden Pleasure Prestige) · Clearfresh Trading · Hymes 58 Varieties
- **Shelf-warmers:** Earnest Pantry Co., "Trying Since 1931"
- **Household and regional brands (parodies):** Campfield's · Itik Brand · Libbin's · Count Oskar
- **Specialists:** Rausu Coast Cannery · Menkan Noodle Works (with *Kōsen Sentai Prismax*) · Rocket Drive-In · Fromagerie Valcourt
- **Special:** the *Selene I* flight crew

## 7. Website architecture (single-page scrolling site, confirmed 2026-12-02)

A single-page static scrolling site (HTML/CSS/JS on GitHub Pages), with smooth-scroll jump links in the top bar.

**First screen (above the fold, the hero)**
- **Header:** the VENDODD wordmark, the tagline "CAN you collect them all?", and jump links to The Machine, Can Dex, Our Story and Find a Machine.
- **Main visual and synopsis:** a static illustration of the colourful vertical Vendodd Machine, next to a punchy blurb about what Vendodd does: it operates blind-pull gacha vending machines stocked with mysterious, rare and everyday canned foods sourced from all over the world.
- **Scroll prompt:** a mini Can-Odd near the bottom edge, gesturing visitors to scroll down into the catalogue.

**The pull (hero Machine, "The Machine" jump link).** The hero Machine is the pull. You press the coin slot, the Machine shudders, a can clunks into the chute, Can-Odd's rarity reaction plays, and a reveal card shows the can with its rarity effect. Every asset is a **static AI-generated image**. All motion is done in code with cutout-style layering, so no animated art is needed:
- **Machine body** PNG: the Machine shakes, tilts and bounces via CSS transforms, and lights glow over the coin slot and Rarity Guide as CSS overlays.
- **Chute lip** PNG, a small foreground piece of the chute: the can PNG drops in *behind* it, so it looks like it lands inside.
- **Can PNGs** (one per can, already needed for the Dex): drop, bounce, then fly up into the reveal card.
- **Can-Odd** PNGs (2–3 poses, such as pointing, shocked and saluting): swapped and bounced for the rarity reaction.
- Rarity effects (shine, foil, stamp, gold rays, confetti, glitch) are drawn in code on top.
- **Mr. Odswell** stands beside the hero Machine as his own static PNG, toasting the camera, slightly overlapping the Machine's edge so they read as one picture. He stays put during the pull; on a Legendary or Secret Rare his can tilts in a little "clink" (code only, no extra art).

**Pulls are simulations** (decided 2026-12-02). The site's Machine is a demonstration model, so visitors can try pulls with the real odds before going to a real Machine. The simulated pulls still fill in the Dex as a gamified collector's list, so people can see what the collection is. Each reveal ticket carries a small "SIMULATED PULL" stamp and links to Find a Machine.

**Section 2: The Can Dex.** The 21-can manifest, which **fills in as you make simulated pulls**. Progress is saved in the visitor's browser and shown as "14 / 21 collected". Missing cans show as silhouettes, and the Secret Rare is a glitching "?" until it's pulled. Clicking a collected can replays its rarity effect: crooked labels, blue shine, slamming magenta stamps, gold confetti with a provenance story, or the lunar-static glitch.

**Dex buttons and duplicates** (decided 2026-12-02):
- **Duplicates** show as a small count on the can's tag, e.g. "×3". No extra text.
- **Reveal all:** one button fills the whole Dex for visitors who don't want to keep pulling. It asks once before doing it.
- **Reset all:** one button wipes the Dex back to 0 / 21, so a visitor can hand the device to someone else to start fresh. It asks once before doing it. There are no accounts; everything lives in that one browser.

**Section 3: Our Story.** A mid-century corporate brochure / archival layout telling the port-town warehouse auction story (years redacted) and introducing Mr. Vancheen Odswell.

**Section 4: Find a Machine & footer.** A stylised retro transit/port map with Can-Odd pins showing fictional machine locations, ending with a compact company footer.

**Code layout:** plain HTML/CSS/JS with no build step. All 21 cans and the drop rates live in one data file (`cans.js`) that both the Machine and the Dex read, so they always match this file.

**Hosting:** GitHub Pages, published from the `main` branch.

**Hard rules:** no centered gradient-blob hero, no three identical feature cards, no Inter/Roboto-only type, no purple-blue gradients, no lorem tone. Every section belongs to Vendodd's world.
**Images:** Jabez generates transparent PNGs; rarity effects are done in code.

## 8. Art direction (Stage 2)

Final homepage mockup prompt and the full asset list: `stage2-final-prompt.md` in the project files.

**Fonts** (Google Fonts):
- **Display:** Rammetto One. Chunky, rounded and heavy. Used for the huge outlined "CAN", section titles and buttons, with a thick Navy Ink outline and a hard offset shadow.
- **Script:** Yellowtail, the 1950s brush script. Used only for short lines: "you collect them all?", little flourishes and sticker text.
- **Body:** Archivo. Used for paragraphs, the nav and the Dex details.
- **Small print:** Courier Prime. Used for the odds, the asterisked jokes and serial numbers.
- **Wordmark:** "VENDODD" in heavy navy slab capitals that bounce along a wavy baseline. It's delivered as an image (SVG/PNG), not live text.

**Rarity colour scale.** It's kept apart from the brand accents, so a tier never looks like a button.
| Tier | Colour | Hex |
|---|---|---|
| Common | Pewter | `#8F8D86` |
| Uncommon | Sputnik Blue | `#2F7FD0` |
| Rare | Magenta | `#D4237A` |
| Legendary | Foil Yellow (brighter than Butter Yellow, always with holo foil) | `#FFCC33` |
| Secret Rare | No colour: invert and glitch | none |

The tier effects in section 4 use these colours. Uncommon gets a **blue** rim light (it was teal), and Legendary gets **foil-yellow** rays.

**Hero layout (first screen):** The bouncy wordmark sits top left and the jump links top right. On the left are the Machine, with Mr. Odswell toasting beside it, on a pale yellow halftone panel. On the right is a left-aligned text column, in this order:
1. The huge outlined red "CAN", then "you collect them all?" in script
2. Sparkle stars and a butter-yellow "NEW!" starburst
3. A short blurb
4. The red pill "INSERT COIN" button
5. Three round icon steps: 1 Drop dime, 2 Yank lever, 3 Get can!

The tilted, faded round rubber stamp "AUTHENTIC · VENDODD · CORPORATION" sits in the top right corner of the page, just under the jump links.

The Can-Odd scroll prompt peeks from the bottom edge. On phones the order is wordmark, headline, Machine, then button and steps. Nothing is centered except the scroll prompt.

**Recurring devices:** the round company stamp, four-point sparkle stars, starburst badges, halftone panels, and a line of asterisked small print in Courier Prime at the end of each section.

**Micro-interactions:**
- Buttons squash and stretch in a rubber-hose bounce.
- A coin drops into the "INSERT COIN" button on hover.
- Big headlines slip slightly out of register on hover.
- Dex silhouettes fill in with a starburst when a can is collected.
- Can-Odd's map pins hop on hover.
- Mr. Odswell's portrait tilts his can in a "clink" on hover.
- Sound is off by default, with a toggle to turn it on.

**Hero image assets (Stage 4):**
- The Machine body
- The chute lip cutout
- The lever, up and pulled down
- Mr. Odswell toasting
- Can-Odd: pointing, shocked, saluting and peeking
- The stamp
- 21 can PNGs

## 9. Open items
- **Stage 4, art and references** (Jabez, 2026-12-02): before the build, Jabez makes **all the art the site needs** plus **reference images** showing exactly how he wants the site sections, Can-Odd, the cans and the Machine to look. Claude first gives one complete list: every asset (with prompts, sizes and transparent/opaque), plus which reference images to make. The reference images are the visual target; BRAND.md stays the source for text and behaviour.
- **Roster v4 knock-on (2026-12-02):** the Stage 2b examples now use the section 5 roster, simulated pulls that fill the Dex, Reveal all / Reset all and "×3". The can PNG prompts still describe the old roster and get redone in Stage 4.

## 10. Section designs (Stage 2b, picked 2026-12-02)

Full layouts, copy and mockup prompts are in `stage2b-section-designs.md` in the project files. These are the picks. Each section is a different piece of 1950s printed matter, with a left-aligned header (Courier Prime kicker, Rammetto One title, Yellowtail script line) and a line of asterisked small print at the end.

**Across the page**
- **Sticky mini bar** after the hero, holding the small wordmark, the jump links, the can count ("14/21") and a red "TRY A PULL" pill.
- **"DEMONSTRATION MODEL"** chrome plate on the hero Machine's coin door (code overlay). The hero small print reads: "*Simulated pulls. Real odds."
- **Dividers** alternate between a riveted chrome band and a torn paper edge.
- **Reduced motion:** effects become fades.

**Can Dex: A, "The Display Rack"**
- **Left column**, which stays put:
  - an odometer counter, "14 / 21 COLLECTED"
  - five tier badges with odds, which double as filters
  - the Reveal all and Reset all buttons
- **The rack** (right): a chrome-railed rack on an Avocado Teal backboard, with shelves stepping down by tier:
  - 8 Commons
  - 6 Uncommons
  - 4 Rares
  - 2 Legendaries on a red velvet plinth under a spotlight
  - the Secret Rare in a locked chrome case
- **Tags:** each can has a hanging price tag ("No. 07 · Cream of Peanut Soup"), and its string is the tier colour. Repeats show "×3".
- **Missing cans** are navy silhouettes tagged "???". The Secret Rare is a glitching "?" tagged "[WITHHELD]".
- **Clicking a collected can** opens a typed museum **specimen card** with the can, its effect replay and its Dex text, plus a provenance slip for the Legendaries and the Secret Rare.
- **Copy:** script "how many have you got?", empty "Your Dex is empty. Statistically, that's the most common result of all.", and complete "21 / 21. You collected them all. Mr. Odswell has been informed. He is raising a can."

**Our Story: E, "The Crate"** (picked 2026-12-02)
- **The crate:** a big front-on wooden shipping crate, stencilled "THIS WAY UP (PROBABLY)", "FRAGILE" and "CONTENTS: CANS (VARIOUS)".
- **The story** is stuck onto it:
  - a paper **shipping label** carrying the founding paragraphs
  - a red **customs stamp**, with the date redacted
  - a **manifest clipboard** on a nail, holding "Questions We Have Been Asked"
  - an **inspection tag**, ticked by staff and signed "FINAL GRADE: V.O."
- **The header** sits on the right: kicker, "OUR STORY", script line and the brush-script pull-quote.
- **Hovering the lid** lifts it a crack, and Mr. Odswell's toasting photo peeks out of the straw.
- **Keep the crate's tags visually different** from the map's luggage tags.

**Our Story copy rules:**
- Vendodd's own years are shown as ████.
- The staff (the Inspection Department) open the crates, and Mr. Odswell has the final say on grades.
- There are three timeline beats: buys the warehouse, staff grade the cans, the first Machine opens.
- **Pull-quote** (a Henry Ford parody): "Any customer can have any can they want, so long as they don't choose it." Mr. Vancheen Odswell, Founder.

**Find a Machine: A, "The Port Route Map"**
- **The map:** a 1950s transit diagram built in SVG, with straight 45° lines, a cream sea and an Avocado Teal coast. It has three routes (the Crate Line, Harbour Loop and Night Bus 17) and Can-Odd pins.
- **Cartouche:** "THE PORT", with its disputed names crossed out.
- **Timetable board** on the left, in Courier, listing 8 Machines plus Machine 00, which is withheld out at sea. Status chips:
  - Stocked
  - Restocked today
  - Making a noise
- **Pin tooltip:** a luggage tag showing the address, "Open 24 hours" and the restock schedule.
- **"Find my nearest Machine":** a fake radar sweep that answers "The nearest Machine is behind you." It never asks for the visitor's location.

**Footer: A, "The Kick Plate"**
- **The band:** the Machine's Cherry Red base, with chrome stripes and rivets.
- **Left:** the cream wordmark, "EST. ████ · SERVED BLIND" and the stamp.
- **Middle:** a chrome service plate with the jump links, the head office ("Warehouse Row, The Port (name disputed)") and the complaints form.
- **Right:** a sound rocker switch, and a saluting Can-Odd labelled "Back to the Machine ↑".
- **Bottom strip:** "© ████ Vendodd Corporation. Vendodd is a fictional company…"
- **Complaints form:** it works but sends nothing and stores nothing. When you send, the slip feeds into a slot and a receipt pops out with a crooked FILED stamp: "Thank you. Complaint No. 48,213 has been received and filed. Estimated reply: ████." An empty send gets: "Thank you. This is our favourite kind of complaint."

**Pull reveal: A, "The Dispensing Ticket"**
- **The ticket:** the Machine prints a tall perforated cream ticket.
  - The header band is the tier colour, with the tier name and the reaction line.
  - The can lands on the ticket with its effect.
  - Can-Odd's reaction pose pokes in from the edge.
- **Printed details:** "SIMULATION No. 004", the can number and name, maker, type, "1 in 31 chance" and the Dex text.
- **Stamps:** "NEW TO YOUR DEX!" or "×3", plus a small "SIMULATED PULL".
- **Buttons:** a red PULL AGAIN pill, "See it in the Dex →" and "Find a real Machine →".
- **Closing it:** tear it off by dragging it down, pressing Esc or clicking outside.
- **Per tier:**
  - **Common:** "Fine. Perfectly fine.", and the ticket prints crooked.
  - **Uncommon:** "Ooh. A proper brand.", with a blue shine.
  - **Rare:** "They stopped making these. We didn't stop selling them.", with a shimmer and a stamp slam.
  - **Legendary:** "This shouldn't exist. And yet.", with rays, shake, confetti, a provenance slip and Odswell's clink.
  - **Secret Rare:** "This did not happen." The lunar-static glitch plays, the ticket prints upside down, a provenance slip appears and Odswell clinks.
