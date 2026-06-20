import { useEffect, useState } from 'react'
import { useMutation, useQuery } from 'convex/react'
import { api } from '../../convex/_generated/api'
import { GOOGLE_FONTS, loadGoogleFont } from '../content/googleFonts'
import { SITE_TEXT_GROUPS, SITE_TEXT_DEFAULTS } from '../content/siteText'
import { ServicesEditor } from './ServicesEditor'

const TABS = ['Theme', 'Text', 'Services'] as const

export function SiteEditorView() {
  const [tab, setTab] = useState<(typeof TABS)[number]>('Theme')

  return (
    <div className="p-8">
      <p className="text-xs uppercase tracking-[0.2em] text-brand-500">Site</p>
      <h1 className="mb-8 font-display text-3xl tracking-tightest">Edit your website</h1>

      <div className="mb-8 flex gap-1 border-b border-ink/10">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2.5 text-sm transition-colors ${
              tab === t ? 'border-b-2 border-brand-500 text-brand-500' : 'text-ink/50 hover:text-ink'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'Theme' && <ThemeEditor />}
      {tab === 'Text' && <TextEditor />}
      {tab === 'Services' && <ServicesEditor />}
    </div>
  )
}

function ThemeEditor() {
  const theme = useQuery(api.site.getTheme)
  if (theme === undefined) return null
  return <ThemeForm initial={theme} />
}

function ThemeForm({ initial }: { initial: { headingFont: string; bodyFont: string; brandColor: string } | null }) {
  const setTheme = useMutation(api.site.setTheme)

  const [headingFont, setHeadingFont] = useState(initial?.headingFont ?? 'Fraunces')
  const [bodyFont, setBodyFont] = useState(initial?.bodyFont ?? 'Inter')
  const [brandColor, setBrandColor] = useState(initial?.brandColor ?? '#9a1b2e')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    loadGoogleFont(headingFont)
  }, [headingFont])
  useEffect(() => {
    loadGoogleFont(bodyFont)
  }, [bodyFont])

  async function handleSave() {
    await setTheme({ headingFont, bodyFont, brandColor })
    setSaved(true)
    setTimeout(() => setSaved(false), 1500)
  }

  return (
    <div className="max-w-xl">
      <div className="mb-6 flex flex-col gap-2">
        <span className="text-xs uppercase tracking-[0.15em] text-ink/50">Heading font</span>
        <select
          value={headingFont}
          onChange={(e) => setHeadingFont(e.target.value)}
          style={{ fontFamily: `'${headingFont}', serif` }}
          className="border border-ink/15 bg-white px-3 py-2 text-lg outline-none focus:border-brand-500"
        >
          {GOOGLE_FONTS.map((f) => (
            <option key={f} value={f} style={{ fontFamily: `'${f}'` }}>
              {f}
            </option>
          ))}
        </select>
        <p className="text-2xl" style={{ fontFamily: `'${headingFont}', serif` }}>
          Skin is the canvas.
        </p>
      </div>

      <div className="mb-6 flex flex-col gap-2">
        <span className="text-xs uppercase tracking-[0.15em] text-ink/50">Body font</span>
        <select
          value={bodyFont}
          onChange={(e) => setBodyFont(e.target.value)}
          style={{ fontFamily: `'${bodyFont}', sans-serif` }}
          className="border border-ink/15 bg-white px-3 py-2 text-lg outline-none focus:border-brand-500"
        >
          {GOOGLE_FONTS.map((f) => (
            <option key={f} value={f} style={{ fontFamily: `'${f}'` }}>
              {f}
            </option>
          ))}
        </select>
        <p className="text-sm" style={{ fontFamily: `'${bodyFont}', sans-serif` }}>
          Bespoke facials, advanced skin therapy, and an artist's eye.
        </p>
      </div>

      <div className="mb-8 flex flex-col gap-2">
        <span className="text-xs uppercase tracking-[0.15em] text-ink/50">Brand color</span>
        <div className="flex items-center gap-3">
          <input
            type="color"
            value={brandColor}
            onChange={(e) => setBrandColor(e.target.value)}
            className="h-11 w-16 cursor-pointer border border-ink/15"
          />
          <input
            value={brandColor}
            onChange={(e) => setBrandColor(e.target.value)}
            className="border border-ink/15 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
          />
        </div>
      </div>

      <button
        onClick={handleSave}
        className="bg-brand-500 px-6 py-2.5 text-sm uppercase tracking-[0.15em] text-paper transition-colors hover:bg-brand-600"
      >
        {saved ? 'Saved' : 'Save theme'}
      </button>
    </div>
  )
}

function TextEditor() {
  const content = useQuery(api.site.listContent)
  if (content === undefined) return null
  return <TextForm initial={content} />
}

function TextForm({ initial }: { initial: Record<string, string> }) {
  const setContentBatch = useMutation(api.site.setContentBatch)
  const [values, setValues] = useState<Record<string, string>>({ ...SITE_TEXT_DEFAULTS, ...initial })
  const [saved, setSaved] = useState(false)
  const [openGroup, setOpenGroup] = useState(SITE_TEXT_GROUPS[0].id)

  async function handleSave() {
    const entries = Object.entries(values).map(([key, value]) => ({ key, value }))
    await setContentBatch({ entries })
    setSaved(true)
    setTimeout(() => setSaved(false), 1500)
  }

  return (
    <div className="max-w-3xl">
      <div className="mb-6 flex flex-wrap gap-2">
        {SITE_TEXT_GROUPS.map((g) => (
          <button
            key={g.id}
            onClick={() => setOpenGroup(g.id)}
            className={`px-3 py-1.5 text-xs uppercase tracking-[0.1em] transition-colors ${
              openGroup === g.id ? 'bg-ink text-paper' : 'border border-ink/15 text-ink/60 hover:bg-ink/5'
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      {SITE_TEXT_GROUPS.filter((g) => g.id === openGroup).map((group) => (
        <div key={group.id} className="mb-8 flex flex-col gap-4">
          {group.fields.map((field) => (
            <label key={field.key} className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-[0.15em] text-ink/50">{field.label}</span>
              {field.multiline ? (
                <textarea
                  rows={3}
                  value={values[field.key] ?? ''}
                  onChange={(e) => setValues((v) => ({ ...v, [field.key]: e.target.value }))}
                  className="border border-ink/15 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
                />
              ) : (
                <input
                  value={values[field.key] ?? ''}
                  onChange={(e) => setValues((v) => ({ ...v, [field.key]: e.target.value }))}
                  className="border border-ink/15 bg-white px-3 py-2 text-sm outline-none focus:border-brand-500"
                />
              )}
            </label>
          ))}
        </div>
      ))}

      <button
        onClick={handleSave}
        className="bg-brand-500 px-6 py-2.5 text-sm uppercase tracking-[0.15em] text-paper transition-colors hover:bg-brand-600"
      >
        {saved ? 'Saved' : 'Save changes'}
      </button>
    </div>
  )
}
