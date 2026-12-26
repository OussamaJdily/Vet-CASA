export type Project = {
  slug: string
  name: string
  client: string
  year: string
  featured: boolean
  category: string
  services: string
  summary: string
  color: string
  ink: string
  cover: string
  image2: string
  image3: string
  brief: string
  twist: string
  quote: string
  stats: { value: string; label: string }[]
}

const img = (name: string) => `/images/work/${name}.webp`

export const projects: Project[] = [
  {
    slug: "kinetica-festival",
    name: "Kinetica Festival",
    client: "Kinetica Dance Festival",
    year: "2023",
    featured: false,
    category: "Culture",
    services: "Identity, Motion, Stage",
    summary: "A bouncy identity for a dance festival, from posters to giant inflatables.",
    color: "#2D46F0",
    ink: "#FFFFFF",
    cover: img("kinetica-cover"),
    image2: img("kinetica-stage"),
    image3: img("soft-shapes"),
    brief: "A contemporary dance festival trying to reach people who think dance is “not for them”.",
    twist: "We turned the logo into soft shapes that move like bodies, then built them ten metres tall on stage.",
    quote: "Our youngest audience ever, and the inflatables are touring on their own now.",
    stats: [
      { value: "+48%", label: "first-time visitors" },
      { value: "10 m", label: "tallest inflatable logo" },
      { value: "6", label: "cities on tour" },
    ],
  },
  {
    slug: "hollow-coffee",
    name: "Hollow Coffee",
    client: "Hollow Coffee Roasters",
    year: "2024",
    featured: false,
    category: "Food & drink",
    services: "Identity, Packaging, Retail",
    summary: "A sunny, slightly bonkers identity for a coffee bar that hates beige.",
    color: "#FFC2D4",
    ink: "#111111",
    cover: img("hollow-cover"),
    image2: img("hollow-packaging"),
    image3: img("hollow-pattern"),
    brief: "A new roastery opening its first bar in a street full of minimalist coffee spots that all look the same.",
    twist: "Tangerine and cobalt shapes that tile into cups, bags, tiles and even the counter. Every cup is a tiny billboard.",
    quote: "People queue around the block and half of them are just there to photograph the cup.",
    stats: [
      { value: "1,200", label: "cups on opening weekend" },
      { value: "+85%", label: "foot traffic in month one" },
      { value: "14", label: "pattern tiles in the system" },
    ],
  },
  {
    slug: "neon-hours",
    name: "Neon Hours",
    client: "Neon Hours Cosmetics",
    year: "2024",
    featured: true,
    category: "Beauty",
    services: "Campaign, Social, Beauty",
    summary: "A beauty campaign shot after midnight and built for vertical screens.",
    color: "#CFF35E",
    ink: "#111111",
    cover: img("neon-cover"),
    image2: img("neon-lips"),
    image3: img("neon-portrait"),
    brief: "A night-out makeup line launching with no budget for TV and a very online audience that skips anything that looks like an ad.",
    twist: "We shot everything between midnight and 4am, under neon, on phones and cinema cameras side by side, framed vertical first.",
    quote: "Sold out the launch palette in nine days. We’re still restocking.",
    stats: [
      { value: "9", label: "days to sell out the launch drop" },
      { value: "27M", label: "organic impressions" },
      { value: "120", label: "vertical assets" },
    ],
  },
  {
    slug: "maison-vermeil",
    name: "Maison Vermeil",
    client: "Maison Vermeil",
    year: "2025",
    featured: true,
    category: "Ceramics",
    services: "Packaging, Still life",
    summary: "Packaging and still life for a ceramic house that only works in red.",
    color: "#F4B9C4",
    ink: "#111111",
    cover: img("maison-cover"),
    image2: img("maison-chess"),
    image3: img("maison-editorial"),
    brief: "A family ceramic studio, three generations, one glaze. They needed packaging that felt as precious as the pieces inside.",
    twist: "Red on red on red. Tonal boxes, tissue and photography so monochrome that the objects glow like embers.",
    quote: "The boxes are so good that clients keep them on the shelf next to the vases.",
    stats: [
      { value: "3×", label: "average order value" },
      { value: "92%", label: "unboxing posts tag the brand" },
      { value: "0", label: "colours other than red" },
    ],
  },
  {
    slug: "femme-moto",
    name: "Femme Moto",
    client: "Femme Moto Club",
    year: "2025",
    featured: true,
    category: "Motorsport",
    services: "Film, Motion, Launch",
    summary: "A desert film and launch kit for an all‑women motorbike club.",
    color: "#FF4D1A",
    ink: "#111111",
    cover: img("femme-cover"),
    image2: img("femme-ride"),
    image3: img("femme-film"),
    brief: "The club wanted new riders, not more followers. Their old content looked like every other bike brand: chrome, smoke and very serious men.",
    twist: "We shot a two-day film in the desert with the riders themselves, then cut it into forty loops for every screen they own.",
    quote: "It felt like us for the first time. Our waitlist is longer than the road.",
    stats: [
      { value: "4.1M", label: "film views in six weeks" },
      { value: "+640", label: "new members" },
      { value: "40", label: "loops cut from one shoot" },
    ],
  },
  {
    slug: "lumen-co",
    name: "Lumen & Co",
    client: "Lumen & Co",
    year: "2026",
    featured: true,
    category: "Skincare",
    services: "Identity, Art direction, Campaign",
    summary: "A rebrand that turned a quiet skincare label into a cobalt icon.",
    color: "#2140E8",
    ink: "#FFFFFF",
    cover: img("lumen-cover"),
    image2: img("lumen-billboard"),
    image3: img("soft-shapes"),
    brief: "Lumen made beautiful products nobody remembered. Shelves were crowded with soft beige jars and Lumen was one more of them.",
    twist: "We bet the whole brand on one colour. Cobalt glass, cobalt billboards, cobalt everything, so a single bottle reads as Lumen from across the street.",
    quote: "Customers now ask for “the blue one”. That was the whole brief, really.",
    stats: [
      { value: "+212%", label: "online sales in the first quarter" },
      { value: "38", label: "stockists signed after launch" },
      { value: "1", label: "colour, used with total commitment" },
    ],
  },
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)

export const getNextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug)
  return projects[(i + 1) % projects.length]
}
