// Regenerate transparent PNG/ICO variants from public/favicon.svg:
//   node scripts/generate-brand-icons.js
const fs = require('node:fs/promises');
const path = require('node:path');
const { chromium } = require('@playwright/test');

const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const PNG_FILES = { 16: 'favicon-16.png', 32: 'favicon-32.png', 192: 'logo192.png', 512: 'logo512.png' };

function encodeIco(images) {
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, png }, index) => {
    const entry = 6 + 16 * index;
    header[entry] = size;
    header[entry + 1] = size;
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(png.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += png.length;
  });
  return Buffer.concat([header, ...images.map(({ png }) => png)]);
}

async function main() {
  const svg = await fs.readFile(path.join(PUBLIC_DIR, 'favicon.svg'), 'utf8');
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    const icoImages = [];
    for (const size of [16, 24, 32, 64, 192, 512]) {
      const base64 = await page.evaluate(async ({ source, pixels }) => {
        const image = new Image();
        image.src = `data:image/svg+xml,${encodeURIComponent(source)}`;
        await image.decode();
        const canvas = document.createElement('canvas');
        canvas.width = pixels;
        canvas.height = pixels;
        const context = canvas.getContext('2d');
        context.drawImage(image, 0, 0, pixels, pixels);
        const { data } = context.getImageData(0, 0, pixels, pixels);
        let visible = 0;
        let transparent = 0;
        for (let index = 0; index < data.length; index += 4) {
          if (!data[index + 3]) { transparent += 1; continue; }
          visible += 1;
          if (data[index] !== 255 || data[index + 1] !== 255 || data[index + 2] !== 255) {
            throw new Error('Logo contains a non-white pixel');
          }
        }
        if (!visible || !transparent || data[3] !== 0 || data[data.length - 1] !== 0) {
          throw new Error('Logo must have visible artwork and a transparent background');
        }
        return canvas.toDataURL('image/png').split(',')[1];
      }, { source: svg, pixels: size });
      const png = Buffer.from(base64, 'base64');
      if (PNG_FILES[size]) await fs.writeFile(path.join(PUBLIC_DIR, PNG_FILES[size]), png);
      if (size <= 64) icoImages.push({ size, png });
    }
    await fs.writeFile(path.join(PUBLIC_DIR, 'favicon.ico'), encodeIco(icoImages));
    console.log('Generated white, transparent icons: 16/32px PNG, 16/24/32/64px ICO, and 192/512px PNG.');
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
