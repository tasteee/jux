import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { useSiteEditor } from '../content/SiteEditorContext'
import type { ThemeDraft } from '../content/SiteEditorContext'
import { FONT_GROUPS, loadGoogleFont } from '../content/googleFonts'
import { SITE_TEXT_GROUPS } from '../content/siteText'
import { PANEL_WIDTH } from './panel'

type Tab = 'Appearance' | 'Content' | 'Services'
const TABS: Tab[] = ['Appearance', 'Content', 'Services']

export function EditorPanel() {
  const { isEditing, close, dirty, saving, justSaved, save, discard } = useSiteEditor()
  const [tab, setTab] = useState<Tab>('Appearance')

  const selectTab = (t: Tab) => {
    setTab(t)
    // Jump the page to the matching section so she can see what she's editing.
    if (t === 'Services') scrollToSection('services')
  }

  // Lock body scroll-chaining? No — the page stays interactive on purpose.
  return (
    <aside
      aria-hidden={!isEditing}
      style={{ width: PANEL_WIDTH, transform: isEditing ? 'translateX(0)' : 'translateX(100%)' }}
      className="fixed right-0 top-0 z-[60] flex h-screen flex-col border-l border-ink/15 bg-paper transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-ink/12 px-5 py-4">
        <div>
          <p className="ui-eyebrow">Site editor</p>
          <p className="font-display text-lg leading-tight tracking-tightest">Edit your site</p>
        </div>
        <button onClick={close} className="ui-icon-btn" aria-label="Close editor">
          ✕
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-ink/12 px-5 pt-3">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => selectTab(t)}
            className={`relative -mb-px px-3 pb-3 pt-1 text-sm font-medium transition-colors ${
              tab === t ? 'text-ink' : 'text-ink/45 hover:text-ink'
            }`}
          >
            {t}
            {tab === t && <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-brand-500" />}
          </button>
        ))}
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto px-5 py-5">
        {tab === 'Appearance' && <AppearanceTab />}
        {tab === 'Content' && <ContentTab />}
        {tab === 'Services' && <ServicesTab />}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between gap-3 border-t border-ink/12 px-5 py-4">
        <span className="text-xs text-ink/45">
          {justSaved ? 'All changes saved' : dirty ? 'Unsaved changes' : 'Up to date'}
        </span>
        <div className="flex items-center gap-2">
          <button onClick={discard} disabled={!dirty || saving} className="ui-btn-ghost">
            Discard
          </button>
          <button onClick={save} disabled={!dirty || saving} className="ui-btn-primary">
            {saving ? 'Saving…' : justSaved ? 'Saved ✓' : 'Save changes'}
          </button>
        </div>
      </div>
    </aside>
  )
}

function Field({
  label,
  children,
  hint,
  onReset,
}: {
  label: string
  children: ReactNode
  hint?: string
  /** When provided, the field differs from its saved value: show a Reset button. */
  onReset?: () => void
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="flex items-center justify-between gap-2">
        <span className="ui-label">{label}</span>
        {onReset && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              onReset()
            }}
            className="text-[11px] font-medium text-ink/40 underline-offset-2 transition-colors hover:text-brand-500 hover:underline"
          >
            Reset
          </button>
        )}
      </span>
      {children}
      {hint && <span className="text-xs text-ink/40">{hint}</span>}
    </label>
  )
}

function ImageField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [broken, setBroken] = useState(false)
  const url = value.trim()
  return (
    <div className="flex flex-col gap-2">
      <input
        value={value}
        onChange={(e) => {
          setBroken(false)
          onChange(e.target.value)
        }}
        placeholder="https://…/photo.jpg"
        className="ui-field"
      />
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-ink/12 bg-ink-soft/40">
        {url && !broken ? (
          <>
            <img
              src={url}
              alt=""
              onError={() => setBroken(true)}
              className="site-photo h-full w-full object-cover"
            />
            <div className="site-photo-tint pointer-events-none absolute inset-0" />
          </>
        ) : (
          <span className="absolute inset-0 flex items-center justify-center text-center text-xs text-ink/40">
            {url ? "Couldn't load this image" : 'No image — placeholder shown on site'}
          </span>
        )}
      </div>
    </div>
  )
}

function FontSelect({
  value,
  onChange,
  preview,
}: {
  value: string
  onChange: (v: string) => void
  preview: string
}) {
  useEffect(() => {
    loadGoogleFont(value)
  }, [value])
  return (
    <div className="flex flex-col gap-2">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ fontFamily: `'${value}'` }}
        className="ui-field"
      >
        {FONT_GROUPS.map((group) => (
          <optgroup key={group.category} label={group.category}>
            {group.fonts.map((f) => (
              <option key={f} value={f} style={{ fontFamily: `'${f}'` }}>
                {f}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
      <p className="truncate rounded-lg border border-ink/12 bg-white px-3 py-2 text-lg" style={{ fontFamily: `'${value}'` }}>
        {preview}
      </p>
    </div>
  )
}

function AppearanceTab() {
  const { theme, themeBaseline, setThemeField } = useSiteEditor()
  const set = (field: keyof ThemeDraft) => (v: string) => setThemeField(field, v)
  const resetProps = (field: keyof ThemeDraft) =>
    theme[field] !== themeBaseline[field]
      ? { onReset: () => setThemeField(field, themeBaseline[field]) }
      : {}

  return (
    <div className="flex flex-col gap-6">
      <Field label="Heading font" {...resetProps('headingFont')}>
        <FontSelect value={theme.headingFont} onChange={set('headingFont')} preview="Skin is the canvas." />
      </Field>
      <Field label="Body font" {...resetProps('bodyFont')}>
        <FontSelect value={theme.bodyFont} onChange={set('bodyFont')} preview="Bespoke facials & advanced skin therapy." />
      </Field>
      <Field label="Brand color" hint="Applied across your site and dashboard accents." {...resetProps('brandColor')}>
        <div className="flex items-center gap-3">
          <input
            type="color"
            value={theme.brandColor}
            onChange={(e) => setThemeField('brandColor', e.target.value)}
            className="h-10 w-12 cursor-pointer rounded-lg border border-ink/15 bg-white p-1"
          />
          <input
            value={theme.brandColor}
            onChange={(e) => setThemeField('brandColor', e.target.value)}
            className="ui-field font-mono uppercase"
          />
        </div>
      </Field>
    </div>
  )
}

// Maps a content section to the on-page anchor to scroll to when it's selected.
const SECTION_ANCHORS: Record<string, string> = {
  nav: 'top',
  hero: 'top',
  philosophy: 'philosophy',
  services: 'services',
  about: 'about',
  gallery: 'gallery',
  testimonials: 'testimonials',
  booking: 'booking',
  footer: 'site-footer',
}

function scrollToSection(groupId: string) {
  const anchor = SECTION_ANCHORS[groupId]
  // Let the panel re-render before scrolling the page behind it.
  requestAnimationFrame(() => {
    if (!anchor || anchor === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  })
}

function ContentTab() {
  const { text, setText, textBaseline } = useSiteEditor()
  const [groupId, setGroupId] = useState(SITE_TEXT_GROUPS[0].id)
  const group = SITE_TEXT_GROUPS.find((g) => g.id === groupId) ?? SITE_TEXT_GROUPS[0]

  const selectSection = (id: string) => {
    setGroupId(id)
    scrollToSection(id)
  }

  return (
    <div className="flex flex-col gap-5">
      <Field label="Section">
        <select value={groupId} onChange={(e) => selectSection(e.target.value)} className="ui-field">
          {SITE_TEXT_GROUPS.map((g) => (
            <option key={g.id} value={g.id}>
              {g.label}
            </option>
          ))}
        </select>
      </Field>

      <div className="flex flex-col gap-4">
        {group.fields.map((field) => {
          const changed = text(field.key) !== textBaseline(field.key)
          const onReset = changed ? () => setText(field.key, textBaseline(field.key)) : undefined
          return (
            <Field key={field.key} label={field.label} hint={field.hint} onReset={onReset}>
              {field.kind === 'image' ? (
                <ImageField value={text(field.key)} onChange={(v) => setText(field.key, v)} />
              ) : field.multiline ? (
                <textarea
                  rows={3}
                  value={text(field.key)}
                  onChange={(e) => setText(field.key, e.target.value)}
                  className="ui-field resize-none"
                />
              ) : (
                <input
                  value={text(field.key)}
                  onChange={(e) => setText(field.key, e.target.value)}
                  className="ui-field"
                />
              )}
            </Field>
          )
        })}
      </div>
    </div>
  )
}

function ServicesTab() {
  const { services, addService, updateService, removeService, moveService } = useSiteEditor()

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3">
        {services.length === 0 && (
          <p className="rounded-lg border border-dashed border-ink/15 px-4 py-6 text-center text-sm text-ink/40">
            No services yet. Add your first treatment below.
          </p>
        )}
        {services.map((s, i) => (
          <div key={s.tempId} className="ui-card flex flex-col gap-2.5 p-3.5">
            <div className="flex items-center justify-between">
              <span className="ui-label">Service {String(i + 1).padStart(2, '0')}</span>
              <div className="flex items-center gap-0.5">
                <button
                  onClick={() => moveService(s.tempId, -1)}
                  disabled={i === 0}
                  className="ui-icon-btn h-7 w-7 text-sm disabled:opacity-30"
                  aria-label="Move up"
                >
                  ↑
                </button>
                <button
                  onClick={() => moveService(s.tempId, 1)}
                  disabled={i === services.length - 1}
                  className="ui-icon-btn h-7 w-7 text-sm disabled:opacity-30"
                  aria-label="Move down"
                >
                  ↓
                </button>
                <button
                  onClick={() => removeService(s.tempId)}
                  className="ml-1 px-1.5 text-xs text-ink/40 transition-colors hover:text-brand-500"
                >
                  Remove
                </button>
              </div>
            </div>
            <input
              value={s.name}
              onChange={(e) => updateService(s.tempId, { name: e.target.value })}
              placeholder="Service name"
              className="ui-field"
            />
            <div className="flex gap-2">
              <input
                value={s.duration}
                onChange={(e) => updateService(s.tempId, { duration: e.target.value })}
                placeholder="75 min"
                className="ui-field"
              />
              <input
                value={s.price}
                onChange={(e) => updateService(s.tempId, { price: e.target.value })}
                placeholder="$165"
                className="ui-field w-28"
              />
            </div>
          </div>
        ))}
      </div>

      <button onClick={addService} className="ui-btn-secondary w-full">
        + Add service
      </button>
    </div>
  )
}
