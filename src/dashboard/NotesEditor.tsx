import { useEffect, useRef, useState } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import { BubbleMenu } from '@tiptap/react/menus'
import StarterKit from '@tiptap/starter-kit'
import Underline from '@tiptap/extension-underline'
import Placeholder from '@tiptap/extension-placeholder'
import { useMutation } from 'convex/react'
import { api } from '../../convex/_generated/api'
import type { Id } from '../../convex/_generated/dataModel'

export function NotesEditor({ clientId, initialContent }: { clientId: Id<'clients'>; initialContent?: string }) {
  const updateNotes = useMutation(api.clients.updateNotes)
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved'>('idle')
  const saveTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Placeholder.configure({ placeholder: 'Start typing session notes…' }),
    ],
    content: initialContent ? JSON.parse(initialContent) : '',
    onUpdate: ({ editor }) => {
      setStatus('saving')
      if (saveTimeout.current) clearTimeout(saveTimeout.current)
      saveTimeout.current = setTimeout(async () => {
        await updateNotes({ id: clientId, notesContent: JSON.stringify(editor.getJSON()) })
        setStatus('saved')
      }, 800)
    },
  })

  useEffect(() => {
    return () => {
      if (saveTimeout.current) clearTimeout(saveTimeout.current)
    }
  }, [])

  if (!editor) return null

  const btn = (active: boolean) =>
    `px-2.5 py-1.5 text-xs font-medium uppercase tracking-[0.1em] transition-colors ${
      active ? 'bg-brand-500 text-paper' : 'text-ink/60 hover:bg-ink/[0.05]'
    }`

  return (
    <div>
      <div className="mb-2.5 flex items-center justify-between">
        <span className="ui-eyebrow">Client notes</span>
        <span className="text-xs text-ink/35">
          {status === 'saving' ? 'Saving…' : status === 'saved' ? 'Saved' : ''}
        </span>
      </div>

      {editor && (
        <BubbleMenu editor={editor} className="flex overflow-hidden rounded-lg border border-ink/15 bg-white">
          <button onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} className={btn(editor.isActive('heading', { level: 2 }))}>
            H1
          </button>
          <button onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} className={btn(editor.isActive('heading', { level: 3 }))}>
            H2
          </button>
          <button onClick={() => editor.chain().focus().setParagraph().run()} className={btn(editor.isActive('paragraph'))}>
            Body
          </button>
          <span className="my-1.5 w-px bg-ink/10" />
          <button onClick={() => editor.chain().focus().toggleBold().run()} className={btn(editor.isActive('bold'))}>
            B
          </button>
          <button onClick={() => editor.chain().focus().toggleItalic().run()} className={btn(editor.isActive('italic'))}>
            I
          </button>
          <button onClick={() => editor.chain().focus().toggleUnderline().run()} className={btn(editor.isActive('underline'))}>
            U
          </button>
          <button onClick={() => editor.chain().focus().toggleStrike().run()} className={btn(editor.isActive('strike'))}>
            S
          </button>
        </BubbleMenu>
      )}

      <div className="ui-card min-h-[280px] px-6 py-5 text-sm leading-relaxed transition-colors focus-within:border-ink/25">
        <EditorContent editor={editor} />
      </div>
    </div>
  )
}
