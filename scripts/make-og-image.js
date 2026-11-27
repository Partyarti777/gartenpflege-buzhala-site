/* Erzeugt die 1200x630-JPG-Social-Preview aus og-image.svg.
   Facebook/WhatsApp koennen kein SVG als og:image verwenden. */
const path = require('path');
const fs = require('fs');
const sharp = require(path.join(__dirname, '..', 'node_modules', 'sharp'));

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'og-image.svg');
const DST = path.join(ROOT, 'og-image-1200x630.jpg');

(async () => {
  if (!fs.existsSync(SRC)) { console.log('SKIP: og-image.svg fehlt'); return; }
  const buf = await sharp(SRC, { density: 144 })
    .resize(1200, 630, { fit: 'cover', position: 'centre' })
    .flatten({ background: '#0e442c' })
    .jpeg({ quality: 88, mozjpeg: true })
    .toBuffer();
  fs.writeFileSync(DST, buf);
  const m = await sharp(DST).metadata();
  console.log(`og-image-1200x630.jpg  ${m.width}x${m.height}  ${(buf.length / 1024).toFixed(0)} KB`);
})().catch((e) => { console.error('ERR', e.message); process.exit(1); });
