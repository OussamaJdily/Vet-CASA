// Single source of truth: edit here, every page updates.

export const CONFIG = {
  brand: "QUEUE",
  city: "Casablanca",
  // Digits only, with country code. REPLACE with the real store WhatsApp number.
  whatsapp: import.meta.env?.VITE_WA_NUMBER || "212600000000",
  freeShippingOver: 1000,
  currency: "DH",
  instagram: "https://www.instagram.com/",
  tiktok: "https://www.tiktok.com/",
  // Drop opens every Friday 10:00 Casablanca time (UTC+1). Change dropDay/hour as needed.
  dropDay: 5,
  dropHourUTC: 9,
};

const img = (f) => `/img/${f}`;

export const SIZES = ["XS", "S", "M", "L", "XL"];

export const PRODUCTS = [
  {
    slug: "washed-cap", name: "Washed Cap", price: 300, cat: "Accessories",
    rail: "HlbLLHiHNS9r509F7A6rAplUT70.webp", card: "qTqMdHMgQm8q47Wkv3KoCTYITo.jpg",
    look: "zWsDHKRD6m9Ne0EWPOgnQtszs.jpg", lookTitle: "Cap and a black tee",
    sizes: ["One size"], fabric: "Washed cotton twill",
    blurb: "A soft, broken-in cap with a curved brim. Fits everyone, goes with everything.",
  },
  {
    slug: "chunky-knit", name: "Chunky Knit", price: 920, cat: "Knits",
    rail: "OtI3wXa0alnLypahbT94cTg.webp", card: "C1MB2w2WA8WYapOrFrAgz2cR4.jpg",
    tex: "K5npr2e4suBofxNnqwRdhUj3FAI.jpg", texTitle: "Chunky rib",
    sizes: SIZES, fabric: "Chunky rib knit",
    blurb: "Heavy rib, cropped boxy shape. The one you reach for on the first cold morning.",
  },
  {
    slug: "oxford-shirt", name: "Oxford Shirt", price: 720, cat: "Shirts",
    rail: "WHvBRfHQ03UhSfgdIxzLvCgU4I.webp", card: "Ahb0AfPhmjZJ9FTQOrnfXzSc4.jpg",
    sizes: SIZES, fabric: "Cotton oxford",
    blurb: "Sky blue oxford with a button-down collar. Wear it buttoned, open, or over a tee.",
  },
  {
    slug: "logo-tee", name: "Logo Tee", price: 380, cat: "Tees",
    rail: "3gcdsO9QA8K8H9LpMfxwScAYc.webp", card: "ir6yZ0RpyD1XxynhDe23nJh9E.jpg",
    look: "CyDtf4P4Hxctt17G7YBLjTc18DI.jpg", lookTitle: "Leaning on it",
    sizes: SIZES, fabric: "Cotton jersey",
    blurb: "Black tee, small chest mark. Relaxed fit, made in a short run.",
  },
  {
    slug: "rib-crew-knit", name: "Rib Crew Knit", price: 960, cat: "Knits", low: true,
    rail: "B4WokVEXkOoNPsTyi1J4hb8Nv68.webp", card: "e0obwCzYZzsrIjWfleZjtoUaB0s.jpg",
    look: "Re6VM79Xa1RI7t1Zol6PMWOt454.jpg", lookTitle: "First cold morning",
    tex: "QYZATrk0qiTFPubfVwLFudb7HPo.jpg", texTitle: "Wool blend",
    sizes: SIZES, fabric: "Wool blend rib",
    blurb: "A long rib crew in a wool blend. Warm without the bulk.",
  },
  {
    slug: "loopback-hoodie", name: "Loopback Hoodie", price: 840, cat: "Hoodies", low: true, pick: true,
    rail: "nlkLQzofrIOnfhty7wPlJxJNygE.webp", card: "KM1YbXbPmoRwRUtUe5JA7OzG2s.jpg",
    look: "PSrfphCmPp8hrCTukDvl0ElvC5M.jpg", lookTitle: "Hood up, jacket over",
    tex: "eNlwehpudJlypOCuay0KdlACvn4.jpg", texTitle: "Loopback cotton",
    sizes: SIZES, fabric: "400 gsm loopback cotton fleece",
    blurb: "400 gsm cotton fleece. Chalk white. Made once.",
  },
  {
    slug: "check-overshirt", name: "Check Overshirt", price: 880, cat: "Shirts",
    rail: "GkA7nNYoOkm2FuZdvhgPMPxQDOg.webp", card: "IHPL2eN9dLrwPhSmNp9u0NV7ze8.jpg",
    look: "8KVaVncK5AXTDGoX5KxcLZN5BwE.jpg", lookTitle: "Check, over everything",
    tex: "WFjq7yICULwazYpsTDGjd4MktSs.jpg", texTitle: "Brushed flannel",
    sizes: SIZES, fabric: "Brushed flannel",
    blurb: "Brushed flannel check, cut roomy to layer over a tee or a knit.",
  },
  {
    slug: "heavyweight-tee", name: "Heavyweight Tee", price: 340, cat: "Tees",
    rail: "VWFXWWOaBJMwtcP5Zlce6ZZbuSc.webp", card: "PcNlEVNDupwH7h67Up4lJHZstg.jpg",
    look: "uSSu8oJDT1BG72IIVxKwzXAyco.jpg", lookTitle: "The white tee, out of the box",
    sizes: SIZES, fabric: "Heavyweight cotton jersey",
    blurb: "The white tee, out of the box. Thick jersey that holds its shape.",
  },
  {
    slug: "number-long-sleeve", name: "Number Long Sleeve", price: 480, cat: "Tees",
    rail: "D0pEm3PZDqJE5PFvPn8flviCc.webp",
    look: "CzoK3MLQXBA9MvDtXED9eBE6h8.jpg", lookTitle: "One size up",
    sizes: SIZES, fabric: "Cotton jersey",
    blurb: "Oversized long sleeve with a number on the sleeve. Size down if you want it neat.",
  },
  {
    slug: "good-luck-tee", name: "Good Luck Tee", price: 400, cat: "Tees",
    rail: "YFf8uV6xapvvwtiYqLycmSONQ3I.webp",
    look: "PCl1ObklEr51l62UHaGt2S6A.jpg", lookTitle: "Print on the back",
    sizes: SIZES, fabric: "Cotton jersey",
    blurb: "Oversized white tee with the print on the back. Good luck is the whole message.",
  },
  {
    slug: "canvas-tote", name: "Canvas Tote", price: 240, cat: "Accessories",
    rail: "wzX3MtXQ2kDf5aTXBdfg8G1wRNc.webp",
    look: "c3wAT0zBBXnNdwqTgYgvAdMUV0.jpg", lookTitle: "Errands",
    sizes: ["One size"], fabric: "Heavy canvas",
    blurb: "Heavy canvas, long handles. Carries a hoodie, a laptop and the groceries.",
  },
].map((p) => ({
  ...p,
  railSrc: img(p.rail),
  cardSrc: p.card ? img(p.card) : null,
  lookSrc: p.look ? img(p.look) : null,
  texSrc: p.tex ? img(p.tex) : null,
}));

export const CATS = ["All", "Tees", "Knits", "Shirts", "Hoodies", "Accessories"];

export const bySlug = (s) => PRODUCTS.find((p) => p.slug === s);

export const TEXTURES = PRODUCTS.filter((p) => p.texSrc).sort((a, b) =>
  ["rib-crew-knit", "check-overshirt", "chunky-knit", "loopback-hoodie"].indexOf(a.slug) -
  ["rib-crew-knit", "check-overshirt", "chunky-knit", "loopback-hoodie"].indexOf(b.slug));

export const LOOKS = PRODUCTS.filter((p) => p.lookSrc);

// Flat measurements in cm (chest = pit to pit). M for the tee is the store's own figure; verify the rest.
export const SIZE_TABLE = [
  ["XS", 52, 68, 20],
  ["S", 54, 70, 21],
  ["M", 56, 72, 22],
  ["L", 58, 74, 23],
  ["XL", 60, 76, 24],
];

export const fmt = (n) => `${n.toLocaleString("en-US").replace(/,/g, " ")} ${CONFIG.currency}`;
