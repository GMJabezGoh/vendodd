/*
 * VENDODD manifest: the one data file for the Machine and the Can Dex.
 * Source of truth is BRAND.md sections 4 and 5. If a can or a rate changes there, change it here.
 *
 * odds: the tier's chance per pull, in percent. A can's own chance is odds / count.
 * image: where the Stage 4 can PNG will live. Until it exists, the site draws a placeholder can.
 */
window.VENDODD = (function () {
  var tiers = [
    { id: "common",    name: "Common",      header: "COMMON",       odds: 55,  colour: "#8F8D86",
      line: "Fine. Perfectly fine." },
    { id: "uncommon",  name: "Uncommon",    header: "UNCOMMON",     odds: 28,  colour: "#2F7FD0",
      line: "Ooh. A proper brand." },
    { id: "rare",      name: "Rare",        header: "RARE!",        odds: 13,  colour: "#D4237A",
      line: "They stopped making these. We didn't stop selling them." },
    { id: "legendary", name: "Legendary",   header: "LEGENDARY!!",  odds: 3.5, colour: "#FFCC33",
      line: "This shouldn't exist. And yet." },
    { id: "secret",    name: "Secret Rare", header: "SECRET RARE",  odds: 0.5, colour: "#191817",
      line: "This did not happen." }
  ];

  var cans = [
    // Common (8)
    { no: 1, tier: "common", name: "Tunna Chunks in Olive Oil", maker: "Happy Lucky Food Co.", type: "Seafood",
      label: ["HAPPY LUCKY", "TUNNA CHUNKS"], colours: ["#2a6fb0", "#f2e8d0"],
      dex: "Tender chunks of tuna packed in olive oil. Up to 60% tuna, every time!" },
    { no: 2, tier: "common", name: "Lunchin' Meat", maker: "Golden Pleasure Industrial", type: "Meat",
      label: ["GOLDEN PLEASURE", "LUNCHIN' MEAT"], colours: ["#1f4f9a", "#e8c23a"],
      dex: "A hearty blend of meats, cooked and pressed for your lunch. Slice, fry and enjoy!" },
    { no: 3, tier: "common", name: "Clamms in Brine", maker: "Clearfresh Trading", type: "Seafood",
      label: ["CLEARFRESH", "CLAMMS"], colours: ["#5aa6b8", "#ffffff"],
      dex: "Whole baby clamms in brine, with the true taste of the ocean floor. Rinse well before use." },
    { no: 4, tier: "common", name: "Refried Beens", maker: "Hymes 58 Varieties", type: "Pantry",
      label: ["HYMES", "REFRIED BEENS"], colours: ["#b5482c", "#f2d9a0"],
      dex: "Slow-fried, then fried again, until perfectly smooth. Most of our beens have been beans." },
    { no: 5, tier: "common", name: "Banana Pieces in Light Syrup", maker: "Earnest Pantry Co.", type: "Dessert",
      label: ["EARNEST", "BANANA PIECES"], colours: ["#7a8a5c", "#efe2b0"],
      dex: "Ripe banana pieces in light syrup. Colour may darken naturally. This is normal." },
    { no: 6, tier: "common", name: "Whole Peeled Potatoes", maker: "Earnest Pantry Co.", type: "Pantry",
      label: ["EARNEST", "WHOLE POTATOES"], colours: ["#7a8a5c", "#efe2b0"],
      dex: "Small whole potatoes, already peeled. Drain, heat and serve, exactly as you would a potato." },
    { no: 7, tier: "common", name: "Cream of Peanut Soup", maker: "Earnest Pantry Co.", type: "Soup",
      label: ["EARNEST", "PEANUT SOUP"], colours: ["#7a8a5c", "#efe2b0"],
      dex: "A regional favourite, somewhere. Add one can of water, heat and stir." },
    { no: 8, tier: "common", name: "PB&J Flavour Bread", maker: "Earnest Pantry Co.", type: "Pantry",
      label: ["EARNEST", "PB&J BREAD"], colours: ["#7a8a5c", "#efe2b0"],
      dex: "Moist bread with the flavour of peanut butter and jelly. Open both ends, push out and slice." },

    // Uncommon (6)
    { no: 9, tier: "uncommon", name: "Campfield's Condensed Cream of Mushroom", maker: "Campfield's", type: "Soup",
      label: ["Campfield's", "MUSHROOM"], colours: ["#c8202a", "#ffffff"],
      dex: "Rich and creamy, with tender mushrooms. Delicious as a soup, or in your favourite casserole." },
    { no: 10, tier: "uncommon", name: "Itik Brand Curry Chicken", maker: "Itik Brand", type: "Meat",
      label: ["ITIK BRAND", "CURRY CHICKEN"], colours: ["#1d4f9c", "#f3d34a"],
      dex: "Tender chicken and potatoes in a rich, spicy curry. Heat and serve with rice or bread." },
    { no: 11, tier: "uncommon", name: "Libbin's Vienna Sausages", maker: "Libbin's", type: "Meat",
      label: ["Libbin's", "VIENNA SAUSAGE"], colours: ["#c62f2f", "#f6e7c8"],
      dex: "Seven tender sausages in a savoury garlic broth. Ready to eat, hot or cold." },
    { no: 12, tier: "uncommon", name: "Count Oskar Sardines in Salt Brine", maker: "Count Oskar", type: "Seafood",
      label: ["COUNT OSKAR", "SARDINES"], colours: ["#1e3d6b", "#e6c36a"],
      dex: "Delicate brisling sardines, packed by hand in a single layer. Lightly salted." },
    { no: 13, tier: "uncommon", name: "SpaghettiOhs! in Black Truffle Sauce", maker: "Golden Pleasure Prestige", type: "Pantry",
      label: ["GP PRESTIGE", "SPAGHETTIOHS!"], colours: ["#222222", "#d9b44a"],
      dex: "Spaghetti rings in a silky black truffle sauce, made with our own synthetic truffle. You will not be able to tell." },
    { no: 14, tier: "uncommon", name: "Ooni Royale, with Golden Flakes", maker: "Golden Pleasure Prestige", type: "Seafood",
      label: ["GP PRESTIGE", "OONI ROYALE"], colours: ["#222222", "#e9a23b"],
      dex: "Silky imitation sea urchin, finished with golden flakes. Serve chilled." },

    // Rare (4)
    { no: 15, tier: "rare", name: "Kanikan Snow Crab Leg Meat, Imperial Grade", maker: "Rausu Coast Cannery", type: "Seafood",
      label: ["KANIKAN", "SNOW CRAB"], colours: ["#c41f2b", "#ffffff"], stamp: "LIMITED",
      dex: "Whole snow crab leg segments, hand-packed in a single layer. Winter catch only. Chill before opening." },
    { no: 16, tier: "rare", name: "Christmas Eve Reserve: Roast Goose with Chestnuts & Cranberry", maker: "Christmas Eve Reserve", type: "Meat",
      label: ["CHRISTMAS EVE", "ROAST GOOSE"], colours: ["#1f5a3a", "#f4f0e6"], stamp: "LIMITED",
      dex: "Slow-roasted goose with chestnuts and cranberry, made once a year for Christmas Eve. Heat gently and serve." },
    { no: 17, tier: "rare", name: "Prismax Gattai Ramen", maker: "Menkan Noodle Works × Kōsen Sentai Prismax", type: "Soup",
      label: ["PRISMAX", "GATTAI RAMEN"], colours: ["#e2412f", "#f6d23c"], stamp: "LIMITED",
      dex: "Rich tonkotsu ramen with chashu pork, red ginger, spring onion, fish cake and nori. Heat and serve." },
    { no: 18, tier: "rare", name: "Atomic Burger", maker: "Rocket Drive-In", type: "Meat",
      label: ["ROCKET DRIVE-IN", "ATOMIC BURGER"], colours: ["#2b2f6b", "#f28a2e"], stamp: "DISCONTINUED",
      dex: "Our famous drive-in cheeseburger, now at home. Heat the can for 10 minutes, open and slide out." },

    // Legendary (2)
    { no: 19, tier: "legendary", name: "Campfield's Centennial Turtle Consommé", maker: "Campfield's", type: "Soup",
      label: ["Campfield's", "CENTENNIAL"], colours: ["#b8860b", "#fff3c4"],
      dex: "Every Campfield's can is red and white. Except this one.",
      story: "For its 100th birthday in 1971, Campfield's made one batch of the soup its founder served at his wedding: 1,871 cans, given only to staff. The gold ink cost more than the soup. Most were opened at the party. This one sat in the founder's granddaughter's pantry, behind the flour." },
    { no: 20, tier: "legendary", name: "Valcourt Camembert en Boîte, Première Classe", maker: "Fromagerie Valcourt", type: "Pantry",
      label: ["VALCOURT", "CAMEMBERT"], colours: ["#f1e4c3", "#1d3557"], shape: "flat",
      dex: "It still tastes like Normandy. It smells like a submarine.",
      story: "Fromagerie Valcourt of Normandy canned aged Camembert for the first-class galleys of ocean liners. When the liners stopped sailing in the 1960s, so did Valcourt. This tin was found in a crate of china from a scrapped ship's galley. The cheese has kept ageing inside." },

    // Secret Rare (1)
    { no: 21, tier: "secret", name: "Selene I Emergency Ration: Apple Pie", maker: "The Selene I flight crew", type: "Dessert",
      label: ["SELENE I", "APPLE PIE"], colours: ["#5b5a35", "#e7e2c8"],
      dex: "It has been further from home than anything you own. Please don't eat it.",
      story: "Selene I was the first crewed Moon landing, and nobody knew what might go wrong, so the crew carried a week of emergency rations. Nothing went wrong. The rations came home unopened and were handed out to the ground crew as keepsakes. This one belonged to the mission's food technologist, who had packed it herself. She kept it in her kitchen cupboard for fifty years, label facing out. After she died, her son sold it to Vendodd on one condition: that someone ordinary would get to hold it." }
  ];

  var tierById = {};
  tiers.forEach(function (t) {
    t.cans = cans.filter(function (c) { return c.tier === t.id; });
    t.perCan = t.odds / t.cans.length;
    tierById[t.id] = t;
  });
  cans.forEach(function (c) {
    var t = tierById[c.tier];
    c.chance = t.perCan;                       // percent, per pull
    c.oneIn = Math.round(100 / t.perCan);      // "1 in N chance"
    c.image = "img/cans/can-" + String(c.no).padStart(2, "0") + ".png";
  });

  /* One pull: pick a tier by its odds, then a can in that tier evenly. No pity rule. */
  function roll() {
    var r = Math.random() * 100, acc = 0;
    for (var i = 0; i < tiers.length; i++) {
      acc += tiers[i].odds;
      if (r < acc || i === tiers.length - 1) {
        var list = tiers[i].cans;
        return list[Math.floor(Math.random() * list.length)];
      }
    }
  }

  return { tiers: tiers, tier: function (id) { return tierById[id]; }, cans: cans, roll: roll };
})();
