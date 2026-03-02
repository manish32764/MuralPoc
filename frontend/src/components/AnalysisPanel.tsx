import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import type { Widget, AnalysisResult } from '../types/mural'
import { api } from '../services/api'

interface Props {
  muralId: string
  widgets: Widget[]
}

export function AnalysisPanel({ muralId, widgets }: Props) {
  const [result, setResult] = useState<AnalysisResult | null>(null)

  const mutation = useMutation({
    mutationFn: () => api.analyze(muralId, widgets),
    onSuccess: data => setResult(data),
  })

  const textWidgets = widgets.filter(w => w.text)

  return (
    <div className="bg-white rounded-xl shadow p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-700">AI Analysis</h2>
        <button
          onClick={() => mutation.mutate()}
          disabled={mutation.isPending || textWidgets.length === 0}
          className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-medium px-4 py-2 rounded-lg transition-colors text-sm"
        >
          {mutation.isPending ? 'Analyzing...' : 'Analyze with Azure OpenAI'}
        </button>
      </div>

      {textWidgets.length === 0 && (
        <p className="text-slate-400 text-sm">No text content to analyze in this mural.</p>
      )}

      {mutation.isError && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-600 text-sm">
          Analysis failed. Please check backend configuration and try again.
        </div>
      )}

      {result && (
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-slate-600 mb-1">Summary</h3>
            <p className="text-slate-700 text-sm leading-relaxed">{result.summary}</p>
          </div>

          {result.themes.length > 0 && (
            <div>
              <h3 className="font-semibold text-slate-600 mb-2">Themes</h3>
              <div className="flex flex-wrap gap-2">
                {result.themes.map((theme, i) => (
                  <span
                    key={i}
                    className="bg-indigo-100 text-indigo-700 text-xs font-medium px-3 py-1 rounded-full"
                  >
                    {theme}
                  </span>
                ))}
              </div>
            </div>
          )}

          {result.keyInsights.length > 0 && (
            <div>
              <h3 className="font-semibold text-slate-600 mb-2">Key Insights</h3>
              <ul className="space-y-1">
                {result.keyInsights.map((insight, i) => (
                  <li key={i} className="text-slate-700 text-sm flex gap-2">
                    <span className="text-indigo-500 mt-0.5">•</span>
                    {insight}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
