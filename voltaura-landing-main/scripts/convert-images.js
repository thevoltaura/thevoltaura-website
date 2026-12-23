import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const IN_DIR = path.resolve('./image');
const OUT_DIR = path.resolve('./public/images');

async function processImages() {
    console.log('Starting image conversion to WebP...');

    if (!fs.existsSync(IN_DIR)) {
        console.error(`Input directory not found: ${IN_DIR}`);
        process.exitCode = 1;
        return;
    }

    fs.mkdirSync(OUT_DIR, { recursive: true });

    try {
        const files = fs.readdirSync(IN_DIR).filter((file) => file.match(/\.(jpg|jpeg|png)$/i));
        console.log(`Found ${files.length} source images.`);

        for (const file of files) {
            const inPath = path.join(IN_DIR, file);
            const outFileName = file.replace(/\.(jpg|jpeg|png)$/i, '.webp');
            const outPath = path.join(OUT_DIR, outFileName);

            await sharp(inPath)
                .webp({ quality: 82 })
                .toFile(outPath);

            console.log(`Processed: ${outFileName}`);
        }

        console.log('Conversion complete.');
    } catch (error) {
        console.error('Error converting images:', error);
        process.exitCode = 1;
    }
}

processImages();