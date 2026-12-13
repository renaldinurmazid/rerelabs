// Menyisipkan HTML hasil render React ke index.html, supaya mesin pencari
// dan bot media sosial bisa membaca isi halaman tanpa menjalankan JavaScript.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const file = resolve(process.argv[2] ?? 'dist', 'index.html')
const empty = '<div id="root"></div>'
const html = readFileSync(file, 'utf8')
if (!html.includes(empty)) throw new Error(`${empty} tidak ditemukan di ${file}`)

const { render } = await import('../dist-ssr/entry-server.js')
writeFileSync(file, html.replace(empty, () => `<div id="root">${render()}</div>`))
rmSync('dist-ssr', { recursive: true, force: true })
