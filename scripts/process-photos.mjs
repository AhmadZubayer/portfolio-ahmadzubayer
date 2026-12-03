import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const config = JSON.parse(fs.readFileSync(path.join(process.cwd(), "library", "photos.json"), "utf8"));
const { watermark } = config;

function listImages(directory) {
  if (!fs.existsSync(directory)) {
    return [];
  }
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      return listImages(fullPath);
    }
    return config.extensions.includes(path.extname(entry.name).toLowerCase()) ? [fullPath] : [];
  });
}

function escapeXml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function watermarkSvg(width, height) {
  const fontSize = Math.max(watermark.minFontSize, Math.round(Math.min(width, height) * watermark.fontScale));
  const margin = Math.round(Math.min(width, height) * watermark.marginScale);
  const stroke = Math.max(1, Math.round(fontSize / 18));
  return Buffer.from(
    `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">` +
      `<text x="${width - margin}" y="${height - margin}" text-anchor="end" font-family="${watermark.fontFamily}" ` +
      `font-size="${fontSize}" font-weight="600" fill="#ffffff" fill-opacity="${watermark.opacity}" ` +
      `stroke="#000000" stroke-opacity="${watermark.opacity * 0.8}" stroke-width="${stroke}" paint-order="stroke">` +
      `${escapeXml(watermark.text)}</text></svg>`,
  );
}

function encode(image, extension) {
  if (extension === ".png") {
    return image.png({ compressionLevel: 9 });
  }
  if (extension === ".webp") {
    return image.webp({ quality: config.webpQuality });
  }
  return image.jpeg({ quality: config.jpegQuality, mozjpeg: true });
}

async function processPhoto(sourcePath, outputPath, addWatermark) {
  const resized = await sharp(sourcePath)
    .rotate()
    .resize({ width: config.maxSize, height: config.maxSize, fit: "inside", withoutEnlargement: true })
    .toBuffer({ resolveWithObject: true });

  let image = sharp(resized.data);
  if (addWatermark) {
    image = image.composite([{ input: watermarkSvg(resized.info.width, resized.info.height) }]);
  }

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  const extension = path.extname(outputPath).toLowerCase();
  await encode(image.withExif({ IFD0: { Copyright: config.copyright } }), extension).toFile(outputPath);
  return `${resized.info.width}x${resized.info.height}`;
}

let count = 0;
const failed = [];
for (const folder of config.folders) {
  const sourceDirectory = path.join(process.cwd(), config.sourceFolder, folder.path);
  for (const sourcePath of listImages(sourceDirectory)) {
    const relativePath = path.relative(path.join(process.cwd(), config.sourceFolder), sourcePath);
    const outputPath = path.join(process.cwd(), config.outputFolder, relativePath);
    const label = relativePath.split(path.sep).join("/");
    try {
      const size = await processPhoto(sourcePath, outputPath, folder.watermark);
      console.log(`${label} ${size}`);
      count += 1;
    } catch (error) {
      failed.push(label);
      console.error(`Could not process ${label}: ${error.message.split(/\r?\n/)[0]}`);
    }
  }
}
console.log(`Processed ${count} photos`);
if (failed.length > 0) {
  console.error(`Failed: ${failed.join(", ")}. Close any program using these files and run npm run photos again.`);
  process.exitCode = 1;
}
