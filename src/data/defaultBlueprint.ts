import { VideoBlueprint } from "../types";

export const DEFAULT_FALUDA_BLUEPRINT: VideoBlueprint = {
  title: "Sri Lankan Faluda",
  ratio: "9:16",
  colorGrade: "Saturation (+15) & Warmth (+10) to make the pink syrup pop",
  musicStyle: "Sinhala Baila Remix (Lo-fi version) or Trending Tropical House Beat",
  scenes: [
    {
      id: "sc-1",
      sceneNumber: 1,
      shotType: "Wide (9:16)",
      actionDescription: "A busy Colombo street at midday. Shimmering heat waves on the asphalt. A red tuk-tuk passes by.",
      textOverlay: "Hot Weather Level: 💯",
      voiceoverText: "Today is scorching hot! Let's make something to beat the heat.",
      durationSeconds: 3,
      imageKeyword: "colombo street"
    },
    {
      id: "sc-2",
      sceneNumber: 2,
      shotType: "Macro",
      actionDescription: "Extreme close-up of a large ice block being shattered. Shards of ice and water droplets fly toward the lens.",
      textOverlay: "Cooling Down... 🧊",
      voiceoverText: "Step one: dynamic crushed ice! Get it ice cold.",
      durationSeconds: 2,
      imageKeyword: "shattered ice"
    },
    {
      id: "sc-3",
      sceneNumber: 3,
      shotType: "Fast Cuts",
      actionDescription: "1. Rose syrup swirling in a glass. 2. Green jelly cubes dropping. 3. Creamy milk pouring in slow-motion.",
      textOverlay: "The Ingredients of Happiness 🌹🥛",
      voiceoverText: "Combine the rose syrup, bright jellies, and fresh raw sweet milk.",
      durationSeconds: 3,
      imageKeyword: "rose pouring milk"
    },
    {
      id: "sc-4",
      sceneNumber: 4,
      shotType: "Medium",
      actionDescription: "A street vendor mixing the Faluda with a long metal spoon. Bright pink colors swirling with white milk. Sunlight flares.",
      textOverlay: "Pure Magic ✨",
      voiceoverText: "Swirl it all together! Watch that gorgeous pink galaxy magic unfold.",
      durationSeconds: 3,
      imageKeyword: "mixing cocktail spoon"
    },
    {
      id: "sc-5",
      sceneNumber: 5,
      shotType: "Close-up",
      actionDescription: "A person taking a deep sip through a straw. They exhale a breath of relief, looking refreshed.",
      textOverlay: "Instant Reset 🧊",
      voiceoverText: "Ah! Absolute heavenly refreshment on a hot summer day.",
      durationSeconds: 2,
      imageKeyword: "refreshed drinking straw"
    },
    {
      id: "sc-6",
      sceneNumber: 6,
      shotType: "Hero Shot",
      actionDescription: "The finished Faluda glass on a wooden table. Condensation dripping down the glass. Soft bokeh background of the street.",
      textOverlay: "Must Try This Summer! 🍹",
      voiceoverText: "Your ultimate tropical Sri Lankan Faluda is served. Enjoy!",
      durationSeconds: 4,
      imageKeyword: "faluda drink cup"
    }
  ],
  aiPrompts: [
    "Cinematic vertical 9:16 shot of a busy tropical street in Sri Lanka, midday sun, heat haze visible on the road, vibrant colors, realistic, 4k.",
    "Extreme macro shot, vertical 9:16, ice being crushed into small pieces, water droplets splashing, slow motion, high frame rate, crisp lighting.",
    "Vertical 9:16 close-up of pink rose syrup and thick white milk being poured into a tall glass, swirling together, realistic textures, cinematic lighting.",
    "Vertical 9:16, a tall glass of Sri Lankan Faluda with ice cream on top, basil seeds and jelly visible, condensation on the glass, blurred street background, sunny afternoon lighting."
  ],
  editingInstructions: [
    "Ratio: Set your project sequence to 1080 x 1920 (9:16).",
    "Music Sync: Cut the Ice Crushing (Scene 2) exactly when the beat drops.",
    "Speed Ramping: Use Speed Ramping in Scene 4 (Slow down the mixing, then speed up the transition to the sip).",
    "Color Grade: Increase Saturation (+15) and Warmth (+10) to make the pink syrup and the hot street vibe pop."
  ],
  captions: [
    "Sri Lankan Faluda: beat the heat with Colombo's ultimate summer refreshment! 🌸🧊 Drop a comment if you want the exact street-style proportions!",
    "Creamy, jelly-filled, rose-syrup bliss! Making Sri Lankan street Faluda at home is pure therapy. ✨🇱🇰 #SummerDrinks #SriLanka",
    "This is your sign to grab some rose syrup, milk, and sweet basil seeds today! Sri Lankan Faluda stands never disappoint! 🍹💯"
  ],
  hashtags: ["Faluda", "SriLankaFaluda", "StreetFoodSriLanka", "SummerDrinks", "IceColdRefreshment", "ColomboVibes", "TikTokRecipes", "ReelFoodie"]
};
