'use client'

import { Sprout, Plus } from 'lucide-react'

interface EmptyStateProps {
  onAdd: () => void
}

export function EmptyState({ onAdd }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center animate-fade-in">
      <div className="w-16 h-16 rounded-2xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mb-4">
        <Sprout className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
      </div>
      <h3 className="text-lg font-semibold text-violet-950 dark:text-slate-100 mb-2">
        No plants yet
      </h3>
      <p className="text-sm text-violet-600/70 dark:text-slate-400 max-w-xs mb-6">
        Start your indoor jungle by adding your first plant. We'll help you track watering schedules and growth progress.
      </p>
      <button
        onClick={onAdd}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors font-medium shadow-lg shadow-emerald-500/20"
      >
        <Plus className="w-4 h-4" />
        Add your first plant
      </button>
    </div>
  )
}