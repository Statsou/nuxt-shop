import fs from 'node:fs/promises'
import path from 'node:path'

const dir = './public/images/products-source'

const files = (await fs.readdir(dir)).sort()

for (let i = 0; i < files.length; i++) {
  const ext = path.extname(files[i])
  const newName = `product-${String(i + 1).padStart(2, '0')}${ext}`

  await fs.rename(
    path.join(dir, files[i]),
    path.join(dir, newName),
  )
}
