'use client'

import { useState, useRef } from 'react'
import { Camera, X, Upload } from 'lucide-react'
import { cn } from '@/lib/utils'

interface CareFormProps {
  onSubmit: (data: {
    moisture: number
    height: number
    photo?: string
    notes: string
    date: string
  }) => void
  onCancel: () => void
  currentHeight: number
}

export function CareForm({ onSubmit, onCancel, currentHeight }: CareFormProps) {
  const [moisture, setMoisture] = useState(50)
  const [height, setHeight] = useState(currentHeight)
  const [notes, setNotes] = useState('')
  const [photo, setPhoto] = useState<string>()
  const [dragActive, setDragActive] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFile = (file: File) => {
    if (file.size > 5 * 1024 * 1024) {
      alert('Image must be smaller than 5MB')
      return
    }
    const reader = new FileReader()
    reader.onload = (e) => setPhoto(e.target?.result as string)
    reader.readAsDataURL(file)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({
      moisture,
      height,
      photo,
      notes,
      date: new Date().toISOString().split('T')[0]
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-violet-950 dark:text-slate-200 mb-2">
          Soil Moisture Level
        </label>
        <input
          type="range"
          min="0"
          max="100"
          value={moisture}
          onChange={(e) => setMoisture(Number(e.target.value))}
          className="w-full h-2 bg-violet-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
        />
        <div className="flex justify-between text-xs text-violet-500 dark:text-slate-500 mt-1">
          <span>Dry (0%)</span>
          <span className="font-medium text-emerald-600">{moisture}%</span>
          <span>Saturated (100%)</span>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-violet-950 dark:text-slate-200 mb-2">
          Current Height (cm)
        </label>
        <input
          type="number"
          value={height}
          onChange={(e) => setHeight(Number(e.target.value))}
          min="1"
          max="500"
          className="w-full px-3 py-2 rounded-lg border border-violet-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 text-violet-950 dark:text-slate-100 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-violet-950 dark:text-slate-200 mb-2">
          Photo
        </label>
        <div
          onDragOver={(e) => { e.preventDefault(); setDragActive(true) }}
          onDragLeave={() => setDragActive(false)}
          onDrop={(e) => { 
            e.preventDefault(); 
            setDragActive(false); 
            if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]) 
          }}
          onClick={() => fileInputRef.current?.click()}
          className={cn(
            'relative border-2 border-dashed rounded-lg p-6 cursor-pointer transition-colors text-center',
            dragActive 
              ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-900/20' 
              : 'border-violet-200 dark:border-slate-700 hover:border-violet-300 dark:hover:border-slate-600',
            photo && 'border-solid border-emerald-500 bg-emerald-50/30 dark:bg-emerald-900/20'
          )}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
            className="hidden"
          />
          {photo ? (
            <div className="relative">
              <img src={photo} alt="Preview" className="max-h-32 mx-auto rounded-lg object-cover" />
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); setPhoto(undefined) }}
                className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <>
              <Upload className="w-8 h-8 mx-auto text-violet-400 dark:text-slate-500 mb-2" />
              <p className="text-sm text-violet-600 dark:text-slate-400">
                Drop photo here or click to browse
              </p>
              <p className="text-xs text-violet-400 dark:text-slate-500 mt-1">
                PNG, JPG up to 5MB
              </p>
            </>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-violet-950 dark:text-slate-200 mb-2">
          Notes
        </label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="e.g., New leaf unfurling, moved to brighter spot..."
          rows={3}
          className="w-full px-3 py-2 rounded-lg border border-violet-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 text-violet-950 dark:text-slate-100 placeholder:text-violet-400/50 dark:placeholder:text-slate-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all resize-none"
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 px-4 py-2 rounded-lg border border-violet-200 dark:border-slate-700 text-violet-700 dark:text-slate-300 hover:bg-violet-50 dark:hover:bg-slate-800 transition-colors font-medium"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors font-medium shadow-lg shadow-emerald-500/20"
        >
          Save Entry
        </button>
      </div>
    </form>
  )
}