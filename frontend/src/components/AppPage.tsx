import { useState } from 'react'
import { useMurals, useWidgets, useMe } from '../hooks/useMurals'
import { MuralSelector } from './MuralSelector'
import { StickyNotesGrid } from './StickyNotesGrid'
import { AnalysisPanel } from './AnalysisPanel'

export function AppPage() {
  const [selectedMuralId, setSelectedMuralId] = useState<string | null>(null)
  const { data: user } = useMe()
  const { data: murals = [], isLoading: muralsLoading } = useMurals()
  const { data: widgets = [], isLoading: widgetsLoading } = useWidgets(selectedMuralId)

  const handleLogout = () => {
    window.location.href = '/logout'
  }

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm px-6 py-4 flex items-center justify-between">
        <div className="text-xl font-bold text-slate-800">Mural Analyzer</div>
        <div className="flex items-center gap-4">
          {user && (
            <span className="text-sm text-slate-500">{user.name || user.email}</span>
          )}
          <button
            onClick={handleLogout}
            className="text-sm text-slate-500 hover:text-slate-700 underline"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-6xl mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Sidebar: mural list */}
        <div className="md:col-span-1">
          {muralsLoading ? (
            <div className="bg-white rounded-xl shadow p-6 text-slate-400">Loading murals...</div>
          ) : (
            <MuralSelector
              murals={murals}
              selectedId={selectedMuralId}
              onSelect={setSelectedMuralId}
            />
          )}
        </div>

        {/* Main area: sticky notes + analysis */}
        <div className="md:col-span-2 space-y-6">
          {!selectedMuralId && (
            <div className="bg-white rounded-xl shadow p-10 text-center text-slate-400">
              Select a mural on the left to view its sticky notes.
            </div>
          )}

          {selectedMuralId && widgetsLoading && (
            <div className="bg-white rounded-xl shadow p-6 text-slate-400">Loading widgets...</div>
          )}

          {selectedMuralId && !widgetsLoading && (
            <>
              <StickyNotesGrid widgets={widgets} />
              <AnalysisPanel muralId={selectedMuralId} widgets={widgets} />
            </>
          )}
        </div>
      </main>
    </div>
  )
}
