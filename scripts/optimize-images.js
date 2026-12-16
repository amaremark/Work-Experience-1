
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputFolder = path.join(__dirname, '..', 'public', 'images');
const outputFolder = path.join(inputFolder, 'optimized');

const widths = [480, 900, 1400];

async function optimizeImages() {
  fs.mkdirSync(outputFolder, { recursive: true });

  const files = fs.readdirSync(inputFolder)
    .filter(file => /\.(jpg|jpeg|png)$/i.test(file));

  for (const file of files) {
    const inputPath = path.join(inputFolder, file);
    const name = path.parse(file).name;

    for (const width of widths) {
      const outputPath = path.join(
        outputFolder,
        `${name}-${width}.webp`
      );

      await sharp(inputPath)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(outputPath);

      console.log(`Created: ${name}-${width}.webp`);
    }
  }

  console.log('All images optimized!');
}

optimizeImages().catch(console.error);
