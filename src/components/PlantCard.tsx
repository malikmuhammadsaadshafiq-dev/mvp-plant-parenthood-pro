'use client'

import { Plant } from '@/app/page'
import { Droplets, MapPin, TrendingUp, Calendar, ChevronRight } from 'lucide-react'
import { cn, daysUntil, formatDate } from '@/lib/utils'

interface PlantCardProps {
  plant: Plant
  onClick: () => void
  onWater: (e: React.MouseEvent) => void
  onDelete: (e: React.MouseEvent) => void
  isDeleting?: boolean
}

export function PlantCard({ plant, onClick, onWater, onDelete, isDeleting }: PlantCardProps) {
  const daysToWater = daysUntil(plant.nextWater)
  const needsWater = daysToWater <= 0
  const isUrgent = daysToWater <= -2

  return (
    <div 
      onClick={onClick}
      className={cn(
        'group relative bg-white/60 dark:bg-slate-800/60 backdrop-blur-lg rounded-xl border border-violet-200/50 dark:border-slate-700/50 p-4 cursor-pointer transition-all duration-200',
        'hover:bg-white/80 dark:hover:bg-slate-800/80 hover:border-violet-300 dark:hover:border-slate-600',
        'hover:shadow-lg hover:shadow-violet-500/10',
        isDeleting && 'opacity-0 scale-95 pointer-events-none'
      )}
    >
      <div className="flex gap-4">
        <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-violet-100 dark:bg-slate-700 flex-shrink-0">
          {plant.image ? (
            <img 
              src={plant.image} 
              alt={plant.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-violet-400">
              <TrendingUp className="w-8 h-8" />
            </div>
          )}
          {needsWater && (
            <div className={cn(
              'absolute top-1 right-1 w-3 h-3 rounded-full',
              isUrgent ? 'bg-red-500 animate-pulse' : 'bg-amber-500'
            )} />
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-violet-950 dark:text-slate-100 truncate text-base">
            {plant.name}
          </h3>
          <p className="text-sm text-violet-600/70 dark:text-slate-400 truncate">
            {plant.species}
          </p>
          
          <div className="flex items-center gap-3 mt-2 text-xs text-violet-500/80 dark:text-slate-500">
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {plant.room}
            </span>
            <span className="flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              {plant.height}cm
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className={cn(
          'flex items-center gap-2 text-sm font-medium',
          needsWater ? (isUrgent ? 'text-red-600' : 'text-amber-600') : 'text-emerald-600'
        )}>
          <Droplets className="w-4 h-4" />
          {needsWater 
            ? (isUrgent ? `Overdue by ${Math.abs(daysToWater)} days` : 'Due today') 
            : `${daysToWater} days left`
          }
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={onWater}
            className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors"
            title="Mark as watered"
          >
            <Droplets className="w-4 h-4" />
          </button>
          <button
            onClick={onDelete}
            className="p-2 rounded-lg bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/50 transition-colors opacity-0 group-hover:opacity-100"
            title="Delete plant"
          >
            <span className="sr-only">Delete</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}