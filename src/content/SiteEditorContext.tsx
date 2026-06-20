import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import type { ReactNode } from 'react'
import { useMutation, useQuery } from 'convex/react'
import { api } from '../../convex/_generated/api'
import type { Id } from '../../convex/_generated/dataModel'
import { SITE_TEXT_DEFAULTS } from './siteText'
import { applyThemeVars, scheduleBootDrop } from './useSiteTheme'

export type ThemeDraft = { headingFont: string; bodyFont: string; brandColor: string }
export type ServiceDraft = {
  _id?: Id<'services'>
  tempId: string
  name: string
  duration: string
  price: string
}

const DEFAULT_THEME: ThemeDraft = {
  headingFont: 'Fraunces',
  bodyFont: 'Inter',
  brandColor: '#9a1b2e',
}

let tempCounter = 0
const nextTempId = () => `tmp_${++tempCounter}`

type SiteEditorValue = {
  isOwner: boolean
  viewerName: string | null
  isEditing: boolean
  open: () => void
  close: () => void
  dirty: boolean
  saving: boolean
  justSaved: boolean
  text: (key: string) => string
  setText: (key: string, value: string) => void
  textBaseline: (key: string) => string
  theme: ThemeDraft
  themeBaseline: ThemeDraft
  setThemeField: (field: keyof ThemeDraft, value: string) => void
  services: ServiceDraft[]
  addService: () => void
  updateService: (tempId: string, patch: Partial<Omit<ServiceDraft, 'tempId' | '_id'>>) => void
  removeService: (tempId: string) => void
  moveService: (tempId: string, dir: -1 | 1) => void
  save: () => Promise<void>
  discard: () => void
}

const SiteEditorCtx = createContext<SiteEditorValue | null>(null)

export function useSiteEditor() {
  const ctx = useContext(SiteEditorCtx)
  if (!ctx) throw new Error('useSiteEditor must be used within a SiteEditorProvider')
  return ctx
}

function mapServices(
  rows: { _id: Id<'services'>; name: string; duration: string; price: string }[] | undefined,
): ServiceDraft[] {
  return (rows ?? []).map((s) => ({
    _id: s._id,
    tempId: s._id,
    name: s.name,
    duration: s.duration,
    price: s.price,
  }))
}

export function SiteEditorProvider({ children }: { children: ReactNode }) {
  const viewer = useQuery(api.site.viewer)
  const persistedContent = useQuery(api.site.listContentPublic)
  const persistedTheme = useQuery(api.site.getThemePublic)
  const persistedServices = useQuery(api.services.listPublic)

  const setContentBatch = useMutation(api.site.setContentBatch)
  const setThemeMutation = useMutation(api.site.setTheme)
  const createService = useMutation(api.services.create)
  const updateServiceMutation = useMutation(api.services.update)
  const removeServiceMutation = useMutation(api.services.remove)
  const reorderServices = useMutation(api.services.reorder)

  const [isEditing, setIsEditing] = useState(false)
  const [textDraft, setTextDraft] = useState<Record<string, string>>({})
  const [themeDraft, setThemeDraft] = useState<ThemeDraft>(DEFAULT_THEME)
  const [servicesDraft, setServicesDraft] = useState<ServiceDraft[]>([])
  const [saving, setSaving] = useState(false)
  const [justSaved, setJustSaved] = useState(false)

  const isOwner = viewer?.isOwner ?? false

  const persistedThemeFields = useMemo<ThemeDraft>(
    () =>
      persistedTheme
        ? {
            headingFont: persistedTheme.headingFont,
            bodyFont: persistedTheme.bodyFont,
            brandColor: persistedTheme.brandColor,
          }
        : DEFAULT_THEME,
    [persistedTheme],
  )

  const snapshot = useCallback(() => {
    setTextDraft({ ...SITE_TEXT_DEFAULTS, ...(persistedContent ?? {}) })
    setThemeDraft(persistedThemeFields)
    setServicesDraft(mapServices(persistedServices))
  }, [persistedContent, persistedThemeFields, persistedServices])

  const open = useCallback(() => {
    snapshot()
    setIsEditing(true)
  }, [snapshot])

  const close = useCallback(() => {
    snapshot() // discard any unsaved live edits
    setIsEditing(false)
  }, [snapshot])

  const discard = useCallback(() => snapshot(), [snapshot])

  // ---- Resolved values (draft while editing, persisted otherwise) ----------
  const text = useCallback(
    (key: string) => {
      if (isEditing) return textDraft[key] ?? SITE_TEXT_DEFAULTS[key] ?? ''
      return persistedContent?.[key] ?? SITE_TEXT_DEFAULTS[key] ?? ''
    },
    [isEditing, textDraft, persistedContent],
  )

  const textBaseline = useCallback(
    (key: string) => persistedContent?.[key] ?? SITE_TEXT_DEFAULTS[key] ?? '',
    [persistedContent],
  )

  const theme = isEditing ? themeDraft : persistedThemeFields
  const services = isEditing ? servicesDraft : mapServices(persistedServices)

  // ---- Live theme application (CSS vars) -----------------------------------
  useEffect(() => {
    // Until the persisted theme query resolves, keep the grayscale defaults so
    // the brand color fills in rather than flashing.
    if (!isEditing && persistedTheme === undefined) return
    applyThemeVars(theme, { fonts: true })
    return scheduleBootDrop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEditing, themeDraft, persistedTheme])

  // ---- Draft mutators ------------------------------------------------------
  const setText = useCallback((key: string, value: string) => {
    setTextDraft((d) => ({ ...d, [key]: value }))
  }, [])

  const setThemeField = useCallback((field: keyof ThemeDraft, value: string) => {
    setThemeDraft((t) => ({ ...t, [field]: value }))
  }, [])

  const addService = useCallback(() => {
    setServicesDraft((s) => [...s, { tempId: nextTempId(), name: '', duration: '', price: '' }])
  }, [])

  const updateService = useCallback(
    (tempId: string, patch: Partial<Omit<ServiceDraft, 'tempId' | '_id'>>) => {
      setServicesDraft((s) => s.map((item) => (item.tempId === tempId ? { ...item, ...patch } : item)))
    },
    [],
  )

  const removeService = useCallback((tempId: string) => {
    setServicesDraft((s) => s.filter((item) => item.tempId !== tempId))
  }, [])

  const moveService = useCallback((tempId: string, dir: -1 | 1) => {
    setServicesDraft((s) => {
      const idx = s.findIndex((item) => item.tempId === tempId)
      const next = idx + dir
      if (idx < 0 || next < 0 || next >= s.length) return s
      const copy = [...s]
      ;[copy[idx], copy[next]] = [copy[next], copy[idx]]
      return copy
    })
  }, [])

  // ---- Dirty detection -----------------------------------------------------
  const dirty = useMemo(() => {
    if (!isEditing) return false

    const textChanged = Object.keys(textDraft).some(
      (key) => textDraft[key] !== (persistedContent?.[key] ?? SITE_TEXT_DEFAULTS[key] ?? ''),
    )
    if (textChanged) return true

    if (
      themeDraft.headingFont !== persistedThemeFields.headingFont ||
      themeDraft.bodyFont !== persistedThemeFields.bodyFont ||
      themeDraft.brandColor !== persistedThemeFields.brandColor
    )
      return true

    const persisted = mapServices(persistedServices)
    if (servicesDraft.length !== persisted.length) return true
    return servicesDraft.some((s, i) => {
      const p = persisted[i]
      return !p || p._id !== s._id || p.name !== s.name || p.duration !== s.duration || p.price !== s.price
    })
  }, [isEditing, textDraft, themeDraft, servicesDraft, persistedContent, persistedThemeFields, persistedServices])

  // ---- Persistence ---------------------------------------------------------
  const save = useCallback(async () => {
    setSaving(true)
    try {
      const entries = Object.entries(textDraft)
        .filter(([key, value]) => value !== (persistedContent?.[key] ?? SITE_TEXT_DEFAULTS[key] ?? ''))
        .map(([key, value]) => ({ key, value }))
      if (entries.length) await setContentBatch({ entries })

      if (
        themeDraft.headingFont !== persistedThemeFields.headingFont ||
        themeDraft.bodyFont !== persistedThemeFields.bodyFont ||
        themeDraft.brandColor !== persistedThemeFields.brandColor
      ) {
        await setThemeMutation(themeDraft)
      }

      // Services: delete removed, update changed, create new, then reorder.
      const persisted = mapServices(persistedServices)
      const draftIds = new Set(servicesDraft.filter((s) => s._id).map((s) => s._id))
      for (const p of persisted) {
        if (p._id && !draftIds.has(p._id)) await removeServiceMutation({ id: p._id })
      }

      const reconciled: ServiceDraft[] = []
      for (const s of servicesDraft) {
        if (s._id) {
          const p = persisted.find((x) => x._id === s._id)
          if (p && (p.name !== s.name || p.duration !== s.duration || p.price !== s.price)) {
            await updateServiceMutation({ id: s._id, name: s.name, duration: s.duration, price: s.price })
          }
          reconciled.push(s)
        } else {
          const newId = await createService({ name: s.name, duration: s.duration, price: s.price })
          reconciled.push({ ...s, _id: newId, tempId: newId })
        }
      }
      if (reconciled.length) await reorderServices({ ids: reconciled.map((s) => s._id!) })
      setServicesDraft(reconciled)

      setJustSaved(true)
      setTimeout(() => setJustSaved(false), 2000)
    } finally {
      setSaving(false)
    }
  }, [
    textDraft,
    themeDraft,
    servicesDraft,
    persistedContent,
    persistedThemeFields,
    persistedServices,
    setContentBatch,
    setThemeMutation,
    createService,
    updateServiceMutation,
    removeServiceMutation,
    reorderServices,
  ])

  const value: SiteEditorValue = {
    isOwner,
    viewerName: viewer?.name ?? null,
    isEditing,
    open,
    close,
    dirty,
    saving,
    justSaved,
    text,
    setText,
    textBaseline,
    theme,
    themeBaseline: persistedThemeFields,
    setThemeField,
    services,
    addService,
    updateService,
    removeService,
    moveService,
    save,
    discard,
  }

  return <SiteEditorCtx.Provider value={value}>{children}</SiteEditorCtx.Provider>
}
