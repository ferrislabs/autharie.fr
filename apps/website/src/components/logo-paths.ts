/**
 * The Autharie mark: the sea lion from the brand kit, on a 256 x 256 grid.
 *
 * Source: the identity kit (logos/color/symbol-color.svg and logos/symbol-small.svg).
 * Circles and pill shapes are written as paths so every renderer (Astro, React,
 * satori) draws them the same way. packages/thumbnail/src/logo.ts holds a copy:
 * change both together.
 */

const pill = (x: number, y: number, w: number) => `M${x + 3} ${y}h${w - 6}a3 3 0 0 1 0 6h-${w - 6}a3 3 0 0 1 0-6z`
const dot = (cx: number, cy: number, r: number) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 -${r * 2} 0z`

export const logoViewBox = '0 0 256 256'

export const logoColors = {
  violet: '#5B3CE6',
  ink: '#1A1446',
  lilac: '#D9D2FF',
  white: '#FFFFFF',
} as const

/** The full-colour mark, layer by layer, back to front. Use at 32 px and above. */
export const logoLayers: readonly { fill: keyof typeof logoColors; d: string }[] = [
  {
    fill: 'ink',
    d: [pill(4, 134, 38), pill(4, 154, 38), pill(214, 134, 38), pill(214, 154, 38), dot(34, 96, 10), dot(222, 96, 10)].join(''),
  },
  {
    fill: 'violet',
    d:
      'M28 226V128C28 70 72 34 128 34C184 34 228 70 228 128V226Z' +
      'M34 186C8 190 0 220 14 234C28 240 44 232 48 222Z' +
      'M222 186C248 190 256 220 242 234C228 240 212 232 208 222Z',
  },
  {
    fill: 'lilac',
    d: 'M68 130C68 104 96 96 128 96C160 96 188 104 188 130C188 162 160 176 128 176C96 176 68 162 68 130ZM76 226C80 198 104 188 128 188C152 188 176 198 180 226Z',
  },
  {
    fill: 'ink',
    d: dot(88, 76, 15) + dot(168, 76, 15) + 'M112 110Q128 102 144 110Q144 124 128 130Q112 124 112 110Z',
  },
  { fill: 'white', d: dot(83, 70, 4.5) + dot(163, 70, 4.5) },
]

/** The mouth, drawn as a stroke in ink. */
export const logoMouth = { d: 'M128 130V140M104 140Q116 152 128 140Q140 152 152 140', width: 5 }

/** The one-colour mark for small sizes (under 32 px). Fill it with even-odd. */
export const logoSmall =
  'M20 232V128C20 66 68 24 128 24C188 24 236 66 236 128V232ZM62 134C62 104 92 96 128 96C164 96 194 104 194 134C194 166 164 184 128 184C92 184 62 166 62 134Z' +
  dot(82, 74, 20) +
  dot(174, 74, 20) +
  dot(82, 78, 11) +
  dot(174, 78, 11) +
  'M108 112Q128 102 148 112Q148 132 128 140Q108 132 108 112Z'
