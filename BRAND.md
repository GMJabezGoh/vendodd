# VENDODD: Brand Bible

> The single source of truth for the Vendodd website. Update this file whenever a brand decision changes.
> Status: **Stage 2 art direction added** (2026-12-02). Stage 1 brand is revision 3. Includes Jabez's revised summary and the agreed review fixes.

---

## 1. Company & founder

**Brand name:** VENDODD. Written in caps in the logo and as "Vendodd" in running text.
**Tagline:** *CAN you collect them all?*

**Business model:** Vendodd **operates** the vending machines. It does **not** make any of the canned goods. Every can is bought in from somewhere else: knock-off factories, supermarket brands, overseas regional brands, discontinued stock, or mysterious third-party suppliers. Vendodd sells **pantry food only**, the kind of tin you'd find on a supermarket shelf or at the back of a cupboard. It sells no drinks. Ask where they come from and the official answer is "Crates, mostly."

**Terminology:** Customers are called customers, collectors, or simply "you". Never "participants".

**Founder:** **Mr. Vancheen Odswell.** Vancheen is his first name and Odswell his surname.
- **Signature quirk:** In every photograph, portrait and promotional brochure, Mr. Odswell wears the exact same painted-on 1950s salesman grin and is **raising a can to the camera in a toast**. It's always the same pose and the same unlabelled can, whether he's beside a gleaming new machine or a rusting dockside crate. Nobody has seen what's in his can. Vendodd doesn't sell drinks, so it's almost certainly food. He toasts with it anyway.

**Founding story:** In 1958, Vancheen Odswell bought a sealed warehouse at auction in a port town nobody can agree on the name of. He didn't look inside first. It was full of crates, and the crates were full of cans: knock-offs, name brands, flavours discontinued decades earlier, and a few things no factory admits to making. He couldn't sort them, so he didn't. He put them in a vending machine and sold them blind, and the queue went round the block. Vendodd has been buying crates ever since. Where they come from now is a trade secret.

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

**The Vendodd Machine (static illustration, front-on):** A bulkier take on real 1950s soda machines. It borrows only the era's silhouette and parts, with no real logos or lettering.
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
| Rare | 4 | 13% | 3.25% | Discontinued oddities, seasonal catches, limited collabs and luxury tinned delicacies | Magenta holo foil, plus a "LIMITED" / "DISCONTINUED" ink stamp slamming on |
| Legendary | 2 | 3.5% | 1.75% | Luxury relics from defunct brands and one-time-only runs from major brands | Foil-yellow light rays, shimmer, screen shake and confetti; a provenance card types out the story |
| Secret Rare | 1 | 0.5% | 0.5% | A museum-grade historical artifact with a personal story | A broken lunar transmission: static, scan lines and a crackly countdown, colours invert, Machine lights flicker; hidden on the Dex until pulled |

**Telling Rare from Legendary:** a Rare could still be bought somewhere, if you were rich or lucky. A Legendary can't be bought new at any price.

Parody brands point at the real brand without using its name, logo or label design.

The optional pity rule (guaranteed Rare or better every 10 pulls) gets decided at the prototype stage.

---

## 5. The manifest (21 cans)

### Common (8)
1. **Mlik Tea**, from Happy Lucky Drink Co. *Drink.* Sweet milk tea. The can says *"Fragrant of Tea, Smoothly Mlik."* "The typo is the most consistent thing about it."
2. **Cola Colla**, from Sunjoy Beverage Factory No. 3. *Drink.* Cola. The can says *"Real Taste of Cola Feeling."* "80% cola, 20% can."
3. **Cofee Boss**, from Bossy Morning Foods. *Drink.* Sweet canned coffee. The can says *"Strong Taste for Boss Man."* "Bosses not included."
4. **Baked Beens**, from Golden Pleasure Industrial. *Food.* Beans in "tomato sause." "Beans. Mostly been."
5. **Tuna Chunk in Watter**, from Happy Lucky Drink Co. *Food.* "Contains tuna. And watter."
6. **Lunchin Meet**, from Sunjoy Beverage Factory No. 3. *Food.* A pink luncheon loaf. "Pork-ish. Meat-ish. Lunch-ish."
7. **Ramen Noddle Can**, from Golden Pleasure Industrial. *Food.* Soy broth with konjac "noodles", eaten with the fork taped to the lid. Inspired by Japan's canned vending-machine ramen. "Noddles not noodles. Legally distinct."
8. **Corm Potage HOT**, from Clearfresh Trading. *Soup.* Sweet corn soup served hot. Inspired by the Japanese vending-machine classic. "The last six kernels never come out. Nobody has ever got them out."

### Uncommon (6)
9. **Colossal Cola Classic.** *Drink.* Red can with a white ribbon. "Tastes exactly like you remember. Suspiciously so."
10. **Teatime Royal Milk Tea**, by Kirun. *Drink.* Tall can with a gold crest. "Smooth enough to make you sit up straighter."
11. **Prongles Original.** *Snack.* Stacked crisps in a tube, with a moustached mascot. "Once you pop, you'll stop eventually."
12. **Campfield's Cream of Tomato.** *Soup.* Red-and-white can. "Famous enough to hang in a gallery."
13. **Odenkan**, from Akiba Oden Co. *Food.* Fish cakes, daikon, konjac and a whole egg in dashi broth, sold hot. Inspired by Tokyo's canned oden. "A winter street stall that fits in your coat pocket."
14. **Kanpan Strawberry Bread**, from Kanpan Bakery. *Food.* Soft bread baked inside the can, which keeps for three years. Inspired by Japan's emergency canned bread. "Bread that has prepared for the end of the world. Have you?"

### Rare (4)
15. **Colossal Cola Clear**, discontinued 1993. *Drink.* Crystal-clear cola. "Pulled after eleven months. People still write letters."
16. **Teatime × Maison Lactée Cheesecake Royal Milk Tea**, a 2024 collab of 30,000 cans. *Drink.* Tastes like proper baked cheesecake: Hokkaido cream cheese, first-flush tea and a graham-crumb finish. "Sold out before the advert finished airing."
17. **Kanikan Whole Snow Crab**, from Rausu Coast Cannery. Winter catch only. *Food.* One entire snow crab, legs folded neatly, in a wide flat can. Inspired by Hokkaido's whole canned crab. "He was folded with respect."
18. **Summit Burger, Expedition Edition**, from Trekkwerk (2011). *Food.* A whole cheeseburger in a can: heat it in boiling water, then slide it out. Made for one mountaineering race. Inspired by Germany's real canned cheeseburger. "Assembled at the factory. Rearranged by gravity."

### Legendary (2)

19. **Halcyon Orbit Orange.** *Drink.*
*Look:* A squat steel ration can with a zero-gravity sipping valve, a mission patch and the stencilled serial "H-3 / 0417".
*Taste:* Bright orange, wildflower honey and a pinch of salt, made to still taste of something in orbit, where your sense of taste goes dull.
*Story:* Made in 1974 for the three-person crew of the fictional *Halcyon-3* orbital lab. Only 600 cans were produced, and 588 went to space. The other twelve sat in a ground-control fridge as backups until the facility was sold off in 2021. Vendodd bought the fridge.
*Line:* "Only three people have had this in orbit. You're having it at a bus stop."

20. **Sable No. 1.** *Drink.*
*Look:* A small, hand-sealed copper can with a numbered paper tag tied on with string, reading *"Sable · one year · 14.03.2009."*
*Taste:* Smoked pear, white tea, a drop of yuzu and sea-buckthorn. No two sips taste quite the same.
*Story:* Sable was a 12-seat restaurant that, within a year, was being called one of the best in the world. For its first anniversary the chef made a single drink, served it to 48 guests, and canned the remaining 200 as gifts. Sable closed in 2013, the chef never cooked publicly again, and the recipe was never written down. A former waiter sold the last cans to Mr. Odswell in exchange for "doing something stupid with them."
*Line:* "Forty-eight people tasted it at the table. You got it from a vending machine. The chef would have liked that. Probably."

*Alternate:* **Marlowe's Midnight Cherry** (drink). The last sealed crate from Marlowe & Sons Soda Works, which closed in 1961, found bricked into the wall of a demolished cinema.

### Secret Rare (1)

21. **Deep Can Pizza**, from the Dept. of Experimental Canning (no address listed). *Food?*
*Look:* A tall can printed like a pizzeria menu, with the instruction "OPEN BOTH ENDS. PUSH." on it.
*What happens:* Open both ends, push, and a whole deep-dish pizza slides out in one piece, shaped exactly like the can: a perfect cylinder with ring-shaped ridges, sauce and cheese layered all the way through, and a crust on the outside. You slice it into discs. The cheese pull still works.
*Line:* "Cut horizontally. We are not taking questions."

*Alternates:* **Full Course** (drink: a whole holiday dinner in order, sip by sip, from canapés to pumpkin pie). **Steak Soda** (drink: medium-rare, with a cracked-peppercorn finish).

---

## 6. Fictional brands

- **Knock-off makers:** Happy Lucky Drink Co. · Sunjoy Beverage Factory No. 3 · Bossy Morning Foods · Clearfresh Trading · Golden Pleasure Industrial
- **Proper brands (parody or invented):** Colossal Cola · Teatime (Kirun) · Prongles · Campfield's · Akiba Oden Co. · Kanpan Bakery
- **Specialists:** Maison Lactée · Rausu Coast Cannery · Trekkwerk
- **Special:** the *Halcyon-3* programme · Sable · Dept. of Experimental Canning

## 7. Website architecture (single-page scrolling site)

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

**Section 2: The Can Dex.** The 21-can manifest, which **fills in as you pull**. Progress is saved in the visitor's browser and shown as "14 / 21 collected". Missing cans show as silhouettes, and the Secret Rare is a glitching "?" until it's pulled. Clicking a collected can replays its rarity effect: crooked labels, teal shine, slamming magenta stamps, gold confetti with a provenance story, or the glitch.

**Section 3: Our Story.** A mid-century corporate brochure / archival layout telling the 1958 port-town warehouse auction story and introducing Mr. Vancheen Odswell.

**Section 4: Find a Machine & footer.** A stylised retro transit/port map with Can-Odd pins showing fictional machine locations, ending with a compact company footer.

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
| Legendary | Foil Yellow (brighter than Butter Yellow, always with shimmer) | `#FFCC33` |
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
- **Stage 2b, section designs:** two directions each for the Can Dex, Our Story, Find a Machine, the footer and the pull reveal card, with mockup prompts, are in `stage2b-section-designs.md` in the project files. Awaiting Jabez's picks; the chosen designs will be written in here as section 10.
- The pity rule (section 4) is decided in Stage 3.
