import { useQuery } from 'convex/react'
import { api } from '../../convex/_generated/api'
import { SITE_TEXT_DEFAULTS } from './siteText'

export function useSiteText(key: keyof typeof SITE_TEXT_DEFAULTS) {
  const content = useQuery(api.site.listContentPublic)
  return content?.[key] ?? SITE_TEXT_DEFAULTS[key]
}
