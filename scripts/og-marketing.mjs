// Generates Open Graph cards (1200x630) for the marketing, photography, studies, and
// Tideframe-brand sections, using the site's brand colors plus genuine in-repo assets
// (the Tideframe mark, a real floor plan). Run after assets exist:  node scripts/og-marketing.mjs
import sharp from "sharp";

const esc = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;");

const cards = [
  {
    key: "marketing",
    eyebrow: "MINIER.US / MARKETING",
    title: "Marketing & communications",
    subtitle: "Campus campaigns, short-form video, and brand design.",
    bg: "#fbf1ea", fg: "#2a211d", accent: "#c0402f",
    metrics: [["≈100", "sign-ups / hour"], ["688.7K", "TikTok likes"], ["1.2M", "views"]],
  },
  {
    key: "redstone",
    eyebrow: "MINIER.US / CAMPUS MARKETING",
    title: "Redstone Hall Council",
    subtitle: "Student leadership, event promotion, and in-person outreach.",
    bg: "#fbf1ea", fg: "#2a211d", accent: "#c0402f",
    metrics: [["≈100", "sign-ups in an hour"], ["500+", "Redstock attendees"]],
  },
  {
    key: "digital-media",
    eyebrow: "MINIER.US / DIGITAL MEDIA",
    title: "Digital media",
    subtitle: "Self-produced short-form video that found a real audience.",
    bg: "#231a16", fg: "#f8ece3", accent: "#f0937f",
    metrics: [["688.7K", "TikTok likes"], ["1.2M", "views on one video"], ["3.3K", "followers"]],
  },
  {
    key: "accounting-club",
    eyebrow: "MINIER.US / BRANDING",
    title: "Accounting Club",
    subtitle: "Brand identity and communications design for a student org.",
    bg: "#fbf1ea", fg: "#2a211d", accent: "#c0402f",
    metrics: [],
  },
  {
    key: "photography",
    eyebrow: "MINIER.US / PHOTOGRAPHY",
    title: "One Community, Different Worlds",
    titleLines: ["One Community,", "Different Worlds"],
    subtitle: "A photographic essay by Ivan Minier.",
    image: { path: "public/media/photography/ocdw-spear-meadows.webp", w: 482, h: 362, left: 655, top: 132 },
    bg: "#f2efe9", fg: "#26251f", accent: "#6c6a4e",
    metrics: [],
  },
  {
    key: "tideframe-brand",
    eyebrow: "MINIER.US / BRAND & ENTREPRENEURSHIP",
    title: "Tideframe Labs",
    subtitle: "One studio brand across four Apple-platform products.",
    bg: "#102e32", fg: "#e5f2eb", accent: "#9bd3bf",
    image: { path: "public/media/tideframe/mark-mono.svg", w: 300, h: 300, left: 820, top: 165 },
    metrics: [],
  },
  {
    key: "studies",
    eyebrow: "MINIER.US / RESIDENTIAL DESIGN",
    title: "Trinity Design Studies",
    subtitle: "Schematic floor plans and test fits.",
    bg: "#f3f1ea", fg: "#1f2b2c", accent: "#8b4d36",
    image: { path: "public/studies/plans/peaks-p6/peaks-p6-v1.png", w: 460, h: 360, left: 700, top: 210, bg: "#ffffff" },
    metrics: [],
  },
];

const requested = new Set(process.argv.slice(2));

for (const c of cards) {
  if (requested.size && !requested.has(c.key)) continue;
  const metricsSvg = (c.metrics || [])
    .map((m, i) => {
      const x = 64 + i * 230;
      return `<text x="${x}" y="556" font-family="sans-serif" font-size="52" font-weight="700" fill="${c.accent}">${esc(m[0])}</text><text x="${x}" y="586" font-family="sans-serif" font-size="20" fill="${c.fg}">${esc(m[1])}</text>`;
    })
    .join("");
  // Fit the title to the available width (narrower when an image sits on the right).
  const maxW = (c.image ? c.image.left - 90 : 1120) - 60;
  const titleLines = c.titleLines ?? [c.title];
  const longestTitleLine = Math.max(...titleLines.map((line) => line.length));
  const titleSize = Math.max(44, Math.min(82, Math.floor(maxW / (longestTitleLine * 0.6))));
  const titleSvg = titleLines.map((line, index) => {
    const y = 300 - (titleLines.length - 1 - index) * titleSize * 1.08;
    return `<text x="60" y="${y}" font-family="serif" font-size="${titleSize}" font-weight="700" fill="${c.fg}">${esc(line)}</text>`;
  }).join("");
  const svg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
      <rect width="1200" height="630" fill="${c.bg}"/>
      <rect x="0" y="0" width="12" height="630" fill="${c.accent}"/>
      <text x="64" y="92" font-family="sans-serif" font-size="22" font-weight="700" letter-spacing="3" fill="${c.accent}">${esc(c.eyebrow)}</text>
      ${titleSvg}
      <text x="64" y="360" font-family="sans-serif" font-size="29" fill="${c.fg}" opacity="0.92">${esc(c.subtitle)}</text>
      <text x="1136" y="596" text-anchor="end" font-family="sans-serif" font-size="22" fill="${c.fg}" opacity="0.7">minier.us</text>
      ${metricsSvg}
    </svg>`,
  );
  const layers = [{ input: svg, left: 0, top: 0 }];
  if (c.image) {
    let im = sharp(c.image.path).resize({ width: c.image.w, height: c.image.h, fit: "contain", background: c.image.bg || c.bg });
    const buf = await im.png().toBuffer();
    layers.push({ input: buf, left: c.image.left, top: c.image.top });
  }
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: c.bg } })
    .composite(layers)
    .png()
    .toFile("public/media/og/" + c.key + ".png");
  console.log("wrote public/media/og/" + c.key + ".png");
}
