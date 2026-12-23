import sharp from 'sharp'
import fs from 'fs'
import path from 'path'

const logoDir = './logo'
const optimizedDir = './logo/optimized'

// Create output directory
if (!fs.existsSync(optimizedDir)) {
    fs.mkdirSync(optimizedDir, { recursive: true })
}

const optimizeImages = async () => {
    try {
        // 1. Optimize logo-word.png (the 5.2MB culprit)
        console.log('Optimizing logo-word.png...')
        await sharp(path.join(logoDir, 'logo-word.png'))
            .toFormat('webp', { quality: 85 })
            .toFile(path.join(optimizedDir, 'logo-word.webp'))
        
        await sharp(path.join(logoDir, 'logo-word.png'))
            .png({ compressionLevel: 9 })
            .toFile(path.join(optimizedDir, 'logo-word.png'))

        // 2. Optimize logo-word-white.png
        console.log('Optimizing logo-word-white.png...')
        await sharp(path.join(logoDir, 'logo-word-white.png'))
            .toFormat('webp', { quality: 85 })
            .toFile(path.join(optimizedDir, 'logo-word-white.webp'))

        // 3. Optimize Voltaura-profile
        console.log('Optimizing Voltaura-profile-removebg-preview.png...')
        await sharp(path.join(logoDir, 'Voltaura-profile-removebg-preview.png'))
            .toFormat('webp', { quality: 85 })
            .toFile(path.join(optimizedDir, 'Voltaura-profile.webp'))

        // 4. Create responsive sizes for logo-word.png
        console.log('Creating responsive variants...')
        for (const size of [512, 1024, 2048]) {
            await sharp(path.join(logoDir, 'logo-word.png'))
                .resize(size, size, { fit: 'inside', withoutEnlargement: true })
                .toFormat('webp', { quality: 85 })
                .toFile(path.join(optimizedDir, `logo-word-${size}w.webp`))
        }

        console.log('✅ Image optimization complete!')
        
        // Show file sizes
        const files = fs.readdirSync(optimizedDir)
        console.log('\nOptimized file sizes:')
        files.forEach(file => {
            const stats = fs.statSync(path.join(optimizedDir, file))
            const sizeKB = (stats.size / 1024).toFixed(2)
            console.log(`  ${file}: ${sizeKB} KB`)
        })

    } catch (error) {
        console.error('❌ Optimization error:', error)
        process.exit(1)
    }
}

optimizeImages()
