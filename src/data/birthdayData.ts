export interface NavItem {
  label: string;
  href: string;
  id: string;
  isRoute?: boolean;
}

export interface MemoryItem {
  id: string;
  title: string;
  caption: string;
  dateLabel: string;
  imageSrc: string;
  tag: string;
}

export interface TreatItem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  note: string;
  badge: string;
}

export interface TimelineEvent {
  time: string;
  title: string;
  description: string;
  targetHref: string;
  targetLabel: string;
}

export interface BirthdayFortune {
  fortune: string;
  pairing: string;
}

export interface InitialWish {
  id: string;
  author: string;
  badge: string;
  message: string;
  hearts: number;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/#home", id: "home" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Fountain", href: "/#fountain", id: "fountain" },
  { label: "Cake", href: "/#cake", id: "cake" },
  { label: "Timeline", href: "/#timeline", id: "timeline" },
  { label: "Gallery", href: "/#gallery", id: "gallery" },
  { label: "RSVP", href: "/#rsvp", id: "rsvp" },
  { label: "Gifts", href: "/#gifts", id: "gifts" },
  { label: "Games", href: "/#games", id: "games" },
  { label: "Fortune Jar", href: "/#fortune", id: "fortune" },
  { label: "Wish Wall", href: "/#wishes", id: "wishes" },
  { label: "Live Stream", href: "/livestream", id: "livestream", isRoute: true },
  { label: "Contact", href: "/#contact", id: "contact" },
];

/**
 * Optional birthday date configuration (ISO string e.g. "2026-12-25T00:00:00").
 * Leave as null when no fixed birthday date is configured — the widget will
 * gracefully display live celebration mode instead of an inaccurate countdown,
 * while letting guests configure a date interactively in the browser.
 */
export const CONFIGURED_BIRTHDAY_DATE: string | null = null;

/**
 * Replace any `imageSrc` below with your own `/images/memories/photo.jpg`
 * whenever you are ready to swap the illustrated placeholders with real photos.
 */
export const SWEET_MEMORIES: MemoryItem[] = [
  {
    id: "golden-toast",
    title: "Golden Candlelight Toast",
    caption: "Laughter echoing around a table lit by warm candles and sweet wishes.",
    dateLabel: "Chapter I",
    imageSrc: "/images/birthday-cake-photo.png",
    tag: "Celebration",
  },
  {
    id: "midnight-truffles",
    title: "Midnight Chocolate Tasting",
    caption: "Sharing rich dark truffles and unforgettable late-night stories.",
    dateLabel: "Chapter II",
    imageSrc: "/images/memories/memory-2.svg",
    tag: "Sweet Moments",
  },
  {
    id: "cafe-laughter",
    title: "Velvet Cocoa Mornings",
    caption: "Warm espresso, velvety hot chocolate, and effortless smiles.",
    dateLabel: "Chapter III",
    imageSrc: "/images/memories/memory-3.svg",
    tag: "Warmth",
  },
  {
    id: "berry-fondue",
    title: "Strawberry Fondue Night",
    caption: "Fresh berries dipped in warm caramel and glossy melted ganache.",
    dateLabel: "Chapter IV",
    imageSrc: "/images/memories/memory-4.svg",
    tag: "Indulgence",
  },
  {
    id: "starlight-wishes",
    title: "Wishes Under Starlight",
    caption: "Every sparkler and candle glow held a dream waiting to bloom.",
    dateLabel: "Chapter V",
    imageSrc: "/images/memories/memory-5.svg",
    tag: "Magic",
  },
  {
    id: "ribbon-keepsake",
    title: "Wrapped in Golden Ribbons",
    caption: "Little keepsakes and big hugs that make every year brighter.",
    dateLabel: "Chapter VI",
    imageSrc: "/images/memories/memory-6.svg",
    tag: "Treasured",
  },
];

export const CHOCOLATE_TREATS: TreatItem[] = [
  {
    id: "cupcakes",
    name: "Chocolate Cupcakes",
    subtitle: "Velvet Ganache Swirl",
    description:
      "Moist dark cocoa sponge crowned with whipped silk ganache and edible 24k gold dust.",
    note: "70% Single-Origin Cocoa",
    badge: "Signature",
  },
  {
    id: "strawberries",
    name: "Chocolate Strawberries",
    subtitle: "Hand-Dipped Ruby Berries",
    description:
      "Sun-ripened crimson strawberries enrobed in tempered Belgian chocolate and caramel drizzle.",
    note: "Crisp Tempered Shell",
    badge: "Fountain Favorite",
  },
  {
    id: "brownies",
    name: "Fudge Brownies",
    subtitle: "Salted Caramel Heart",
    description:
      "Crackly-top dark chocolate squares layered with roasted hazelnuts and molten sea-salt caramel.",
    note: "Warm & Fudgy Center",
    badge: "House Classic",
  },
  {
    id: "donuts",
    name: "Chocolate Donuts",
    subtitle: "Mirror-Glaze Brioche",
    description:
      "Pillowy cocoa brioche rings dipped in glossy chocolate mirror glaze and golden sprinkles.",
    note: "Velvet Glaze Finish",
    badge: "Party Delight",
  },
  {
    id: "truffles",
    name: "Chocolate Truffles",
    subtitle: "Atelier Gold-Dusted",
    description:
      "Silky espresso-infused ganache spheres rolled in raw Dutch cocoa and delicate gold leaf.",
    note: "Melts on the Palate",
    badge: "Luxury Reserve",
  },
  {
    id: "milkshakes",
    name: "Chocolate Milkshakes",
    subtitle: "Belgian Fudge Shake",
    description:
      "Chilled dark chocolate cream blended with Madagascar vanilla, whipped cream, and wafer rolls.",
    note: "Topped With Ganache",
    badge: "Chilled Treat",
  },
];

export const CELEBRATION_TIMELINE: TimelineEvent[] = [
  {
    time: "6:00 PM",
    title: "Welcome Cocoa Toast & Sparkles",
    description:
      "Guests arrive to warm spiced hot chocolate, golden confetti greetings, and sweet stories.",
    targetHref: "/#about",
    targetLabel: "Celebration Story",
  },
  {
    time: "6:45 PM",
    title: "Grand Chocolate Fountain Unveiling",
    description:
      "Three tiers of silky melted Belgian chocolate open with fresh strawberries, marshmallows, and wafers.",
    targetHref: "/#fountain",
    targetLabel: "Visit Fountain",
  },
  {
    time: "7:30 PM",
    title: "Three-Tier Cake & Candlelight Wish",
    description:
      "Gathering around the glowing golden candles to sing, make a wish, and share ganache cake.",
    targetHref: "/#cake",
    targetLabel: "Go to Cake",
  },
  {
    time: "8:15 PM",
    title: "Chocolate Party Games & Fortune Truffles",
    description:
      "Playful chocolate memory matches, trivia, and drawing gold-foiled birthday fortunes from the jar.",
    targetHref: "/#games",
    targetLabel: "Play Games",
  },
  {
    time: "9:00 PM",
    title: "Golden Ribbon Surprise Finale",
    description:
      "Unwrapping the velvet birthday surprise box beneath floating hearts and golden celebration sparks.",
    targetHref: "/#gifts",
    targetLabel: "Open Surprise",
  },
];

export const BIRTHDAY_FORTUNES: BirthdayFortune[] = [
  {
    fortune:
      "A year overflowing with golden mornings, spontaneous laughter, and sweetness in every chapter.",
    pairing: "70% Dark Espresso Truffle",
  },
  {
    fortune:
      "An exciting dream you planted quietly is about to bloom brighter than candlelight.",
    pairing: "Salted Caramel Sea-Salt Square",
  },
  {
    fortune:
      "Your kindness returns to you tenfold this year—surrounded by people who cherish you deeply.",
    pairing: "Ruby Strawberry Ganache Dip",
  },
  {
    fortune:
      "Expect unforgettable adventures, cozy evenings, and reasons to celebrate every single week.",
    pairing: "Hazelnut Praline Wafer",
  },
  {
    fortune:
      "Joy will find you in both grand milestones and quiet, chocolate-warmed moments.",
    pairing: "Velvet Vanilla Bean Shake",
  },
  {
    fortune:
      "This new year brings fearless confidence, radiant health, and endless sweet memories.",
    pairing: "24k Gold-Dusted Cupcake",
  },
];

export const INITIAL_WISHES: InitialWish[] = [
  {
    id: "wish-1",
    author: "Elena & Marcus",
    badge: "🍫",
    message:
      "Wishing you a birthday as unforgettable, warm, and joyful as you make every day for us!",
    hearts: 14,
  },
  {
    id: "wish-2",
    author: "Priya Kapoor",
    badge: "🍓",
    message:
      "May this year bring endless laughter, golden adventures, and plenty of melted chocolate moments.",
    hearts: 11,
  },
  {
    id: "wish-3",
    author: "Liam Bennett",
    badge: "🎂",
    message:
      "Cheers to another brilliant trip around the sun! Save me a strawberry from the chocolate fountain!",
    hearts: 9,
  },
  {
    id: "wish-4",
    author: "Sophia Chen",
    badge: "✨",
    message:
      "Sending the biggest birthday hugs and warmest wishes for health, love, and pure happiness.",
    hearts: 16,
  },
];
