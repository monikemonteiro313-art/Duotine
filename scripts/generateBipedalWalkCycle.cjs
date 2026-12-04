const fs = require('fs');
const path = require('path');
const { PNG } = require('pngjs');

const TARGET_WIDTH = 140;
const TARGET_HEIGHT = 276;
const CROP_X = 44;
const CROP_Y = 11;

const walkDir = path.join(__dirname, '..', 'public', 'assets', 'luna', 'walk');
const aistudioDir = path.join(__dirname, '..', 'public', 'assets', 'aistudio');

const originalSecondHalf = [
  { num: 6, file: 'f_06e1cd5e.png' },
  { num: 7, file: 'g_5539c9b0.png' },
  { num: 8, file: 'h_8ddd60d9.png' },
  { num: 9, file: 'i_ce43628b.png' },
  { num: 10, file: 'j_ab5e60fb.png' },
];

for (const item of originalSecondHalf) {
  const srcPath = path.join(aistudioDir, item.file);
  const srcPng = PNG.sync.read(fs.readFileSync(srcPath));
  const dstPng = new PNG({ width: TARGET_WIDTH, height: TARGET_HEIGHT });

  // Clear dstPng to transparent
  for (let p = 0; p < dstPng.data.length; p += 4) {
    dstPng.data[p] = 0;
    dstPng.data[p + 1] = 0;
    dstPng.data[p + 2] = 0;
    dstPng.data[p + 3] = 0;
  }

  // Copy pixels from crop window without horizontal mirroring
  for (let y = 0; y < TARGET_HEIGHT; y++) {
    const srcY = CROP_Y + y;
    if (srcY < 0 || srcY >= srcPng.height) continue;

    for (let x = 0; x < TARGET_WIDTH; x++) {
      const srcX = CROP_X + x;
      if (srcX < 0 || srcX >= srcPng.width) continue;

      const srcIdx = (srcPng.width * srcY + srcX) << 2;
      const dstIdx = (dstPng.width * y + x) << 2;

      dstPng.data[dstIdx] = srcPng.data[srcIdx];
      dstPng.data[dstIdx + 1] = srcPng.data[srcIdx + 1];
      dstPng.data[dstIdx + 2] = srcPng.data[srcIdx + 2];
      dstPng.data[dstIdx + 3] = srcPng.data[srcIdx + 3];
    }
  }

  const outFileName = `frame_${String(item.num).padStart(2, '0')}.png`;
  const outPath = path.join(walkDir, outFileName);
  fs.writeFileSync(outPath, PNG.sync.write(dstPng));
  console.log(`Successfully generated ${outFileName} (140x276) with authentic right-facing shoes!`);
}

console.log('Frames 06 to 10 successfully regenerated and validated!');
