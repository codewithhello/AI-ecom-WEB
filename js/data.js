/* ============================================
   NEXURA — Product Data Store
   ============================================ */

const products = [
  // ── Tech ──
  {
    id: 1,
    name: "Quantum Pro Laptop",
    price: 1299,
    category: "Tech",
    rating: 4.8,
    reviews: 342,
    emoji: "💻",
    description: "Ultra-thin, blazing fast. Built for creators who demand perfection.",
    isNew: true,
    popularity: 95
  },
  {
    id: 2,
    name: "NeoVision 4K Monitor",
    price: 799,
    category: "Tech",
    rating: 4.6,
    reviews: 218,
    emoji: "🖥️",
    description: "Immersive 4K display with edge-to-edge clarity and HDR support.",
    isNew: false,
    popularity: 88
  },
  {
    id: 3,
    name: "Phantom Wireless Charger",
    price: 79,
    category: "Tech",
    rating: 4.3,
    reviews: 156,
    emoji: "🔋",
    description: "Levitating design. Charges at the speed of thought.",
    isNew: true,
    popularity: 72
  },

  // ── Fashion ──
  {
    id: 4,
    name: "Shadow Bomber Jacket",
    price: 189,
    category: "Fashion",
    rating: 4.7,
    reviews: 287,
    emoji: "🧥",
    description: "Matte black, water-resistant, and impossibly comfortable.",
    isNew: false,
    popularity: 91
  },
  {
    id: 5,
    name: "Void Runner Sneakers",
    price: 159,
    category: "Fashion",
    rating: 4.9,
    reviews: 412,
    emoji: "👟",
    description: "Engineered for speed. Designed for the streets.",
    isNew: true,
    popularity: 97
  },
  {
    id: 6,
    name: "Stealth Crossbody Bag",
    price: 89,
    category: "Fashion",
    rating: 4.4,
    reviews: 193,
    emoji: "👜",
    description: "Minimal form. Maximum function. RFID-blocking pocket included.",
    isNew: false,
    popularity: 78
  },

  // ── Gaming ──
  {
    id: 7,
    name: "Apex Controller Pro",
    price: 69,
    category: "Gaming",
    rating: 4.5,
    reviews: 521,
    emoji: "🎮",
    description: "Hall-effect sticks, 1ms response, customizable triggers.",
    isNew: false,
    popularity: 93
  },
  {
    id: 8,
    name: "Vortex Gaming Chair",
    price: 449,
    category: "Gaming",
    rating: 4.6,
    reviews: 178,
    emoji: "🪑",
    description: "Ergonomic titan. 12-hour comfort guaranteed.",
    isNew: true,
    popularity: 85
  },
  {
    id: 9,
    name: "Nebula RGB Keyboard",
    price: 149,
    category: "Gaming",
    rating: 4.7,
    reviews: 367,
    emoji: "⌨️",
    description: "Mechanical switches, per-key RGB, aircraft-grade aluminum.",
    isNew: false,
    popularity: 90
  },

  // ── Accessories ──
  {
    id: 10,
    name: "Chrono Smartwatch X",
    price: 349,
    category: "Accessories",
    rating: 4.8,
    reviews: 298,
    emoji: "⌚",
    description: "Health tracking, notifications, and 7-day battery life.",
    isNew: true,
    popularity: 94
  },
  {
    id: 11,
    name: "Titanium Ring Light",
    price: 129,
    category: "Accessories",
    rating: 4.2,
    reviews: 143,
    emoji: "💡",
    description: "Studio-quality lighting in a portable, premium package.",
    isNew: false,
    popularity: 65
  },
  {
    id: 12,
    name: "Carbon Fiber Wallet",
    price: 59,
    category: "Accessories",
    rating: 4.5,
    reviews: 231,
    emoji: "💳",
    description: "Slim, strong, and blocks RFID. Holds 12 cards effortlessly.",
    isNew: false,
    popularity: 76
  },

  // ── Audio ──
  {
    id: 13,
    name: "Echo ANC Headphones",
    price: 299,
    category: "Audio",
    rating: 4.9,
    reviews: 445,
    emoji: "🎧",
    description: "40dB noise cancellation. 30-hour battery. Pure sound.",
    isNew: true,
    popularity: 98
  },
  {
    id: 14,
    name: "Pulse Wireless Earbuds",
    price: 129,
    category: "Audio",
    rating: 4.6,
    reviews: 312,
    emoji: "🎵",
    description: "Crystal clear audio with spatial sound and transparency mode.",
    isNew: false,
    popularity: 87
  },
  {
    id: 15,
    name: "Bass Cannon Speaker",
    price: 199,
    category: "Audio",
    rating: 4.4,
    reviews: 189,
    emoji: "🔊",
    description: "Room-filling sound. Waterproof. 20-hour playtime.",
    isNew: false,
    popularity: 80
  },

  // ── Lifestyle ──
  {
    id: 16,
    name: "Zen Aroma Diffuser",
    price: 49,
    category: "Lifestyle",
    rating: 4.3,
    reviews: 167,
    emoji: "🌿",
    description: "Ultrasonic mist with ambient LED glow. Whisper quiet.",
    isNew: false,
    popularity: 68
  },
  {
    id: 17,
    name: "Flux Desk Lamp",
    price: 89,
    category: "Lifestyle",
    rating: 4.5,
    reviews: 204,
    emoji: "🔦",
    description: "Adjustable color temperature. Wireless charging base.",
    isNew: true,
    popularity: 74
  },
  {
    id: 18,
    name: "Onyx Water Bottle",
    price: 39,
    category: "Lifestyle",
    rating: 4.7,
    reviews: 356,
    emoji: "🫗",
    description: "Double-walled vacuum insulation. 24hr cold, 12hr hot.",
    isNew: false,
    popularity: 82
  }
];

const categories = [
  { name: "Tech", icon: "💻" },
  { name: "Fashion", icon: "👗" },
  { name: "Gaming", icon: "🎮" },
  { name: "Accessories", icon: "⌚" },
  { name: "Audio", icon: "🎧" },
  { name: "Lifestyle", icon: "🌿" }
];
