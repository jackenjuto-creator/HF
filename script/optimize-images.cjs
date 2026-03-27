const sharp = require("sharp");
const path = require("path");
const fs = require("fs");

const BANKS_DIR = path.join(__dirname, "../client/src/assets/images/banks");
const IMAGES_DIR = path.join(__dirname, "../client/src/assets/images");

async function optimizeBankLogos() {
  const files = fs.readdirSync(BANKS_DIR).filter(f => f.endsWith(".png"));
  console.log(`Optimizando ${files.length} logos de bancos...`);
  for (const file of files) {
    const input = path.join(BANKS_DIR, file);
    const output = path.join(BANKS_DIR, file.replace(".png", ".webp"));
    const before = fs.statSync(input).size;
    await sharp(input)
      .resize(224, 224, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .webp({ quality: 85 })
      .toFile(output);
    const after = fs.statSync(output).size;
    console.log(`  ${file}: ${Math.round(before/1024)}KB → ${Math.round(after/1024)}KB WebP (-${Math.round((1-after/before)*100)}%)`);
  }
}

async function optimizeHero() {
  const input = path.join(IMAGES_DIR, "hero-home.png");
  const output = path.join(IMAGES_DIR, "hero-home.webp");
  const before = fs.statSync(input).size;
  await sharp(input)
    .resize(1440, null, { fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(output);
  const after = fs.statSync(output).size;
  console.log(`hero-home.png: ${Math.round(before/1024)}KB → ${Math.round(after/1024)}KB WebP (-${Math.round((1-after/before)*100)}%)`);
}

async function optimizeKeysHand() {
  const input = path.join(IMAGES_DIR, "keys-hand.png");
  if (!fs.existsSync(input)) return;
  const output = path.join(IMAGES_DIR, "keys-hand.webp");
  const before = fs.statSync(input).size;
  await sharp(input)
    .resize(800, null, { fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(output);
  const after = fs.statSync(output).size;
  console.log(`keys-hand.png: ${Math.round(before/1024)}KB → ${Math.round(after/1024)}KB WebP (-${Math.round((1-after/before)*100)}%)`);
}

(async () => {
  await optimizeBankLogos();
  await optimizeHero();
  await optimizeKeysHand();
  console.log("\n✅ Optimización completada.");
})();
