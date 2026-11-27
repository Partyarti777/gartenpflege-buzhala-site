/* Erzeugt die fehlenden WebP-Varianten fuer das About-Bild.
   Gleiche Parameter wie scripts/convert-to-webp.js (Q75, effort 4). */
const path = require('path');
const fs = require('fs');
const sharp = require(path.join(__dirname, '..', 'node_modules', 'sharp'));

const IMG = path.join(__dirname, '..', 'images');
const JOBS = [
  ['garten-buzhala-formschnitt.jpg', 'garten-buzhala-formschnitt.webp'],
  ['garten-buzhala-formschnitt-540.jpg', 'garten-buzhala-formschnitt-540.webp'],
];

(async () => {
  for (const [src, dst] of JOBS) {
    const s = path.join(IMG, src);
    const d = path.join(IMG, dst);
    if (!fs.existsSync(s)) { console.log('SKIP (fehlt):', src); continue; }
    const before = fs.statSync(s).size;
    const meta = await sharp(s).metadata();
    await sharp(s).webp({ quality: 75, effort: 4 }).toFile(d);
    const after = fs.statSync(d).size;
    const m2 = await sharp(d).metadata();
    console.log(
      `${dst}  ${meta.width}x${meta.height} -> ${m2.width}x${m2.height}  ` +
      `${(before / 1024).toFixed(0)} KB -> ${(after / 1024).toFixed(0)} KB ` +
      `(-${Math.round((1 - after / before) * 100)}%)`
    );
  }
})().catch((e) => { console.error('ERR', e.message); process.exit(1); });
