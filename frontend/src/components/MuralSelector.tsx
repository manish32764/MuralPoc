import type { MuralItem } from '../types/mural'

interface Props {
  murals: MuralItem[]
  selectedId: string | null
  onSelect: (id: string) => void
}

export function MuralSelector({ murals, selectedId, onSelect }: Props) {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <h2 className="text-lg font-semibold text-slate-700 mb-3">Your Murals</h2>
      {murals.length === 0 && (
        <p className="text-slate-400 text-sm">No murals found in your workspace.</p>
      )}
      <ul className="space-y-2 max-h-80 overflow-y-auto">
        {murals.map(mural => (
          <li key={mural.id}>
            <button
              onClick={() => onSelect(mural.id)}
              className={`w-full text-left px-4 py-2 rounded-lg border transition-colors ${
                selectedId === mural.id
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700 font-medium'
                  : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50 text-slate-700'
              }`}
            >
              {mural.title || 'Untitled Mural'}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
