// Lists public/cars/<slug>.<ext> so pages know which cars have a real photo.
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs'

const dir = new URL('../public/cars/', import.meta.url)
if (!existsSync(dir)) mkdirSync(dir, { recursive: true })

const photos = {}
for (const file of readdirSync(dir)) {
  const match = /^(.+)\.(jpe?g|png|webp|avif)$/i.exec(file)
  if (match?.[1]) photos[match[1]] = `/cars/${file}`
}
writeFileSync(new URL('../lib/car-photos.generated.json', import.meta.url), `${JSON.stringify(photos, null, 2)}\n`)
