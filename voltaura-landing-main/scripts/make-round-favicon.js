import sharp from 'sharp'

const size = 512
const maskSvg = `<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="white" /></svg>`

async function makeRoundFavicon() {
    await sharp('./public/favicon.png')
        .resize(size, size, { fit: 'cover' })
        .composite([{ input: Buffer.from(maskSvg), blend: 'dest-in' }])
        .png()
        .toFile('./public/favicon-round.png')

    console.log('Created public/favicon-round.png')
}

makeRoundFavicon().catch((error) => {
    console.error('Failed to create round favicon:', error)
    process.exitCode = 1
})