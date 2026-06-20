import { SITE_TEXT_DEFAULTS } from './siteText'
import { useSiteEditor } from './SiteEditorContext'

// Resolves a piece of site copy through the editor context, so the owner's
// live (unsaved) edits preview instantly while visitors see persisted values.
export function useSiteText(key: keyof typeof SITE_TEXT_DEFAULTS) {
  return useSiteEditor().text(key)
}
