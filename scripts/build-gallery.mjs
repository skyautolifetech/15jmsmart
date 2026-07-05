// Scans public/photos/*.jpg and writes app/lib/photos.json (dimensions +
// EXIF capture date + month grouping). Re-run after adding/removing photos:
//   npm run gallery
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dir = join(root, "public", "photos");

function dimensions(buf) {
  let i = 2;
  while (i < buf.length) {
    if (buf[i] !== 0xff) { i++; continue; }
    const m = buf[i + 1];
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
      return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
    }
    if (m === 0xd8 || (m >= 0xd0 && m <= 0xd9)) { i += 2; continue; }
    i += 2 + buf.readUInt16BE(i + 2);
  }
  return { w: 0, h: 0 };
}

function exifDate(buf) {
  const s = buf.toString("latin1", 0, Math.min(buf.length, 200000));
  const m = s.match(/(20\d\d):(\d\d):(\d\d) \d\d:\d\d:\d\d/);
  return m ? `${m[1]}-${m[2]}-${m[3]}` : null;
}

const monthName = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const files = readdirSync(dir).filter((f) => /\.jpe?g$/i.test(f)).sort();
let items = files.map((f) => {
  const buf = readFileSync(join(dir, f));
  const { w, h } = dimensions(buf);
  return { src: `/photos/${f}`, w, h, date: exifDate(buf) };
});

items.sort((a, b) => (a.date || "9999").localeCompare(b.date || "9999"));

const monthsMap = new Map();
items.forEach((it, idx) => {
  it.id = idx + 1;
  const key = it.date ? it.date.slice(0, 7) : "undated";
  const label = it.date ? `${monthName[+it.date.slice(5, 7)]} ${it.date.slice(0, 4)}` : "Undated";
  it.month = key;
  it.monthLabel = label;
  if (!monthsMap.has(key)) monthsMap.set(key, { key, label, count: 0 });
  monthsMap.get(key).count++;
});

const months = [...monthsMap.values()].sort((a, b) => a.key.localeCompare(b.key));
const dated = items.filter((i) => i.date).map((i) => i.date);

writeFileSync(
  join(root, "app", "lib", "photos.json"),
  JSON.stringify(
    {
      count: items.length,
      withDate: dated.length,
      range: dated.length ? { start: dated[0], end: dated[dated.length - 1] } : null,
      months,
      photos: items,
    },
    null,
    2
  )
);
console.log(`photos.json: ${items.length} photos, ${dated.length} dated, ${months.length} months`);
