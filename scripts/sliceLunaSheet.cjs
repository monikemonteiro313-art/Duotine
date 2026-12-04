const fs = require('fs');
const path = require('path');
const { PNG } = require('pngjs');

const inputPath = path.join(__dirname, '../public/assets/aistudio/image_9470c2ca.png');
const outDir = path.join(__dirname, '../public/assets/luna');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

fs.createReadStream(inputPath)
  .pipe(new PNG({ filterType: 4 }))
  .on('parsed', function () {
    const totalWidth = this.width;
    const totalHeight = this.height;
    console.log(`Processing Luna sheet: ${totalWidth}x${totalHeight}`);

    const slices = [
      { name: 'luna_idle_front', minX: 98, maxX: 388, minY: 18, maxY: 776 },
      { name: 'luna_idle_34', minX: 486, maxX: 759, minY: 16, maxY: 776 },
      { name: 'luna_idle_side', minX: 858, maxX: 1132, minY: 18, maxY: 774 },
      { name: 'luna_idle_34_back', minX: 1240, maxX: 1506, minY: 18, maxY: 774 },
      { name: 'luna_idle_back', minX: 1598, maxX: 1888, minY: 18, maxY: 775 },
    ];

    slices.forEach((slice) => {
      const w = slice.maxX - slice.minX + 1;
      const h = slice.maxY - slice.minY + 1;
      const outPng = new PNG({ width: w, height: h });

      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const srcIdx = (totalWidth * (y + slice.minY) + (x + slice.minX)) << 2;
          const dstIdx = (w * y + x) << 2;

          outPng.data[dstIdx] = this.data[srcIdx];
          outPng.data[dstIdx + 1] = this.data[srcIdx + 1];
          outPng.data[dstIdx + 2] = this.data[srcIdx + 2];
          outPng.data[dstIdx + 3] = this.data[srcIdx + 3];
        }
      }

      const filePath = path.join(outDir, `${slice.name}.png`);
      outPng.pack().pipe(fs.createWriteStream(filePath)).on('finish', () => {
        console.log(`Saved pristine transparent slice: ${slice.name} (${w}x${h})`);
      });
    });

    // Extract Avatar Portrait (close-up of Luna's face from the 3/4 front angle)
    // Face box: center around x ~ 625, y ~ 115
    const avatarSize = 220;
    const avatarX = 515;
    const avatarY = 20;

    const avatarPng = new PNG({ width: avatarSize, height: avatarSize });
    for (let y = 0; y < avatarSize; y++) {
      for (let x = 0; x < avatarSize; x++) {
        const srcIdx = (totalWidth * (y + avatarY) + (x + avatarX)) << 2;
        const dstIdx = (avatarSize * y + x) << 2;

        avatarPng.data[dstIdx] = this.data[srcIdx];
        avatarPng.data[dstIdx + 1] = this.data[srcIdx + 1];
        avatarPng.data[dstIdx + 2] = this.data[srcIdx + 2];
        avatarPng.data[dstIdx + 3] = this.data[srcIdx + 3];
      }
    }

    const avatarPath = path.join(outDir, 'luna_avatar_portrait.png');
    avatarPng.pack().pipe(fs.createWriteStream(avatarPath)).on('finish', () => {
      console.log(`Saved Luna avatar portrait: ${avatarPath}`);
    });
  });
