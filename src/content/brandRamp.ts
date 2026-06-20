function hexToHsl(hex: string) {
  const m = hex.replace('#', '')
  const r = parseInt(m.slice(0, 2), 16) / 255
  const g = parseInt(m.slice(2, 4), 16) / 255
  const b = parseInt(m.slice(4, 6), 16) / 255
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const l = (max + min) / 2
  const d = max - min
  let h = 0
  let s = 0
  if (d !== 0) {
    s = d / (1 - Math.abs(2 * l - 1))
    switch (max) {
      case r:
        h = ((g - b) / d) % 6
        break
      case g:
        h = (b - r) / d + 2
        break
      default:
        h = (r - g) / d + 4
    }
    h *= 60
    if (h < 0) h += 360
  }
  return { h, s: s * 100, l: l * 100 }
}

function hslToHex(h: number, s: number, l: number) {
  s /= 100
  l /= 100
  const c = (1 - Math.abs(2 * l - 1)) * s
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = l - c / 2
  let r: number
  let g: number
  let b: number
  if (h < 60) [r, g, b] = [c, x, 0]
  else if (h < 120) [r, g, b] = [x, c, 0]
  else if (h < 180) [r, g, b] = [0, c, x]
  else if (h < 240) [r, g, b] = [0, x, c]
  else if (h < 300) [r, g, b] = [x, 0, c]
  else [r, g, b] = [c, 0, x]
  const toHex = (v: number) =>
    Math.round((v + m) * 255)
      .toString(16)
      .padStart(2, '0')
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`
}

// Lightness deltas observed between each shade and brand-500 in the original
// deep-red palette, so any chosen color inherits the same tonal spread.
const LIGHTNESS_DELTA: Record<'700' | '600' | '500' | '400' | '300' | '100', number> = {
  700: -8,
  600: -3,
  500: 0,
  400: 7,
  300: 23,
  100: 38,
}

export function deriveBrandRamp(hex: string) {
  const { h, s, l } = hexToHsl(hex)
  const ramp: Record<string, string> = {}
  for (const [shade, delta] of Object.entries(LIGHTNESS_DELTA)) {
    const lightness = Math.min(96, Math.max(4, l + delta))
    const saturation = shade === '100' ? Math.min(s, 35) : s
    ramp[shade] = hslToHex(h, saturation, lightness)
  }
  return ramp as Record<'700' | '600' | '500' | '400' | '300' | '100', string>
}
