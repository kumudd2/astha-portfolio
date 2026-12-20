export type Project = {
  id: string; title: string; cat: Category; year: string; img: string;
  blurb: string; tools: string[]; extra?: string[];
};
export type Category = "Tech Packs" | "Moodboards" | "Illustration" | "Branding" | "Textile & Print";
export const CATS: Category[] = ["Tech Packs", "Moodboards", "Illustration", "Branding", "Textile & Print"];

export const PROJECTS: Project[] = [
  { id: "imbalance", title: "Imbalance — Yin & Yang", cat: "Moodboards", year: "SS’24", img: "yinyang.jpg",
    blurb: "A collection built on balance between opposing forces: colour, light and shadow, shape and pattern, emotion and concept.",
    tools: ["Concept", "Print direction"], extra: ["imbalance.jpg", "tee.jpg"] },
  { id: "coord", title: "Imbalance Coord Sets", cat: "Tech Packs", year: "SS’24", img: "pants.jpg",
    blurb: "Cropped hoodie and cargo coord sets in Leprechaun and Mykonos Blue, with full colour-referenced flat sketches and trims.",
    tools: ["Flat sketches", "Pantone references"], extra: ["hoodie.jpg"] },
  { id: "hoodie", title: "Lemon Hoodie Specs", cat: "Tech Packs", year: "SS’24", img: "hoodie.jpg",
    blurb: "Front and back technical drawings of a cropped hoodie with graphic placement, in Arctic Wolf.",
    tools: ["Technical flats"] },
  { id: "graphic-tee", title: "Face-Line Graphic Tee", cat: "Branding", year: "2024", img: "tee.jpg",
    blurb: "A split-colour crop tee with line-art faces, carried through into promotional creative.",
    tools: ["Graphic design", "Promo"], extra: ["sale.jpg"] },
  { id: "lacquer", title: "Lacquer Embassy", cat: "Branding", year: "2023", img: "mescal.jpg",
    blurb: "“Mescal & Oats” limited-edition capsule: lookbook layout with handwritten identity.",
    tools: ["Lookbook", "Identity"] },
  { id: "social", title: "Stripes & Shirts — Social", cat: "Branding", year: "2023", img: "shirts.jpg",
    blurb: "Product photography and a social media grid for a menswear shirt range.",
    tools: ["Styling", "Social grid"] },
  { id: "moodboard", title: "SS22 Moodboard", cat: "Moodboards", year: "SS’22", img: "moodboard.jpg",
    blurb: "Desert dunes, sage and sand: a collage moodboard with a curated four-colour palette.",
    tools: ["Collage", "Colour palette"] },
  { id: "blooming", title: "Blooming", cat: "Moodboards", year: "2022", img: "blooming.jpg",
    blurb: "Bold stripe-led story set in green, shot with face-line jewellery accents.",
    tools: ["Styling", "Editorial"] },
  { id: "autumn", title: "Autumn Rust Collection", cat: "Illustration", year: "2022", img: "ss-illustration.jpg",
    blurb: "A row of digitally illustrated looks in burgundy and burnt orange with spotted prints.",
    tools: ["Fashion illustration", "Print"] },
  { id: "formal", title: "Business Formal", cat: "Illustration", year: "2022", img: "business.jpg",
    blurb: "Menswear tailoring figures in an earthy neutral palette.",
    tools: ["Illustration", "Colour story"] },
  { id: "drape", title: "Print, Weave & Draping", cat: "Textile & Print", year: "2021", img: "drape.jpg",
    blurb: "Print and weave development plus draping exercises, developed in Photoshop.",
    tools: ["Photoshop", "Draping"] },
  { id: "amazon", title: "Unseen Amazon", cat: "Moodboards", year: "2021", img: "amazon.jpg",
    blurb: "A foliage-led concept exploring concealment, colour and tropical print.",
    tools: ["Concept", "Photo edit"] },
  { id: "bar", title: "Neon Lane", cat: "Moodboards", year: "2021", img: "bar.jpg",
    blurb: "Night-street red and neon, a mood study for an evening-wear story.",
    tools: ["Moodboard"] },
  { id: "history", title: "Court Dress — Historic Study", cat: "Illustration", year: "2021", img: "renaissance1.jpg",
    blurb: "Portrait collages of historic costume, examining silhouette, ornament and fabric.",
    tools: ["Research", "Collage"], extra: ["renaissance2.jpg"] },
];

export const MARQUEE = ["Tech packs", "Moodboards", "Fashion illustration", "Print development", "Draping", "Branding"];
export const PROCESS = [
  ["01", "Research", "Moodboards, colour stories and cultural references define the point of view."],
  ["02", "Design", "Illustration and print development turn mood into silhouettes and surfaces."],
  ["03", "Specify", "Flat sketches and tech packs with colour references, ready for production."],
  ["04", "Present", "Lookbooks and social creative that sell the collection."],
];

export const img = (f: string) => `/img/${f}`;

