import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = join(root, 'public')
const svg = readFileSync(join(publicDir, 'icon.svg'))

const sizes = [
  ['apple-touch-icon.png', 180],
  ['icon-192.png', 192],
  ['icon-512.png', 512],
  ['icon-512-maskable.png', 512, true],
]

for (const [name, size, maskable] of sizes) {
  let pipeline = sharp(svg, { density: 384 }).resize(size, size, {
    fit: 'contain',
    background: maskable ? { r: 67, g: 56, b: 202, alpha: 1 } : { r: 0, g: 0, b: 0, alpha: 0 },
  })

  if (maskable) {
    const inner = Math.round(size * 0.72)
    const padded = await sharp(svg, { density: 384 })
      .resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toBuffer()

    pipeline = sharp({
      create: {
        width: size,
        height: size,
        channels: 4,
        background: { r: 67, g: 56, b: 202, alpha: 1 },
      },
    })
      .composite([{ input: padded, gravity: 'center' }])
  }

  await pipeline.png().toFile(join(publicDir, name))
  console.log(`✓ ${name}`)
}