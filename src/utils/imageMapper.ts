// A curated mapping of aesthetic, high-resolution lifestyle and production photos 
// to simulate high-production-value video assets in our 9:16 vertical simulator.

export function getAestheticImageForKeyword(keyword: string): string {
  const normalized = keyword.toLowerCase();

  // Sri Lankan Colombo Street / Tropical Street vibe
  if (normalized.includes("colombo") || normalized.includes("street") || normalized.includes("road")) {
    return "https://images.unsplash.com/photo-1546708973-b339540b5162?q=80&w=600&auto=format&fit=crop"; // Tropical Colombo/Kandy street feel
  }

  // Ice block shatters / Crushed ice
  if (normalized.includes("ice") || normalized.includes("shatter") || normalized.includes("splash")) {
    return "https://images.unsplash.com/photo-1517256064527-09c53b2d0bc6?q=80&w=600&auto=format&fit=crop"; // Ice cubes macro water droplets
  }

  // Rose syrup swirl / thick white milk pouring
  if (normalized.includes("pour") || normalized.includes("milk") || normalized.includes("syrup") || normalized.includes("cream")) {
    return "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?q=80&w=600&auto=format&fit=crop"; // Rich swirling milk or creamy pink cocktail
  }

  // Mixing with long metal spoon / seller
  if (normalized.includes("mixing") || normalized.includes("spoon") || normalized.includes("shake") || normalized.includes("stir")) {
    return "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=600&auto=format&fit=crop"; // Cocktail craftsman mixing color drink
  }

  // Person sipping / refreshing facial close up
  if (normalized.includes("sip") || normalized.includes("drink") || normalized.includes("drink") || normalized.includes("person") || normalized.includes("refresh")) {
    return "https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=600&auto=format&fit=crop"; // Happy person drinking refreshing cold juice
  }

  // Hero tall Faluda drink / glass on wood with bokeh
  if (normalized.includes("faluda") || normalized.includes("cup") || normalized.includes("glass") || normalized.includes("mocktail") || normalized.includes("shake") || normalized.includes("smoothie")) {
    return "https://images.unsplash.com/photo-1497534446932-c925b458314e?q=80&w=600&auto=format&fit=crop"; // Condensation glass cold refreshing red beverage
  }

  // General fallback groupings for generated topics
  if (normalized.includes("coffee") || normalized.includes("espresso") || normalized.includes("latte") || normalized.includes("cafe")) {
    return "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=600&auto=format&fit=crop";
  }

  if (normalized.includes("food") || normalized.includes("cook") || normalized.includes("kitchen") || normalized.includes("recipe")) {
    return "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=600&auto=format&fit=crop";
  }

  if (normalized.includes("nature") || normalized.includes("forest") || normalized.includes("mountain") || normalized.includes("landscape")) {
    return "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=600&auto=format&fit=crop";
  }

  if (normalized.includes("city") || normalized.includes("buildings") || normalized.includes("tokyo") || normalized.includes("traffic")) {
    return "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=600&auto=format&fit=crop";
  }

  if (normalized.includes("sunset") || normalized.includes("sunrise") || normalized.includes("dusk") || normalized.includes("sky")) {
    return "https://images.unsplash.com/photo-1472214222541-d510753a4907?q=80&w=600&auto=format&fit=crop";
  }

  if (normalized.includes("people") || normalized.includes("friends") || normalized.includes("happy") || normalized.includes("lifestyle")) {
    return "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=600&auto=format&fit=crop";
  }

  if (normalized.includes("office") || normalized.includes("laptop") || normalized.includes("work") || normalized.includes("study") || normalized.includes("code")) {
    return "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=600&auto=format&fit=crop";
  }

  if (normalized.includes("gym") || normalized.includes("workout") || normalized.includes("stretch") || normalized.includes("sport") || normalized.includes("run")) {
    return "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop";
  }

  // Pure aesthetic default photo (video camera set, film camera on gimbal)
  return "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=600&auto=format&fit=crop";
}
