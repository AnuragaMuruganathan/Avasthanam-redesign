// Crawls the live avasthanam.com pages, downloads every referenced /assets file into
// public/assets (original paths preserved) and caches each page's HTML in .cache/pages
// so content can be extracted offline.
import { mkdir, writeFile, access } from "node:fs/promises";
import path from "node:path";

const ORIGIN = "https://avasthanam.com/";
const ROOT = path.resolve(import.meta.dirname, "..");
const PUBLIC = path.join(ROOT, "public");
const CACHE = path.join(ROOT, ".cache", "pages");
const UA = { "User-Agent": "Mozilla/5.0 (asset-mirror)" };

const PAGES = [
  "index.php", "about-us.php", "ourteachers.php", "spiritual-counselling.php", "blog.php",
  "FAQs.php", "contact.php", "terms-and-condition.php", "privacy-policy.php", "affilations.php",
  "18-siddhas.php", "kundalini-retreat.php", "3-k-kundalini-workshop-in-bali.php",
  "vipassana-retreat.php", "spiritual-retreat.php", "kriya-yoga-retreat.php",
  "kundalini-yoga-teacher-training.php", "yttc.php", "kriya-yoga-initiation.php",
  "online-yoga-classes.php", "100-hours-kundalini-yoga-teacher-training-in-bali.php",
  "200-hours-kundalini-yoga-teacher-training-in-bali.php",
  "500-hours-kundalini-yoga-teacher-training-in-bali.php",
  "100-hrs-yoga-teacher-training-in-bali-indonesia.php",
  "200-hours-yoga-teacher-training-in-bali.php", "300-hours-yoga-teacher-training-in-bali.php",
  "yoga-retreat-in-bali-blog.php", "kundalini-yoga-retreat.php",
  "awaken-your-inner-power-3k-kundalini-workshop-bali.php",
  "silence-as-medicine-vipassana-retreats-heal-mind-body-soul.php",
  "spiritual-and-yoga-blog.php", "10-days-kundalini-workshop-bali.php",
];
const CSS = ["assets/css/style.css"];

const ASSET_RE =
  /(?:https?:\/\/(?:www\.)?avasthanam\.com\/|\/)?(assets\/+[^"'()\s>?#]+?\.(?:png|jpe?g|webp|gif|svg|avif|pdf|mp4|webm|ico))/gi;

const found = new Set();

async function get(url) {
  const res = await fetch(url, { headers: UA });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res;
}

for (const page of [...PAGES, ...CSS]) {
  try {
    const html = await (await get(ORIGIN + page)).text();
    if (page.endsWith(".php")) {
      await mkdir(CACHE, { recursive: true });
      await writeFile(path.join(CACHE, page.replace(/\.php$/, ".html")), html);
    }
    for (const m of html.matchAll(ASSET_RE)) {
      let p = m[1].replace(/\/+/g, "/");
      // CSS url()s are relative to assets/css/
      if (page.startsWith("assets/css")) p = p.replace(/^assets\/css\/\.\.\//, "assets/");
      found.add(decodeURIComponent(p));
    }
    console.log("page ok", page);
  } catch (e) {
    console.warn("page FAIL", page, e.message);
  }
}

// Explicit extras referenced only via JS or known from the inventory
["assets/images/Slider1.png", "assets/images/Slider2.png", "assets/images/Slider3.png",
 "assets/images/18-Siddha-Grid.png", "assets/images/certification.pdf"].forEach((a) => found.add(a));

let ok = 0, fail = 0, skip = 0;
const list = [...found].filter((p) => !p.startsWith("assets/css") && !p.startsWith("assets/js"));
await Promise.all(
  Array.from({ length: 8 }, async (_, w) => {
    for (let i = w; i < list.length; i += 8) {
      const rel = list[i];
      const dest = path.join(PUBLIC, rel);
      try {
        await access(dest);
        skip++;
        continue;
      } catch {}
      try {
        const buf = Buffer.from(await (await get(ORIGIN + encodeURI(rel))).arrayBuffer());
        await mkdir(path.dirname(dest), { recursive: true });
        await writeFile(dest, buf);
        ok++;
      } catch (e) {
        fail++;
        console.warn("asset FAIL", rel, e.message);
      }
    }
  }),
);
console.log(`assets: ${ok} downloaded, ${skip} existing, ${fail} failed, ${list.length} total`);
