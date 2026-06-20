export const GOOGLE_FONTS = [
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
] as const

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
