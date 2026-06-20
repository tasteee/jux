export type FontCategory = 'Serif' | 'Sans serif' | 'Monospace'

export const FONT_GROUPS: { category: FontCategory; fonts: string[] }[] = [
  {
    category: 'Serif',
    fonts: [
      'Fraunces',
      'Playfair Display',
      'Cormorant',
      'Cormorant Garamond',
      'DM Serif Display',
      'DM Serif Text',
      'Lora',
      'Crimson Pro',
      'EB Garamond',
      'Spectral',
      'Source Serif 4',
      'Bitter',
      'Petrona',
      'Newsreader',
      'Domine',
      'IBM Plex Serif',
      'Vollkorn',
      'Frank Ruhl Libre',
      'Italiana',
      'Marcellus',
      'Cinzel',
      'Prata',
      'Abril Fatface',
      'Bodoni Moda',
      'Yeseva One',
      'Unna',
      'Cardo',
      'Gilda Display',
      'Antic Didone',
      'Libre Caslon Text',
    ],
  },
  {
    category: 'Sans serif',
    fonts: [
      'Inter',
      'Manrope',
      'Outfit',
      'Sora',
      'Plus Jakarta Sans',
      'Work Sans',
      'Space Grotesk',
      'DM Sans',
      'Urbanist',
      'Lexend',
      'Epilogue',
      'Poppins',
      'Karla',
      'Figtree',
      'Hanken Grotesk',
      'Onest',
      'Schibsted Grotesk',
      'Albert Sans',
      'Be Vietnam Pro',
      'Nunito Sans',
    ],
  },
  {
    category: 'Monospace',
    fonts: [
      'JetBrains Mono',
      'IBM Plex Mono',
      'Space Mono',
      'Fira Code',
      'Source Code Pro',
      'DM Mono',
      'Roboto Mono',
      'Spline Sans Mono',
    ],
  },
]

export const GOOGLE_FONTS = FONT_GROUPS.flatMap((g) => g.fonts)

export type GoogleFontName = (typeof GOOGLE_FONTS)[number]

const loaded = new Set<string>()

export function loadGoogleFont(family: string) {
  if (loaded.has(family)) return
  loaded.add(family)
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, '+')}:wght@300;400;500;600;700&display=swap`
  document.head.appendChild(link)
}
