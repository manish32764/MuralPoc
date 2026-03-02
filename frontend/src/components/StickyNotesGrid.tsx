import type { Widget } from '../types/mural'

interface Props {
  widgets: Widget[]
}

const STICKY_COLORS = [
  'bg-yellow-100 border-yellow-300',
  'bg-pink-100 border-pink-300',
  'bg-blue-100 border-blue-300',
  'bg-green-100 border-green-300',
  'bg-purple-100 border-purple-300',
]

export function StickyNotesGrid({ widgets }: Props) {
  const stickyNotes = widgets.filter(w => w.type === 'sticky_note' || w.type === 'sticky-note')
  const others = widgets.filter(w => w.type !== 'sticky_note' && w.type !== 'sticky-note' && w.text)

  const all = [...stickyNotes, ...others]

  if (all.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow p-6 text-center text-slate-400">
        No text widgets found in this mural.
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow p-4">
      <h2 className="text-lg font-semibold text-slate-700 mb-3">
        Widgets ({all.length})
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-h-96 overflow-y-auto">
        {all.map((widget, i) => (
          <div
            key={widget.id}
            className={`border rounded-lg p-3 text-sm text-slate-700 break-words ${
              STICKY_COLORS[i % STICKY_COLORS.length]
            }`}
          >
            <span className="text-xs font-mono text-slate-400 block mb-1">{widget.type}</span>
            {widget.text || <span className="italic text-slate-400">empty</span>}
          </div>
        ))}
      </div>
    </div>
  )
}
