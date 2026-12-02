# VENDODD: Brand Bible

> The single source of truth for the Vendodd website. Update this file whenever a brand decision changes.
> Status: **Roster v4, pantry cans only** (2026-12-02). Stage 2 art direction added. Stage 1 brand is revision 3. Includes Jabez's revised summary and the agreed review fixes.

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
| Rare | 4 | 13% | 3.25% | Discontinued oddities, seasonal catches, limited collabs and luxury tinned delicacies | Magenta holo foil, plus a "LIMITED" / "DISCONTINUED" ink stamp slamming on |
| Legendary | 2 | 3.5% | 1.75% | Luxury relics from defunct brands and one-time-only runs from major brands | Foil-yellow light rays, shimmer, screen shake and confetti; a provenance card types out the story |
| Secret Rare | 1 | 0.5% | 0.5% | A museum-grade historical artifact with a personal story | A broken lunar transmission: static, scan lines and a crackly countdown, colours invert, Machine lights flicker; hidden on the Dex until pulled |

**Telling Rare from Legendary:** a Rare could still be bought somewhere, if you were rich or lucky. A Legendary can't be bought new at any price.

Parody brands point at the real brand without using its name, logo or label design.

The optional pity rule (guaranteed Rare or better every 10 pulls) gets decided at the prototype stage.

---

## 5. The manifest (21 cans)

### Common (8)
The four knock-offs each use a different joke (a percentage, mystery contents, a flaw sold as a feature, a pun). The four shelf-warmers all come from one sincere, doomed brand, Earnest Pantry Co., and each fails in a different way.

1. **Tunna Chunks in Olive Oil**, from Happy Lucky Food Co. The can says *"Up to 60% Tuna!"* "Up to 60% tuna. The other 40% is optimism."
2. **Lunchin' Meat**, from Golden Pleasure Industrial. The can says *"Meats for Your Lunch!"* "Contains meat. Which meat, and how many, is between you and the meat."
3. **Clamms in Brine**, from Clearfresh Trading. The can says *"Now with Authentic Ocean Floor Grit."* "Every bite crunches with authenticity."
4. **Refried Beens**, from Hymes 58 Varieties. The can says *"Beans That Have Been."* "Some of these were beans. They were fried until they forgot."
5. **Banana Pieces in Light Syrup**, from Earnest Pantry Co. "Bananas already come in a wrapper. Earnest added a second one."
6. **Whole Peeled Potatoes**, from Earnest Pantry Co. "For the cook who finds peeling a potato too exciting."
7. **Cream of Peanut Soup**, from Earnest Pantry Co. "Loved in Virginia. Earnest is not in Virginia."
8. **PB&J Flavour Bread**, from Earnest Pantry Co. The small print says *"Contains no peanut butter or jelly."* "It tastes of PB&J the way a photo of the beach tastes of the sea."

### Uncommon (6)
Four household or regional classics, then two deluxe knock-offs.

9. **Campfield's Condensed Cream of Mushroom.** Red-and-white can. "Half the casseroles in the country are held together by this can."
10. **Itik Brand Curry Chicken.** Blue can with a duck logo (*itik* is Malay for duck). "The duck on the label has never explained himself."
11. **Libbin's Vienna Sausages.** "Seven small sausages standing to attention. Nobody knows how they got in."
12. **Count Oskar Sardines in Salt Brine.** "Packed by hand, one layer, all tails facing the same way out of respect."
13. **SpaghettiOhs! with Meatballs**, from Golden Pleasure Prestige. A deluxe knock-off. "Better than the real thing. That sentence should worry everyone."
14. **Ooni Royale, with Golden-Colour Flakes**, from Golden Pleasure Prestige. Imitation sea urchin. "Not gold. Golden. Our lawyers were very clear."

### Rare (4)
15. **Kanikan Whole Snow Crab, Imperial Grade**, from Rausu Coast Cannery. Winter catch only, sold in a lacquered box. One entire snow crab, legs folded neatly, in a wide flat can. Inspired by Hokkaido's whole canned crab. "He was folded with respect."
16. **Christmas Eve Reserve Glazed Ham.** December only. A pear-shaped 1950s ham tin with a wind-key, studded with cloves and pineapple rings. "Opens with a key, like anything worth keeping."
17. **Prismax Gattai Ramen: Team Tonkotsu**, Menkan Noodle Works × *Kōsen Sentai Prismax* (Prism Squadron Prismax), a fictional 1984 masked-hero squad show with its own suits and combining robot. A 1985 collab run of 50,000 cans. Tonkotsu broth with konjac noodles, eaten with the fork taped to the lid. Inspired by Japan's canned vending-machine ramen. Each topping is one member of the squad, and the label shows them striking a pose together:
    - **Prismax Yellow:** the noodles
    - **Prismax Brown:** the chashu pork
    - **Prismax Red:** the pickled red ginger
    - **Prismax Green:** the spring onion
    - **Prismax Pink:** the narutomaki fish cake
    - **Prismax Black:** the sheet of nori, the sixth member, who joined late and stands slightly apart
    "Six heroes combine to form one bowl. Nobody wanted to be the spring onion."
18. **Atomic Burger, Canned for the Home**, from Rocket Drive-In (1962, pulled after nine weeks). A whole cheeseburger: heat the can in boiling water, then slide it out. Inspired by Germany's real canned cheeseburger. "Assembled at the drive-in. Rearranged by gravity."

### Legendary (2)

19. **Campfield's Centennial Turtle Consommé.**
*Look:* A gold-lithographed version of the everyday red-and-white Campfield's can, numbered by hand.
*Story:* For its 100th birthday in 1971, Campfield's made one batch of the soup its founder served at his wedding: 1,871 cans, given only to staff. The gold ink cost more than the soup. Most were opened at the party. This one sat in the founder's granddaughter's pantry, behind the flour.
*Line:* "Every Campfield's can is red and white. Except this one."

20. **Valcourt Camembert en Boîte, Première Classe.**
*Look:* A shallow round tin with an engraved paper band and a steamship crest.
*Story:* Fromagerie Valcourt of Normandy canned aged Camembert for the first-class galleys of ocean liners. When the liners stopped sailing in the 1960s, so did Valcourt. This tin was found in a crate of china from a scrapped ship's galley. The cheese has kept ageing inside.
*Line:* "It still tastes like Normandy. It smells like a submarine."

### Secret Rare (1)

21. **Selene I Flight Ration: Peaches in Syrup.**
*Look:* A plain supermarket peach can with a flight-approval sticker, a crew signature in grease pencil and a strip of tape reading *"DO NOT EAT. BEEN TO THE MOON."*
*Story:* On the first crewed Moon landing (the fictional *Selene I*, 1969), each crew member was allowed one personal food item. The pilot brought a can of peaches from the cannery in his hometown, where his mother worked the line. It went to the Moon and came back unopened, then sat on his kitchen windowsill for fifty years. His granddaughter sold it to Vendodd on one condition: that someone ordinary would get to hold it.
*Line:* "It has been further from home than anything you own. Please don't eat it."

---

## 6. Fictional brands

- **Knock-off makers:** Happy Lucky Food Co. · Golden Pleasure Industrial (and its premium line, Golden Pleasure Prestige) · Clearfresh Trading · Hymes 58 Varieties
- **Shelf-warmers:** Earnest Pantry Co., "Trying Since 1931"
- **Household and regional brands (parodies):** Campfield's · Itik Brand · Libbin's · Count Oskar
- **Specialists:** Rausu Coast Cannery · Menkan Noodle Works (with *Kōsen Sentai Prismax*) · Rocket Drive-In · Fromagerie Valcourt
- **Special:** the *Selene I* flight crew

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

**Section 2: The Can Dex.** The 21-can manifest, which **fills in as you pull**. Progress is saved in the visitor's browser and shown as "14 / 21 collected". Missing cans show as silhouettes, and the Secret Rare is a glitching "?" until it's pulled. Clicking a collected can replays its rarity effect: crooked labels, blue shine, slamming magenta stamps, gold confetti with a provenance story, or the lunar-static glitch.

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
- **Roster v4 knock-on (2026-12-02):** the Stage 2b reveal-card and Dex examples, and every can PNG prompt, still describe the old drink roster and need redoing against section 5.
- The pity rule (section 4) is decided in Stage 3.
