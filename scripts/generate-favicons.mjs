import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const GOLDEN_FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <!-- Deep Bronze Leather Radiant Gradient from User Palette -->
    <linearGradient id="goldSurface" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#573c22" />
      <stop offset="30%" stop-color="#48331e" />
      <stop offset="70%" stop-color="#3b2c1c" />
      <stop offset="100%" stop-color="#2a2117" />
    </linearGradient>

    <!-- Bevel highlight for luxury depth -->
    <linearGradient id="goldBevel" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#8a6137" stop-opacity="0.85" />
      <stop offset="100%" stop-color="#1c140d" stop-opacity="0.65" />
    </linearGradient>

    <!-- Glyph Drop Shadow -->
    <filter id="glyphShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="5" stdDeviation="6" flood-color="#000000" flood-opacity="0.65" />
    </filter>
  </defs>

  <!-- Square Base with elegant rounded corners (matching the square Kaaf logo badge) -->
  <rect width="512" height="512" rx="96" fill="url(#goldSurface)" />

  <!-- Inner Bronze Luxury Bevel Border -->
  <rect x="18" y="18" width="476" height="476" rx="80" fill="none" stroke="url(#goldBevel)" stroke-width="6" />

  <!-- Arabic Qaf Calligraphy Glyph in Luminous Luxury Ivory Cream with depth -->
  <path d="M 355.3 76 L 334.8 105.2 L 365.6 132.2 L 384.5 104.1 L 385 101.9 Z M 300.7 79.3 L 285.7 100.8 L 280.8 109 L 311.1 135.5 L 329.9 107.4 L 330.5 105.2 Z M 333.5 193.3 L 323.6 195.5 L 319.3 197.6 L 311.6 203.1 L 302.1 213.2 L 293.4 225.7 L 283.5 245.4 L 277 265 L 273.7 281.4 L 273.7 287.4 L 273.2 287.9 L 273.7 296.1 L 274.8 299.9 L 278.1 305.4 L 285.5 312.7 L 295.8 318.7 L 303.5 321.5 L 320.4 324.2 L 366.7 324.2 L 368.1 329.4 L 368.1 336.5 L 359.1 345.5 L 353.1 350.4 L 342.7 358 L 334.5 362.9 L 322 369.5 L 307.3 375.5 L 287.1 381.5 L 261.5 385.8 L 247.8 386.4 L 247.3 386.9 L 227.1 386.9 L 226.5 386.4 L 218.9 386.4 L 203.6 384.2 L 188.9 380.4 L 179.6 376.5 L 166 367.8 L 157 358.8 L 153.2 353.9 L 150.5 349.5 L 145.5 338.6 L 142.3 326.1 L 141.7 316.3 L 141.2 315.7 L 141.2 304.3 L 141.7 303.7 L 141.2 302.1 L 141.7 301.5 L 141.7 292.3 L 142.3 291.7 L 142.8 281.9 L 145.5 266.1 L 148.3 255.7 L 148 254.4 L 144.7 253.3 L 132.5 278.1 L 126.5 295.5 L 121 321.2 L 120.5 329.9 L 119.9 330.5 L 119.4 349 L 119.9 349.5 L 120.5 361 L 122.1 369.7 L 128.6 388.8 L 136.8 401.4 L 146.4 411.5 L 155.1 418 L 168.2 425.1 L 179.6 429.5 L 194.4 433.3 L 205.3 434.9 L 223.8 435.5 L 224.4 436 L 246.2 435.5 L 246.7 434.9 L 254.4 434.9 L 254.9 434.4 L 266.9 433.3 L 282.7 430 L 306.2 422.9 L 317.1 418.5 L 334.5 409.8 L 347.6 401.6 L 356.4 395.1 L 366.2 386.9 L 374.6 378.5 L 380.6 366.5 L 386.6 351.2 L 390.5 337.5 L 392.1 328.8 L 392.1 324.5 L 392.6 323.9 L 392.6 294.5 L 392.1 293.9 L 392.1 286.3 L 391.5 285.7 L 391 276.5 L 388.3 259.5 L 385 246.5 L 379.5 230.1 L 375.2 220.8 L 367.5 209.4 L 360.7 202.5 L 351.5 196.5 L 342.2 193.8 Z M 319.5 236.1 L 325.3 235.8 L 333.5 238.5 L 338.9 242.4 L 347.4 250.8 L 352.3 257.9 L 356.6 266.6 L 359.4 275.9 L 359.1 279.5 L 331.3 279.5 L 330.7 278.9 L 325.3 278.9 L 318.2 277.8 L 308.9 275.1 L 304.5 272.9 L 301.3 270.7 L 296.6 266.1 L 293.9 260.1 L 293.9 253.5 L 296.1 249.2 L 299.1 245.6 L 306.7 240.2 L 314.4 236.9 Z" fill="#f5ebd7" fill-rule="evenodd" filter="url(#glyphShadow)" />
</svg>`;

// Round icon variant for Android ic_launcher_round
const GOLDEN_FAVICON_ROUND_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <radialGradient id="goldSurfaceRound" cx="35%" cy="25%" r="80%">
      <stop offset="0%" stop-color="#573c22" />
      <stop offset="30%" stop-color="#48331e" />
      <stop offset="70%" stop-color="#3b2c1c" />
      <stop offset="100%" stop-color="#2a2117" />
    </radialGradient>
    <linearGradient id="goldBevelRound" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#8a6137" stop-opacity="0.85" />
      <stop offset="100%" stop-color="#1c140d" stop-opacity="0.65" />
    </linearGradient>
    <filter id="glyphShadowRound" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="5" stdDeviation="6" flood-color="#000000" flood-opacity="0.65" />
    </filter>
  </defs>

  <!-- Circular Base -->
  <circle cx="256" cy="256" r="248" fill="url(#goldSurfaceRound)" />
  <circle cx="256" cy="256" r="236" fill="none" stroke="url(#goldBevelRound)" stroke-width="6" />

  <!-- Arabic Qaf Calligraphy Glyph in Luminous Luxury Ivory Cream -->
  <path d="M 355.3 76 L 334.8 105.2 L 365.6 132.2 L 384.5 104.1 L 385 101.9 Z M 300.7 79.3 L 285.7 100.8 L 280.8 109 L 311.1 135.5 L 329.9 107.4 L 330.5 105.2 Z M 333.5 193.3 L 323.6 195.5 L 319.3 197.6 L 311.6 203.1 L 302.1 213.2 L 293.4 225.7 L 283.5 245.4 L 277 265 L 273.7 281.4 L 273.7 287.4 L 273.2 287.9 L 273.7 296.1 L 274.8 299.9 L 278.1 305.4 L 285.5 312.7 L 295.8 318.7 L 303.5 321.5 L 320.4 324.2 L 366.7 324.2 L 368.1 329.4 L 368.1 336.5 L 359.1 345.5 L 353.1 350.4 L 342.7 358 L 334.5 362.9 L 322 369.5 L 307.3 375.5 L 287.1 381.5 L 261.5 385.8 L 247.8 386.4 L 247.3 386.9 L 227.1 386.9 L 226.5 386.4 L 218.9 386.4 L 203.6 384.2 L 188.9 380.4 L 179.6 376.5 L 166 367.8 L 157 358.8 L 153.2 353.9 L 150.5 349.5 L 145.5 338.6 L 142.3 326.1 L 141.7 316.3 L 141.2 315.7 L 141.2 304.3 L 141.7 303.7 L 141.2 302.1 L 141.7 301.5 L 141.7 292.3 L 142.3 291.7 L 142.8 281.9 L 145.5 266.1 L 148.3 255.7 L 148 254.4 L 144.7 253.3 L 132.5 278.1 L 126.5 295.5 L 121 321.2 L 120.5 329.9 L 119.9 330.5 L 119.4 349 L 119.9 349.5 L 120.5 361 L 122.1 369.7 L 128.6 388.8 L 136.8 401.4 L 146.4 411.5 L 155.1 418 L 168.2 425.1 L 179.6 429.5 L 194.4 433.3 L 205.3 434.9 L 223.8 435.5 L 224.4 436 L 246.2 435.5 L 246.7 434.9 L 254.4 434.9 L 254.9 434.4 L 266.9 433.3 L 282.7 430 L 306.2 422.9 L 317.1 418.5 L 334.5 409.8 L 347.6 401.6 L 356.4 395.1 L 366.2 386.9 L 374.6 378.5 L 380.6 366.5 L 386.6 351.2 L 390.5 337.5 L 392.1 328.8 L 392.1 324.5 L 392.6 323.9 L 392.6 294.5 L 392.1 293.9 L 392.1 286.3 L 391.5 285.7 L 391 276.5 L 388.3 259.5 L 385 246.5 L 379.5 230.1 L 375.2 220.8 L 367.5 209.4 L 360.7 202.5 L 351.5 196.5 L 342.2 193.8 Z M 319.5 236.1 L 325.3 235.8 L 333.5 238.5 L 338.9 242.4 L 347.4 250.8 L 352.3 257.9 L 356.6 266.6 L 359.4 275.9 L 359.1 279.5 L 331.3 279.5 L 330.7 278.9 L 325.3 278.9 L 318.2 277.8 L 308.9 275.1 L 304.5 272.9 L 301.3 270.7 L 296.6 266.1 L 293.9 260.1 L 293.9 253.5 L 296.1 249.2 L 299.1 245.6 L 306.7 240.2 L 314.4 236.9 Z" fill="#f5ebd7" fill-rule="evenodd" filter="url(#glyphShadowRound)" />
</svg>`;

/**
 * Creates an ICO file buffer containing PNG images of specified sizes.
 */
function createIco(pngBuffers) {
  // pngBuffers: array of { width, height, buffer }
  const count = pngBuffers.length;
  const headerSize = 6;
  const dirEntrySize = 16;
  let currentOffset = headerSize + count * dirEntrySize;

  const header = Buffer.alloc(headerSize);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type 1 = ICO
  header.writeUInt16LE(count, 4); // count of images

  const entries = [];
  for (const item of pngBuffers) {
    const entry = Buffer.alloc(dirEntrySize);
    entry.writeUInt8(item.width >= 256 ? 0 : item.width, 0);
    entry.writeUInt8(item.height >= 256 ? 0 : item.height, 1);
    entry.writeUInt8(0, 2); // color palette (0 = no palette)
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // color planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(item.buffer.length, 8); // image size
    entry.writeUInt32LE(currentOffset, 12); // offset
    currentOffset += item.buffer.length;
    entries.push(entry);
  }

  return Buffer.concat([header, ...entries, ...pngBuffers.map(p => p.buffer)]);
}

async function main() {
  console.log('🎨 Generating Deep Golden Favicons & Android App Icons...');

  const publicDir = path.join(rootDir, 'public');

  // 1. Write SVGs to public
  fs.writeFileSync(path.join(publicDir, 'favicon.svg'), GOLDEN_FAVICON_SVG.trim(), 'utf-8');
  fs.writeFileSync(path.join(publicDir, 'qaf-favicon.svg'), GOLDEN_FAVICON_SVG.trim(), 'utf-8');
  console.log('✅ Updated public/favicon.svg & public/qaf-favicon.svg');

  // 2. Render SVG to high-res PNG using resvg
  const resvg = new Resvg(GOLDEN_FAVICON_SVG, {
    fitTo: { mode: 'width', value: 512 },
  });
  const renderedPng = resvg.render().asPng();

  const resvgRound = new Resvg(GOLDEN_FAVICON_ROUND_SVG, {
    fitTo: { mode: 'width', value: 512 },
  });
  const renderedRoundPng = resvgRound.render().asPng();

  // 3. Write public/favicon.png and public/qaf-favicon.png (512x512)
  fs.writeFileSync(path.join(publicDir, 'favicon.png'), renderedPng);
  fs.writeFileSync(path.join(publicDir, 'qaf-favicon.png'), renderedPng);
  console.log('✅ Generated public/favicon.png & public/qaf-favicon.png (512x512)');

  // 4. Generate public/apple-touch-icon.png (180x180)
  const appleIcon = await sharp(renderedPng).resize(180, 180).png().toBuffer();
  fs.writeFileSync(path.join(publicDir, 'apple-touch-icon.png'), appleIcon);
  console.log('✅ Generated public/apple-touch-icon.png (180x180)');

  // 5. Generate multi-resolution public/favicon.ico (16, 32, 48)
  const icoSizes = [16, 32, 48];
  const icoBuffers = [];
  for (const size of icoSizes) {
    const buf = await sharp(renderedPng).resize(size, size).png().toBuffer();
    icoBuffers.push({ width: size, height: size, buffer: buf });
  }
  const icoFile = createIco(icoBuffers);
  fs.writeFileSync(path.join(publicDir, 'favicon.ico'), icoFile);
  console.log('✅ Generated public/favicon.ico (16x16, 32x32, 48x48)');

  // 6. Generate Android Launcher Icons
  const androidMipmaps = [
    { dir: 'mipmap-mdpi', size: 48 },
    { dir: 'mipmap-hdpi', size: 72 },
    { dir: 'mipmap-xhdpi', size: 96 },
    { dir: 'mipmap-xxhdpi', size: 144 },
    { dir: 'mipmap-xxxhdpi', size: 192 },
  ];

  const androidResDir = path.join(rootDir, 'android', 'app', 'src', 'main', 'res');
  if (fs.existsSync(androidResDir)) {
    for (const m of androidMipmaps) {
      const targetDir = path.join(androidResDir, m.dir);
      if (!fs.existsSync(targetDir)) fs.mkdirSync(targetDir, { recursive: true });

      const sq = await sharp(renderedPng).resize(m.size, m.size).png().toBuffer();
      const rd = await sharp(renderedRoundPng).resize(m.size, m.size).png().toBuffer();

      fs.writeFileSync(path.join(targetDir, 'ic_launcher.png'), sq);
      fs.writeFileSync(path.join(targetDir, 'ic_launcher_round.png'), rd);
      console.log(`✅ Generated Android ${m.dir} icons (${m.size}x${m.size})`);
    }
  }

  console.log('✨ All Deep Golden Favicons and App Icons successfully generated!');
}

main().catch(err => {
  console.error('Fatal error generating favicons:', err);
  process.exit(1);
});
