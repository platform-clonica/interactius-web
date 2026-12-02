/**
 * Figuras del artículo Miradas `competencia-individual-inteligencia-colectiva`,
 * generadas por código para tenerlas en ES, CA y EN.
 *
 *   node scripts/miradas-figures/competencia-individual-inteligencia-colectiva.mjs
 *
 * Escribe un SVG por figura e idioma en
 * public/miradas-assets/competencia-individual-inteligencia-colectiva/.
 * Las fuentes (IBM Plex, subset latin, licencia OFL) van incrustadas en base64
 * para que el SVG se vea igual dentro de un <img>, que no carga fuentes de la
 * página. El subset latin cubre ES/CA/EN (incluido el punt volat «·»).
 *
 * Para cambiar un texto: editar COPY y volver a ejecutar.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(HERE, '../..')
const SLUG = 'competencia-individual-inteligencia-colectiva'
const OUT = path.join(ROOT, 'public/miradas-assets', SLUG)

// Paleta de marca (Brand Guidelines 2026)
const C = {
  dark: '#1C1A17',
  white: '#FFFFFF',
  warmLight: '#F5F2ED',
  warmDark: '#E0DAD2',
  ash: '#75706B',
  bordeaux: '#99335F',
  emerald: '#5999A6',
}

const font = (file) =>
  fs.readFileSync(path.join(HERE, 'fonts', file)).toString('base64')
// Cada clase CSS con su @font-face; un SVG solo incrusta las que usa.
const FONT_CLASSES = {
  m4: `@font-face{font-family:'FigMono';font-weight:400;src:url(data:font/woff2;base64,${font('IBMPlexMono-Regular-latin.woff2')}) format('woff2')}
.m4{font-family:'FigMono',monospace;font-weight:400}`,
  m6: `@font-face{font-family:'FigMono';font-weight:600;src:url(data:font/woff2;base64,${font('IBMPlexMono-SemiBold-latin.woff2')}) format('woff2')}
.m6{font-family:'FigMono',monospace;font-weight:600}`,
  s3: `@font-face{font-family:'FigSerif';font-weight:300;src:url(data:font/woff2;base64,${font('IBMPlexSerif-Light-latin.woff2')}) format('woff2')}
.s3{font-family:'FigSerif',serif;font-weight:300}`,
}
const fontsCss = (body) =>
  Object.entries(FONT_CLASSES)
    .filter(([cls]) => body.includes(`class="${cls}"`))
    .map(([, css]) => css)
    .join('\n')

const COPY = {
  es: {
    f1: {
      title: 'Inteligencia en mosaico',
      boxes: [
        ['Research', 'Conocimiento de usuarios'],
        ['Ingeniería', 'Viabilidad técnica'],
        ['Producto', 'Visión y prioridades'],
      ],
      coordination: ['Coordinación: contexto,', 'dependencias y decisiones'],
      result: 'Inteligencia colectiva',
    },
    f2: {
      title: 'Tres regímenes de coordinación',
      legend: ['Coordinación insuficiente', 'Escala limitada', 'Supercooperación'],
      y: 'Productividad por miembro',
      x: 'Número de participantes o agentes',
    },
  },
  ca: {
    f1: {
      title: 'Intel·ligència en mosaic',
      boxes: [
        ['Research', "Coneixement d'usuaris"],
        ['Enginyeria', 'Viabilitat tècnica'],
        ['Producte', 'Visió i prioritats'],
      ],
      coordination: ['Coordinació: context,', 'dependències i decisions'],
      result: 'Intel·ligència col·lectiva',
    },
    f2: {
      title: 'Tres règims de coordinació',
      legend: ['Coordinació insuficient', 'Escala limitada', 'Supercooperació'],
      y: 'Productivitat per membre',
      x: 'Nombre de participants o agents',
    },
  },
  en: {
    f1: {
      title: 'Mosaic intelligence',
      boxes: [
        ['Research', 'User knowledge'],
        ['Engineering', 'Technical feasibility'],
        ['Product', 'Vision and priorities'],
      ],
      coordination: ['Coordination: context,', 'dependencies and decisions'],
      result: 'Collective intelligence',
    },
    f2: {
      title: 'Three coordination regimes',
      legend: ['Insufficient coordination', 'Limited scale', 'Supercooperation'],
      y: 'Productivity per member',
      x: 'Number of participants or agents',
    },
  },
}

const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/'/g, '&#39;')

/** Corte greedy por palabras. IBM Plex Mono avanza 0,6 em por carácter. */
function wrap(text, fontSize, maxWidth) {
  const maxChars = Math.floor(maxWidth / (fontSize * 0.6))
  const lines = []
  let line = ''
  for (const word of text.split(' ')) {
    const next = line ? `${line} ${word}` : word
    if (next.length > maxChars && line) {
      lines.push(line)
      line = word
    } else line = next
  }
  if (line) lines.push(line)
  return lines
}

function svg(w, h, title, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(title)}">
<title>${esc(title)}</title>
<style>${fontsCss(body)}</style>
<rect width="${w}" height="${h}" fill="${C.warmDark}"/>
${body}
</svg>
`
}

function arrow(x, y1, y2) {
  return `<g stroke="${C.ash}" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}"/><polyline points="${x - 9},${y2 - 10} ${x},${y2} ${x + 9},${y2 - 10}"/></g>`
}

function figure1(t) {
  const W = 1200
  const H = 700
  const boxW = 310
  const boxY = 110
  const boxH = 140
  const xs = [100, 445, 790]
  let body = ''
  t.boxes.forEach(([head, sub], i) => {
    const x = xs[i]
    const cx = x + boxW / 2
    const subLines = wrap(sub, 28, boxW - 30)
    const lines = [{ text: head, cls: 'm6', size: 30 }, ...subLines.map((s) => ({ text: s, cls: 'm4', size: 28 }))]
    const lh = 38
    const startY = boxY + boxH / 2 - ((lines.length - 1) * lh) / 2 + 10
    body += `<rect x="${x}" y="${boxY}" width="${boxW}" height="${boxH}" fill="${C.white}"/>\n`
    lines.forEach((l, j) => {
      body += `<text x="${cx}" y="${startY + j * lh}" text-anchor="middle" class="${l.cls}" font-size="${l.size}" fill="${C.dark}">${esc(l.text)}</text>\n`
    })
  })
  body += arrow(600, 268, 310)
  body += `<rect x="100" y="326" width="1000" height="110" fill="${C.warmLight}"/>\n`
  t.coordination.forEach((l, j) => {
    body += `<text x="600" y="${371 + j * 42}" text-anchor="middle" class="m6" font-size="30" fill="${C.dark}">${esc(l)}</text>\n`
  })
  body += arrow(600, 454, 492)
  body += `<rect x="100" y="506" width="1000" height="92" fill="${C.bordeaux}"/>\n`
  body += `<text x="600" y="565" text-anchor="middle" class="s3" font-size="40" fill="${C.white}">${esc(t.result)}</text>\n`
  return svg(W, H, t.title, body)
}

function figure2(t) {
  const W = 1200
  const H = 700
  const colors = [C.ash, C.bordeaux, C.emerald]
  // Curvas ilustrativas: mismo origen, tres trayectorias.
  const curves = [
    'M160,433 L1048,519',
    'M160,433 C380,340 720,330 1048,480',
    'M160,433 C420,400 780,270 1048,103',
  ]
  let body = `<g stroke="${C.ash}" stroke-width="2" fill="none">
<line x1="145" y1="80" x2="145" y2="538"/><line x1="145" y1="538" x2="1122" y2="538"/></g>\n`
  curves.forEach((d, i) => {
    body += `<path d="${d}" fill="none" stroke="${colors[i]}" stroke-width="3.5" stroke-linecap="round"/>\n`
  })
  t.legend.forEach((label, i) => {
    const y = 112 + i * 42
    body += `<line x1="160" y1="${y}" x2="198" y2="${y}" stroke="${colors[i]}" stroke-width="3.5"/>\n`
    body += `<text x="212" y="${y + 9}" class="m4" font-size="26" fill="${C.dark}">${esc(label)}</text>\n`
  })
  body += `<text transform="translate(106 309) rotate(-90)" text-anchor="middle" class="m6" font-size="28" fill="${C.dark}">${esc(t.y)}</text>\n`
  body += `<text x="145" y="608" class="m6" font-size="28" fill="${C.dark}">${esc(t.x)}</text>\n`
  return svg(W, H, t.title, body)
}

fs.mkdirSync(OUT, { recursive: true })
for (const [locale, t] of Object.entries(COPY)) {
  const files = {
    [`figura-1-inteligencia-en-mosaico-${locale}.svg`]: figure1(t.f1),
    [`figura-2-regimenes-de-coordinacion-${locale}.svg`]: figure2(t.f2),
  }
  for (const [name, content] of Object.entries(files)) {
    fs.writeFileSync(path.join(OUT, name), content)
    console.log(`${name}  ${(content.length / 1024).toFixed(1)} KB`)
  }
}
