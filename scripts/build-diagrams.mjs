// Renders the -wide and -tall diagrams in src/diagrams to SVGs that follow the site's theme and font.
// Needs D2 (https://d2lang.com) and the Hanken Grotesk 400 and 600 .ttf files:
//   FONTS=path/to/fonts npm run diagrams
import { execFileSync } from 'node:child_process'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'

const FOLDER = 'src/diagrams'
const FONTS = process.env.FONTS
// Space between steps. The five platform layers sit closer so their text stays readable.
const LAYER_GAP = { adapt: 70, platform: 30 }
const THEME_COLOURS = {
  '#aaaa01': 'var(--pf-diagram-outline)',
  '#aaaa02': 'var(--pf-accent)',
  '#aaaa03': 'var(--pf-text)',
  '#aaaa04': 'var(--pf-accent-ink)',
  '#aaaa05': 'var(--pf-ground)',
  '#aaaa06': 'var(--pf-diagram-line)',
}

if (!FONTS) throw new Error('Set FONTS to the folder holding h400.ttf and h600.ttf')

const names = readdirSync(FOLDER)
  .filter((file) => /-(wide|tall)\.d2$/.test(file))
  .map((file) => file.replace('.d2', ''))

for (const name of names) {
  const output = `${FOLDER}/${name}.svg`
  execFileSync(process.env.D2 ?? 'd2', [
    '--layout', 'elk', '--pad', '2', '--no-xml-tag', '--salt', name,
    '--elk-nodeNodeBetweenLayers', String(LAYER_GAP[name.split('-')[0]]),
    '--font-regular', `${FONTS}/h400.ttf`, '--font-italic', `${FONTS}/h400.ttf`,
    '--font-semibold', `${FONTS}/h600.ttf`, '--font-bold', `${FONTS}/h600.ttf`,
    `${FOLDER}/${name}.d2`, output,
  ])
  let svg = readFileSync(output, 'utf8')
    .replace(/<style.*?<\/style>/gs, '')
    .replace(/<rect[^>]*class="[^"]*(fill-N7|edge-label-wash)[^"]*"[^>]*\/>/g, '')
  for (const [hex, variable] of Object.entries(THEME_COLOURS)) svg = svg.replaceAll(hex, variable)
  writeFileSync(output, `${svg.trim()}\n`)
}
