// Shrinks public/assets for deployment: removes files nothing references, re-encodes every
// raster as WebP capped to the size it is actually shown at, and rewrites the paths in src/.
// The untouched originals are copied to .cache/assets-original first (gitignored, never deployed).
// Run `python scripts/image-manifest.py` afterwards so next/image knows the new dimensions.
import { cp, readdir, readFile, rm, stat, writeFile, access } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const PUBLIC = path.join(ROOT, "public");
const ASSETS = path.join(PUBLIC, "assets");
const BACKUP = path.join(ROOT, ".cache", "assets-original");

// Mirrored from the old site but not used by any page.
const UNUSED = [
  "file.svg", "globe.svg", "next.svg", "vercel.svg", "window.svg",
  "assets/images/siddhas", "assets/images/inner", "assets/images/inner-banner", "assets/images/home2/feature",
  "assets/images/IYO Certification.png", "assets/images/home2/wavesatsea.png", "assets/images/home2/avaslogo.png",
  "assets/images/home2/review.png", "assets/images/home1/favicon.ico", "assets/images/home1/foo-2.png",
  "assets/images/home1/foo1.png", "assets/images/home1/how-bg.png", "assets/images/home1/star.webp",
  "assets/images/affiliations/iyo-logos-strip.png", "assets/images/affiliations/iyo-registrations.png",
];

// Longest edge and quality per image, matched in order; the last rule is the default.
const RULES = [
  [/certification-logo\.png$/, 256, 85],          // footer seal, shown at 56px
  [/Certifications\/IYT\d+\.png$/, 700, 85],       // seals, shown at most ~230px wide
  [/images\/\d\d\.png$/, 900, 82],                 // Siddha portraits, shown at most ~300px wide
  [/avaslogonew\.png$/, 1000, 90],                 // wordmark
  [/(Certificate1|iyo-certificate|iyo-school-certificate|IYT[34])\.(png|jpe?g)$/, 1600, 90], // documents with fine text
  [/./, 2000, 82],
];
const SKIP_BELOW = 40 * 1024; // favicon and other tiny files stay as they are

const exists = (p) => access(p).then(() => true, () => false);

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

if (!(await exists(BACKUP))) {
  await cp(ASSETS, path.join(BACKUP, "assets"), { recursive: true });
  for (const f of UNUSED.filter((u) => !u.includes("/"))) {
    if (await exists(path.join(PUBLIC, f))) await cp(path.join(PUBLIC, f), path.join(BACKUP, f));
  }
  console.log("originals copied to", path.relative(ROOT, BACKUP));
}

for (const u of UNUSED) await rm(path.join(PUBLIC, u), { recursive: true, force: true });

const renamed = new Map(); // "/assets/.../x.png" -> "/assets/.../x.webp"
let before = 0, after = 0;
for await (const file of walk(ASSETS)) {
  if (!/\.(png|jpe?g|webp)$/i.test(file)) continue;
  const size = (await stat(file)).size;
  if (size < SKIP_BELOW) continue;
  const rel = "/" + path.relative(PUBLIC, file).split(path.sep).join("/");
  const [, edge, quality] = RULES.find(([re]) => re.test(rel));
  const out = file.replace(/\.(png|jpe?g|webp)$/i, ".webp");
  const buf = await sharp(file)
    .resize({ width: edge, height: edge, fit: "inside", withoutEnlargement: true })
    .webp({ quality, effort: 6 })
    .toBuffer();
  await writeFile(out, buf);
  if (out !== file) await rm(file);
  before += size;
  after += buf.length;
  if (out !== file) renamed.set(rel, rel.replace(/\.(png|jpe?g)$/i, ".webp"));
}

// Point the source at the new files. Siddha portraits are addressed by a template string.
for await (const file of walk(path.join(ROOT, "src"))) {
  if (!/\.(tsx?|css)$/.test(file) || file.endsWith("image-manifest.json")) continue;
  let text = await readFile(file, "utf8");
  const original = text;
  for (const [from, to] of renamed) text = text.split(from).join(to);
  text = text.replace('padStart(2, "0")}.png`', 'padStart(2, "0")}.webp`');
  if (text !== original) await writeFile(file, text);
}

// Open Graph card at the size the platforms ask for, instead of the full hero source.
const og = path.join(ASSETS, "images", "og.jpg");
const ogSource = (await exists(path.join(ASSETS, "images", "Slider1.webp")))
  ? path.join(BACKUP, "assets", "images", "Slider1.png")
  : null;
if (ogSource) await sharp(ogSource).resize(1200, 630, { fit: "cover" }).jpeg({ quality: 80, mozjpeg: true }).toFile(og);

const mb = (n) => (n / 1048576).toFixed(1) + " MB";
console.log(`${renamed.size} files re-encoded: ${mb(before)} -> ${mb(after)}`);
