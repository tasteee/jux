import { useEffect } from 'react'
import { useQuery } from 'convex/react'
import { api } from '../../convex/_generated/api'
import { deriveBrandRamp } from './brandRamp'
import { loadGoogleFont } from './googleFonts'

export function useSiteTheme() {
  const theme = useQuery(api.site.getThemePublic)

  useEffect(() => {
    if (!theme) return
    const root = document.documentElement.style

    loadGoogleFont(theme.headingFont)
    loadGoogleFont(theme.bodyFont)
    root.setProperty('--font-display', `'${theme.headingFont}', 'Times New Roman', serif`)
    root.setProperty('--font-sans', `'${theme.bodyFont}', system-ui, sans-serif`)

    const ramp = deriveBrandRamp(theme.brandColor)
    for (const [shade, value] of Object.entries(ramp)) {
      root.setProperty(`--color-brand-${shade}`, value)
    }
  }, [theme])
}
