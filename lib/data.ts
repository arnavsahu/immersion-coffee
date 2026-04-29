export const SITE = {
  name: "Immersion Coffee",
  tagline: "Craft Coffee for Slow Living",
  address: "6905 La Jolla Blvd, La Jolla, CA 92037",
  neighborhood: "Windansea Beach Area",
  phone: null,
  instagram: "@immersionsd",
  instagramUrl: "https://instagram.com/immersionsd",
  mapsUrl:
    "https://maps.google.com/?q=6905+La+Jolla+Blvd+San+Diego+CA+92037",
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1676.6!2d-117.27655!3d32.83203!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80dc0720aa7ab9e9%3A0x6c5bf2b6e0498e82!2s6905%20La%20Jolla%20Blvd%2C%20San%20Diego%2C%20CA%2092037!5e0!3m2!1sen!2sus!4v1",
  hours: [
    { days: "Wednesday – Sunday", time: "8:00 AM – 5:00 PM" },
    { days: "Monday & Tuesday", time: "Closed" },
  ],
  founders: ["Ugur Iyigun", "Birtan Cetinoz"],
  locations: ["La Jolla", "Little Italy", "Carlsbad"],
  rating: "4.8",
} as const;

export type MenuItem = {
  name: string;
  description: string;
  badge?: string;
};

export type MenuCategory = {
  id: string;
  label: string;
  items: MenuItem[];
};

export const MENU: MenuCategory[] = [
  {
    id: "coffee",
    label: "Coffee & Espresso",
    items: [
      {
        name: "Orange Latte",
        description: "Cara cara compote, espresso, steamed milk",
        badge: "Bestseller",
      },
      {
        name: "Vanilla Bean Flat White",
        description: "House vanilla bean, double ristretto, silky microfoam",
        badge: "Bestseller",
      },
      {
        name: "Cinnamon Leche Cold Brew",
        description: "24-hr cold brew, horchata-spiced cream top",
      },
      {
        name: "Roasted Black Sesame Latte",
        description: "Japanese black sesame paste, espresso, oat milk",
      },
      {
        name: "Agave-Sweet Cream Espresso",
        description: "Cold espresso, agave syrup, house sweet cream",
      },
      {
        name: "Cortado",
        description: "Equal parts espresso and warm steamed milk",
      },
      {
        name: "Espresso",
        description: "Competition-grade Colombian single origin",
      },
      {
        name: "Americano",
        description: "Double ristretto, hot or iced",
      },
    ],
  },
  {
    id: "matcha",
    label: "Matcha & Tea",
    items: [
      {
        name: "Strawberry Matcha",
        description:
          "Ceremonial grade Kyoto matcha, fresh strawberry, oat milk foam",
        badge: "Bestseller",
      },
      {
        name: "Matcha Latte",
        description: "Ceremonial grade Kyoto matcha, steamed oat milk",
      },
      {
        name: "Iced Matcha",
        description: "Straight ceremonial matcha over ice",
      },
    ],
  },
  {
    id: "food",
    label: "Pastries & Food",
    items: [
      {
        name: "Matcha Raspberry Cookie",
        description: "House-baked, served warm",
      },
      {
        name: "Hojicha Butterscotch Cookie",
        description: "Toasted roasted tea, caramel butterscotch",
      },
      {
        name: "Black Sesame Snickerdoodle",
        description: "Japanese black sesame, cinnamon sugar",
      },
      {
        name: "Chocolate Chip Banana Bread",
        description: "Moist, house-baked daily",
      },
      {
        name: "Strawberry Danish",
        description: "Flaky pastry, fresh strawberry glaze",
      },
      {
        name: "Chocolate Chip Walnut Cookie",
        description: "Classic, house-baked fresh",
      },
    ],
  },
];

export type SignatureDrink = {
  name: string;
  description: string;
  rank: string;
  imageUrl: string;
  imageAlt: string;
};

export const SIGNATURE_DRINKS: SignatureDrink[] = [
  {
    name: "Orange Latte",
    description: "Cara cara compote · espresso · steamed milk",
    rank: "Bestseller #1",
    imageUrl:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700&q=85",
    imageAlt: "Orange Latte at Immersion Coffee",
  },
  {
    name: "Strawberry Matcha",
    description: "Ceremonial matcha · strawberry · oat milk foam",
    rank: "Bestseller #2",
    imageUrl:
      "https://images.unsplash.com/photo-1515823662972-da6a2ab8ca47?w=700&q=85",
    imageAlt: "Strawberry Matcha at Immersion Coffee",
  },
  {
    name: "Vanilla Bean Flat White",
    description: "House vanilla bean · double ristretto · silky microfoam",
    rank: "Bestseller #3",
    imageUrl:
      "https://images.unsplash.com/photo-1485808191679-5f86510bd9d4?w=700&q=85",
    imageAlt: "Vanilla Bean Flat White at Immersion Coffee",
  },
];

export type Review = {
  text: string;
  author: string;
  source: string;
};

export const REVIEWS: Review[] = [
  {
    text: "Watching the barista craft my drink felt almost meditative — like a performance in slow living. No artificial syrup pumps or shortcuts here — just pure ingredients and a lifestyle philosophy you can actually taste.",
    author: "Angela L.",
    source: "Google",
  },
  {
    text: "WOW what a hidden gem!! Almost like a Japanese cocktail bar meets chill SoCal coffee shop. We've been two days in a row and plan to go tomorrow — our last day in La Jolla. Cannot recommend enough!",
    author: "Sarah M.",
    source: "Yelp",
  },
  {
    text: "This is hands down my favorite coffee shop in San Diego. Their strawberry matcha latte is easily one of the best I've ever had. The espresso cream with the sugar rim is unreal.",
    author: "Jamie K.",
    source: "Yelp",
  },
  {
    text: "Every detail is measured with precision, ensuring consistency in both flavor and quality. You can immediately sense the passion of the owner — a true coffee lover dedicated to excellence.",
    author: "David R.",
    source: "Google",
  },
];

export const TICKER_ITEMS = [
  "Orange Latte",
  "Strawberry Matcha",
  "Vanilla Bean Flat White",
  "Ceremonial Grade Matcha",
  "Colombian Single Origin",
  "Cara Cara Compote",
  "Slow Living",
  "Windansea Beach",
  "La Marzocco Espresso",
  "Hojicha Butterscotch",
  "Black Sesame Latte",
];

export type Feature = {
  title: string;
  body: string;
  icon: "wave" | "leaf" | "music" | "pin";
};

export const FEATURES: Feature[] = [
  {
    title: "4th Wave Coffee",
    body: "Sourcing competition-level beans from Colombia and beyond — precision in every extraction.",
    icon: "wave",
  },
  {
    title: "Pure Ingredients",
    body: "No artificial pumps or shortcuts. House-made syrups, fresh fruit, ceremonial-grade matcha from Kyoto.",
    icon: "leaf",
  },
  {
    title: "Listening Bar",
    body: "Curated vinyl and a record-playing sound system that invites you to linger a little longer.",
    icon: "music",
  },
  {
    title: "Steps from the Beach",
    body: "Right on La Jolla Blvd, moments from Windansea Beach — the perfect pre- or post-beach ritual.",
    icon: "pin",
  },
];
