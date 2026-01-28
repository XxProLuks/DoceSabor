import sharp from 'sharp';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];
const inputPath = path.join(__dirname, 'logo.png');

async function generateIcons() {
    console.log('🖼️  Gerando ícones otimizados...\n');

    for (const size of sizes) {
        const outputPath = path.join(__dirname, `logo-${size}x${size}.png`);

        await sharp(inputPath)
            .resize(size, size, {
                fit: 'contain',
                background: { r: 255, g: 255, b: 255, alpha: 0 }
            })
            .png({ quality: 80, compressionLevel: 9 })
            .toFile(outputPath);

        const stats = fs.statSync(outputPath);
        const sizeKB = (stats.size / 1024).toFixed(1);
        console.log(`✅ logo-${size}x${size}.png - ${sizeKB}KB`);
    }

    console.log('\n🎉 Todos os ícones foram otimizados!');
}

generateIcons().catch(console.error);
