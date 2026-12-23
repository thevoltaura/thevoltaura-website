import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const IN_DIR = path.resolve('./solar-frames');
const OUT_DIR = path.resolve('./public/solar-frames');

async function processFrames() {
    console.log('Starting frame conversion to WebP...');
    
    // Ensure output directory exists and is empty
    if (fs.existsSync(OUT_DIR)) {
        fs.rmSync(OUT_DIR, { recursive: true, force: true });
    }
    fs.mkdirSync(OUT_DIR, { recursive: true });

    try {
        const files = fs.readdirSync(IN_DIR).filter(f => f.match(/\.(jpg|jpeg|png)$/i));
        console.log(`Found ${files.length} frames.`);

        for (const file of files) {
            const inPath = path.join(IN_DIR, file);
            // Change extension to .webp
            const outFileName = file.replace(/\.(jpg|jpeg|png)$/i, '.webp');
            const outPath = path.join(OUT_DIR, outFileName);

            await sharp(inPath)
                .webp({ quality: 80 })
                .toFile(outPath);
                
            console.log(`Processed: ${outFileName}`);
        }
        
        console.log('✅ Conversion complete!');
    } catch (error) {
        console.error('❌ Error converting frames:', error);
    }
}

processFrames();
