#!/usr/bin/env node
/**
 * Prepares the announcement photographs for email and for the site.
 *
 * Tooling, not part of the site build. Run when the photographs change.
 * Run: node scripts/build-email-photos.mjs
 *
 * WHY THIS EXISTS AT ALL, WHEN build-email-logos.mjs IS RIGHT THERE. Different
 * problem. That script composites six flat marks onto their grounds and
 * quantises them to a palette, which is the correct treatment for artwork with
 * eight colours in it and the wrong one for a photograph of an aurora: a
 * palette PNG of a night sky bands into visible steps, and the file is larger
 * than the JPEG would have been. Photographs get a different pipeline, so they
 * get a different script rather than a third branch inside that one.
 *
 * WHAT COMES OUT, AND WHY TWO OF EVERYTHING.
 *
 *   email/   536px wide, JPEG, quality 78. 536 is the email card's usable
 *            width: 600 minus 32px of padding each side. Written at 1x and not
 *            2x, unlike the logos. A 2x photograph is four times the pixels and
 *            these are going to roughly 780 inboxes at once; the logos can
 *            afford 2x because they quantise to a few kilobytes each and a
 *            photograph does not. The cost is softness on a retina phone, which
 *            is the right thing to spend here.
 *   site/    1120px wide, JPEG and WebP. The page is a permanent record and is
 *            read on a desktop, where 536 would be visibly soft. WebP for the
 *            browsers that take it, JPEG behind it, which is what next/image
 *            would do anyway but these are plain <img> in an email-shaped
 *            layout and it is cheaper to do it here once.
 *
 * ASPECT RATIO IS FORCED TO 3:2 AND THE CROP IS NOT AUTOMATIC. sharp's
 * attention strategy crops to whatever it finds busiest, which on a photograph
 * of a dark sky is the one lit building in the corner. Every crop below is
 * stated, and where the subject is not centred the gravity says where it is.
 * A wrong crop here is a photograph of somebody's nursery with the nursery cut
 * off, so this is worth the eleven lines it costs.
 *
 * CREDITS ARE DATA, NOT DECORATION. Two of these are signed in the corner by
 * the photographer and one is credited in its filename. `credit` below is what
 * the site prints under the image and what the email's alt text carries, and it
 * is not optional on those three. See the note on each.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";

// sharp arrives as a transitive dependency of next, so a bare specifier will
// not resolve. Asked for through next, as build-email-logos.mjs does.
const require = createRequire(import.meta.url);
const sharp = require(require.resolve("sharp", { paths: [require.resolve("next/package.json")] }));

const ROOT = new URL("..", import.meta.url).pathname;
const SRC = join(ROOT, "assets", "photos");
const OUT_EMAIL = join(ROOT, "public", "images", "email");
const OUT_SITE = join(ROOT, "public", "images", "builds");

/** The email card's usable width: 600 minus 32px padding each side. */
const EMAIL_W = 536;
/** The site's container. */
const SITE_W = 1120;
/** Every photograph is cropped to this. See the note at the top. */
const RATIO = 3 / 2;

/* The three chosen organisations, one photograph each, plus the spares.
 *
 * `use: true` is the one that ships. The rest are kept here rather than deleted
 * because the choice between two photographs of the same nursery is a judgement
 * someone should make by looking at them at the size they will be seen, not at
 * a filename. `--all` builds them for exactly that; see SELECTED below.
 *
 * `gravity` only where centre is wrong. sharp defaults to centre and that is
 * correct for most of these.
 */
const PHOTOS = [
  /* TĀHUNA GLENORCHY DARK SKY SANCTUARY.
   *
   * The aurora is the one that carries the section, and it is the reason this
   * script forces a crop rather than accepting 1920x1286: at 3:2 the frame
   * keeps the pink column and the ridgeline and loses the empty foreground
   * water, which at 536px wide is a band of near-black doing nothing.
   *
   * SIGNED IN THE FRAME. Corrine Davis's signature sits bottom right on the
   * Glenorchy shed photograph and the credit below is hers on both, which is
   * the arrangement her signature implies. Do not crop a signature out to make
   * a frame work: recrop or use another photograph. */
  {
    out: "dark-sky-aurora",
    src: "Davis_Corrine_Glenorchy-Water-Front-1920x1286.jpg",
    alt: "An aurora over the mountains at the head of Lake Whakatipu, pink columns rising into a green sky",
    credit: "Corrine Davis",
    gravity: "north", // the aurora is in the top two thirds; centre loses its head
    use: true,
  },
  {
    out: "dark-sky-milky-way",
    src: "glenorchy-dark-skies-gallery-03.jpg",
    alt: "The Milky Way over Lake Whakatipu, reflected in still water",
  },
  {
    out: "dark-sky-glenorchy-shed",
    src: "milky-way-024.jpg",
    alt: "The Glenorchy wharf shed lit under the Milky Way, with snow on the peaks behind",
    credit: "Corrine Davis",
  },

  /* WHAKATIPU REFORESTATION TRUST.
   *
   * The volunteers potting up is the one that ships. The nursery beds are the
   * better photograph and the wrong one for this: the section is about years of
   * records kept by people, and a frame with nobody in it illustrates the
   * plants rather than the work. The brand guide asks for real places and
   * real people, and this is the photograph that has both.
   *
   * banner-05 is 1920x750, which is a website banner and not a 3:2 frame. It
   * crops to 3:2 by taking the middle, which works because the beds run the
   * full width. It is a spare, so this matters less than it would if it shipped. */
  {
    out: "reforestation-volunteers",
    src: "R52_8383-1.jpg",
    alt: "Volunteers potting up seedlings at the Jean Malpas nursery, in low winter sun",
    use: true,
  },
  {
    out: "reforestation-nursery",
    src: "banner-05.jpg",
    alt: "Rows of native seedlings in the beds at the Jean Malpas nursery",
  },
  {
    out: "reforestation-planting",
    src: "IMG_9052-2048x1536.jpg",
    alt: "Flax and cabbage trees on a replanted hillside, with cloud down on the range behind",
  },
  /* CREDITED IN ITS FILENAME, which is the only record of it we have, so the
   * credit is carried here before the filename is lost to a rename. */
  {
    out: "reforestation-marsh-crake",
    src: "5.-Marsh-Crake-Shotover.-Photo-credit-Audrey-Austin-2048x1365.jpg",
    alt: "A marsh crake wading through weed in a wetland on the Shotover",
    credit: "Audrey Austin",
  },

  /* QUEENSTOWN MOUNTAIN BIKE CLUB.
   *
   * Three riders on the ridgeline above the lake at sunrise. The section is
   * about auditing a hundred kilometres of trail, and this is the only frame
   * that shows the scale of what gets audited.
   *
   * The forest trail is 3024x4032, portrait, and crops to 3:2 badly whichever
   * way it goes: landscape 3:2 out of a portrait frame throws away half the
   * picture. It is built as a spare and it is not the one to ship. */
  {
    out: "mtb-ridgeline",
    src: "785837452_929425526305828_3952477979990015680_n.jpeg",
    alt: "Three mountain bikers on a tussock ridgeline above Lake Whakatipu at sunrise",
    use: true,
  },
  {
    out: "mtb-trail",
    src: "786030674_18351567439217583_7742938609854745050_n.jpg",
    alt: "A newly cut trail climbing through pines, with the range visible through the trees",
  },

  /* THE SHOWCASE HUI REMINDER. The work itself rather than scenery, from the
   * teams' own folders, 13 November. The berm beats the app screenshot, which
   * crops badly from portrait and shows a volunteer's name. */
  {
    out: "reminder-dark-sky",
    src: "dark-sky-readings-milky-way.jpeg",
    alt: "A volunteer holding two sky meters up under the Milky Way, mountains dark on the horizon",
    credit: "Corrine Davis", // best guess, not confirmed
    use: "reminder",
  },
  {
    out: "reminder-reforestation",
    src: "wrt-dashboard-overview.png",
    alt: "The trust's new planting history, showing 140,068 recorded plants across 38 sites and 95 species",
    gravity: "west", // keeps the headline figure and the sidebar
    use: "reminder",
  },
  {
    out: "reminder-mtb",
    src: "mtb-berm-check.jpg",
    alt: "A club member in a pink helmet checking a berm on a forest trail with a phone",
    use: "reminder",
  },
  {
    out: "reminder-team",
    src: "team-at-the-screens.jpeg",
    alt: "A software engineer talking it through with two people from the organisation, at a desk of screens",
    use: "reminder",
  },
];

/* Only the three that ship, unless asked for all of them.
 *
 * `--all` builds the spares too, which is what you want when choosing between
 * two photographs of the same nursery: they land in public/images and can be
 * looked at in a browser at the size they would be seen. What you do not want
 * is six unused photographs deployed to production and served on a public URL
 * forever because nobody remembered to delete them. So the default is the three
 * in the email, and the spares are an explicit ask.
 *
 * Run: node scripts/build-email-photos.mjs --all */
const ALL = process.argv.includes("--all");
const SELECTED = ALL ? PHOTOS : PHOTOS.filter((p) => p.use);

const built = [];

for (const photo of SELECTED) {
  const input = join(SRC, photo.src);
  const position = photo.gravity ?? "centre";

  /** One size, cropped to 3:2 and re-encoded. */
  async function render(width, format) {
    const pipeline = sharp(input)
      .resize({
        width,
        height: Math.round(width / RATIO),
        fit: "cover",
        position,
        withoutEnlargement: true,
      })
      // Strips EXIF, which on these runs to camera serial numbers and, on two
      // of them, GPS coordinates. A photograph of a wetland where a threatened
      // bird was found should not carry that wetland's location into eight
      // hundred inboxes.
      .rotate();

    return format === "webp"
      ? pipeline.webp({ quality: 80, effort: 6 }).toBuffer({ resolveWithObject: true })
      : pipeline
          // 4:4:4 rather than the default 4:2:0. These are dark frames with
          // saturated colour in them, and chroma subsampling is what turns the
          // pink of an aurora into blocks.
          .jpeg({ quality: format === "email" ? 78 : 82, chromaSubsampling: "4:4:4", mozjpeg: true })
          .toBuffer({ resolveWithObject: true });
  }

  mkdirSync(OUT_EMAIL, { recursive: true });
  mkdirSync(OUT_SITE, { recursive: true });

  const email = await render(EMAIL_W, "email");
  writeFileSync(join(OUT_EMAIL, `${photo.out}.jpg`), email.data);

  const siteJpeg = await render(SITE_W, "site");
  const siteWebp = await render(SITE_W, "webp");
  writeFileSync(join(OUT_SITE, `${photo.out}.jpg`), siteJpeg.data);
  writeFileSync(join(OUT_SITE, `${photo.out}.webp`), siteWebp.data);

  built.push({
    name: photo.out,
    // true is the announcement; a string names another email.
    use: photo.use === true ? "announcement" : photo.use,
    w: email.info.width,
    h: email.info.height,
    emailKb: email.data.length / 1024,
    siteKb: siteWebp.data.length / 1024,
  });
}

console.log(`Wrote ${built.length} photograph(s)${ALL ? ", including the spares" : ""} to:`);
console.log(`  ${OUT_EMAIL}   (${EMAIL_W}px JPEG)`);
console.log(`  ${OUT_SITE}   (${SITE_W}px JPEG and WebP)\n`);
console.log("For the EmailImage entries:\n");
for (const b of built) {
  console.log(
    `  ${(b.use ?? "").padEnd(13)} ${b.name.padEnd(28)} w: ${b.w}, h: ${b.h}   email ${b.emailKb.toFixed(0)}KB, site ${b.siteKb.toFixed(0)}KB`,
  );
}
if (!ALL) console.log("\nPass --all to build the spares as well.");

/* A ceiling, not a guideline. Gmail clips a message at 102KB of HTML, which
 * this cannot breach because images are fetched rather than embedded, but a
 * reader on a phone in Glenorchy is on the end of a rural connection and three
 * photographs are the whole weight of this email. 300KB is about two seconds on
 * a bad 4G connection, which is the point at which images start arriving after
 * the reader has finished reading. */
/* THE 2026 WRAP-UP, from the full-size originals in ../QRC 2 (copied into
 * assets/photos as qrc-<file>.jpg; see ../QRC/catalogue.md for what each shows).
 *
 * Email at 2x and q86 with full chroma, no sharpening: lower settings and
 * sharpening both read as soft or crunchy on faces this small. q86 is
 * indistinguishable from q95 at 2x zoom and about half the weight. */
const QRC = "Jade Lillian Creative";
const WRAP_EMAIL = [
  { out: "wrap-hero", src: "qrc-025A0557.jpg", w: 600, ratio: 3 / 2 },
  { out: "wrap-dark-sky-team", src: "qrc-025A0088.jpg", w: EMAIL_W, ratio: 3 / 2 },
  // The montage: three squares in one row.
  { out: "wrap-montage-presenters", src: "qrc-025A0134.jpg", w: 172, ratio: 1 },
  { out: "wrap-montage-applause", src: "qrc-025A0540.jpg", w: 172, ratio: 1 },
  { out: "wrap-montage-terrace", src: "qrc-025A0662.jpg", w: 172, ratio: 1 },
];
for (const p of WRAP_EMAIL) {
  const h = Math.round(p.w / p.ratio);
  const out = await sharp(join(SRC, p.src))
    .rotate()
    .resize({ width: p.w * 2, height: h * 2, fit: "cover", position: "centre" })
    .jpeg({ quality: 86, mozjpeg: true, chromaSubsampling: "4:4:4" })
    .toBuffer();
  writeFileSync(join(OUT_EMAIL, `${p.out}.jpg`), out);
  built.push({ name: p.out, use: "wrap-up", w: p.w, h, emailKb: out.length / 1024, siteKb: 0 });
}

/* The video poster, with a play button baked in: email cannot play video and a
 * CSS overlay does not survive Outlook or Gmail. 16:9, at 2x. */
{
  const w = EMAIL_W;
  const h = Math.round((w * 9) / 16);
  const r = 34;
  const play = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w * 2}" height="${h * 2}" viewBox="0 0 ${w} ${h}">
      <circle cx="${w / 2}" cy="${h / 2}" r="${r}" fill="#14211A" fill-opacity="0.88"/>
      <polygon points="${w / 2 - 10},${h / 2 - 15} ${w / 2 - 10},${h / 2 + 15} ${w / 2 + 16},${h / 2}" fill="#F3EFE3"/>
    </svg>`,
  );
  const poster = await sharp(join(ROOT, "public", "video", "promo-poster.jpg"))
    .resize({ width: w * 2, height: h * 2, fit: "cover" })
    .composite([{ input: play }])
    .jpeg({ quality: 86, mozjpeg: true, chromaSubsampling: "4:4:4" })
    .toBuffer();
  writeFileSync(join(OUT_EMAIL, "promo-poster-play.jpg"), poster);
  built.push({ name: "promo-poster-play", use: "wrap-up", w, h, emailKb: poster.length / 1024, siteKb: 0 });
}

/* The site gallery at /showcase-hui. 2400px 3:2 JPEGs at q90, big enough for
 * the full-screen viewer; next/image re-encodes them as AVIF/WebP at q90, so
 * keep the source near lossless. Order here is the order on the page. */
const GALLERY = [
  "025A0557", "025A0088", "025A0289", "025A0223", "025A0134", "025A0022",
  "025A0540", "025A0662", "025A0574", "025A9634", "025A9822", "025A0598",
];
const OUT_GALLERY = join(ROOT, "public", "images", "showcase-hui");
mkdirSync(OUT_GALLERY, { recursive: true });
let galleryKb = 0;
for (const file of GALLERY) {
  const out = await sharp(join(SRC, `qrc-${file}.jpg`))
    .rotate()
    .resize({ width: 2400, height: Math.round(2400 / RATIO), fit: "cover" })
    .jpeg({ quality: 90, mozjpeg: true, chromaSubsampling: "4:4:4" })
    .toBuffer();
  writeFileSync(join(OUT_GALLERY, `${file}.jpg`), out);
  galleryKb += out.length / 1024;
}

console.log(`\nWrap-up (email at 2x, credit ${QRC}):`);
for (const b of built.filter((b) => b.use === "wrap-up")) {
  console.log(`  ${b.name.padEnd(28)} w: ${b.w}, h: ${b.h}   email ${b.emailKb.toFixed(0)}KB`);
}
console.log(`Gallery: ${GALLERY.length} photographs, ${galleryKb.toFixed(0)}KB, in ${OUT_GALLERY}\n`);

for (const use of new Set(built.map((b) => b.use).filter(Boolean))) {
  const total = built.filter((b) => b.use === use).reduce((sum, b) => sum + b.emailKb, 0);
  // The wrap-up runs at 2x and q86 by choice; quality won over weight there.
  const ceiling = use === "wrap-up" ? 600 : 300;
  if (total > ceiling) {
    throw new Error(
      `The ${use} photographs come to ${total.toFixed(0)}KB, over the ${ceiling}KB ceiling. Drop the quality or crop tighter.`,
    );
  }
}
