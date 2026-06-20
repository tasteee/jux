import { useEffect } from 'react'
import { useQuery } from 'convex/react'
import { api } from '../../convex/_generated/api'
import { deriveBrandRamp } from './brandRamp'
import { loadGoogleFont } from './googleFonts'

export type ThemeLike = {
  headingFont?: string
  bodyFont?: string
  brandColor?: string
} | null | undefined

// The site's brand color when none has been saved yet. The CSS defaults are
// intentionally grayscale, so this is what the screen fills to on load.
export const DEFAULT_BRAND_COLOR = '#9a1b2e'

// Writes the theme into CSS custom properties. Used by the public site, the
// in-context editor (for live preview), the sign-in screen, and the dashboard.
export function applyThemeVars(theme: ThemeLike, { fonts }: { fonts: boolean }) {
  const root = document.documentElement.style

  if (fonts && theme?.headingFont && theme?.bodyFont) {
    loadGoogleFont(theme.headingFont)
    loadGoogleFont(theme.bodyFont)
    root.setProperty('--font-display', `'${theme.headingFont}', 'Times New Roman', serif`)
    root.setProperty('--font-sans', `'${theme.bodyFont}', system-ui, sans-serif`)
  }

  // Only recompute the ramp from a complete, valid hex. While the owner is
  // mid-typing in the hex field ("#9a1b" etc.) we leave the last good ramp in
  // place rather than flashing NaN-derived garbage across the page.
  const brand = theme?.brandColor ?? DEFAULT_BRAND_COLOR
  if (/^#[0-9a-fA-F]{6}$/.test(brand)) {
    const ramp = deriveBrandRamp(brand)
    for (const [shade, value] of Object.entries(ramp)) {
      root.setProperty(`--color-brand-${shade}`, value)
    }
  }
}

// Once the color has filled in, drop the one-time boot transition so that
// later interactions aren't slowed by it.
export function scheduleBootDrop() {
  const el = document.documentElement
  if (!el.classList.contains('theme-boot')) return undefined
  const timer = setTimeout(() => el.classList.remove('theme-boot'), 1600)
  return () => clearTimeout(timer)
}

function useApplyTheme(theme: ThemeLike, { fonts }: { fonts: boolean }) {
  useEffect(() => {
    // Still loading: leave the grayscale defaults in place so color fills in.
    if (theme === undefined) return
    applyThemeVars(theme, { fonts })
    return scheduleBootDrop()
  }, [theme, fonts])
}

// Sign-in screen: brand + fonts from the public theme.
export function useSiteTheme() {
  const theme = useQuery(api.site.getThemePublic)
  useApplyTheme(theme, { fonts: true })
}

// Dashboard: mirrors only the brand accent so the admin UI matches the
// chosen site color, while keeping the dashboard's own typography intact.
export function useDashboardTheme() {
  const theme = useQuery(api.site.getTheme)
  useApplyTheme(theme, { fonts: false })
}
