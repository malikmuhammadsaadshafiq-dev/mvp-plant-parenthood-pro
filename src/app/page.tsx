'use client'

import { useState, useEffect, useCallback } from 'react'
import { 
  Leaf, 
  Droplets, 
  Home, 
  Settings, 
  Plus, 
  Search, 
  Trash2, 
  TrendingUp,
  Calendar,
  MapPin,
  Download,
  X,
  ChevronRight,
  Sun,
  Moon,
  Camera,
  Droplet,
  Sprout,
  Activity
} from 'lucide-react'
import { detectPlantSpecies, askAI } from '@/lib/ai'
import { cn, formatDate, daysUntil, generateId } from '@/lib/utils'
import { PlantCard } from '@/components/PlantCard'
import { CareForm } from '@/components/CareForm'
import { EmptyState } from '@/components/EmptyState'

export interface CareLog {
  id: string
  date: string
  moisture: number
  height: number
  photo?: string
  notes: string
}

export interface Plant {
  id: string
  name: string
  species: string
  scientificName: string
  room: string
  image: string
  height: number
  lastWatered: string
  nextWater: string
  moistureLevel: number
  addedDate: string
  careLogs: CareLog[]
  waterFrequency: number
  sunlight: string
  careLevel: string
}

const INITIAL_PLANTS: Plant[] = [
  {
    id: '1',
    name: 'Monty',
    species: 'Monstera Deliciosa',
    scientificName: 'Monstera deliciosa',
    room: 'Living Room',
    image: '',
    height: 45,
    lastWatered: '2024-03-13',
    nextWater: '2024-03-20',
    moistureLevel: 35,
    addedDate: '2024-01-15',
    waterFrequency: 7,
    sunlight: 'Bright indirect light',
    careLevel: 'easy',
    careLogs: [
      { id: 'c1', date: '2024-03-13', moisture: 40, height: 45, notes: 'Watered thoroughly until drainage' }
    ]
  },
  {
    id: '2',
    name: 'Fiona',
    species: 'Fiddle Leaf Fig',
    scientificName: 'Ficus lyrata',
    room: 'Bedroom',
    image: '',
    height: 120,
    lastWatered: '2024-03-10',
    nextWater: '2024-03-17',
    moistureLevel: 25,
    addedDate: '2023-11-20',
    waterFrequency: 7,
    sunlight: 'Bright direct light',
    careLevel: 'hard',
    careLogs: []
  },
  {
    id: '3',
    name: 'Spike',
    species: 'Snake Plant',
    scientificName: 'Sansevieria trifasciata',
    room: 'Office',
    image: '',
    height: 60,
    lastWatered: '2024-03-01',
    nextWater: '2024-03-22',
    moistureLevel: 15,
    addedDate: '2024-02-01',
    waterFrequency: 21,
    sunlight: 'Low to bright indirect',
    careLevel: 'easy',
    careLogs: []
  },
  {
    id: '4',
    name: 'Pothos Pearl',
    species: 'Golden Pothos',
    scientificName: 'Epipremnum aureum',
    room: 'Kitchen',
    image: '',
    height: 25,
    lastWatered: '2024-03-12',
    nextWater: '2024-03-19',
    moistureLevel: 55,
    addedDate: '2024-02-10',
    waterFrequency: 7,
    sunlight: 'Medium indirect light',
    careLevel: 'easy',
    careLogs: []
  },
  {
    id: '5',
    name: 'Lily',
    species: 'Peace Lily',
    scientificName: 'Spathiphyllum',
    room: 'Bathroom',
    image: '',
    height: 35,
    lastWatered: '2024-03-14',
    nextWater: '2024-03-16',
    moistureLevel: 65,
    addedDate: '2024-01-05',
    waterFrequency: 3,
    sunlight: 'Low to medium indirect',
    careLevel: 'medium',
    careLogs: []
  },
  {
    id: '6',
    name: 'Ruby',
    species: 'Rubber Plant',
    scientificName: 'Ficus elastica',
    room: 'Living Room',
    image: '',
    height: 80,
    lastWatered: '2024-03-11',
    nextWater: '2024-03-18',
    moistureLevel: 40,
    addedDate: '2023-12-10',
    waterFrequency: 7,
    sunlight: 'Bright indirect light',
    careLevel: 'medium',
    careLogs: []
  },
  {
    id: '7',
    name: 'Spidey',
    species: 'Spider Plant',
    scientificName: 'Chlorophytum comosum',
    room: 'Bedroom',
    image: '',
    height: 20,
    lastWatered: '2024-03-08',
    nextWater: '2024-03-15',
    moistureLevel: 45,
    addedDate: '2024-02-20',
    waterFrequency: 7,
    sunlight: 'Bright indirect light',
    careLevel: 'easy',
    careLogs: []
  },
  {
    id: '8',
    name: 'Zara',
    species: 'ZZ Plant',
    scientificName: 'Zamioculcas zamiifolia',
    room: 'Office',
    image: '',
    height: 50,
    lastWatered: '2024-02-28',
    nextWater: '2024-03-28',
    moistureLevel: 20,
    addedDate: '2024-01-20',
    waterFrequency: 30,
    sunlight: 'Low to bright indirect',
    careLevel: 'easy',
    careLogs: []
  },
  {
    id: '9',
    name: 'Phil',
    species: 'Heartleaf Philodendron',
    scientificName: 'Philodendron hederaceum',
    room: 'Living Room',
    image: '',
    height: 40,
    lastWatered: '2024-03-12',
    nextWater: '2024-03-19',
    moistureLevel: 50,
    addedDate: '2024-02-15',
    waterFrequency: 7,
    sunlight: 'Medium indirect light',
    careLevel: 'easy',
    careLogs: []
  },
  {
    id: '10',
    name: 'Aloe',
    species: 'Aloe Vera',
    scientificName: 'Aloe barbadensis miller',
    room: 'Kitchen',
    image: '',
    height: 15,
    lastWatered: '2024-03-05',
    nextWater: '2024-03-19',
    moistureLevel: 10,
    addedDate: '2024-01-25',
    waterFrequency: 14,
    sunlight: 'Bright direct light',
    careLevel: 'easy',
    careLogs: []
  },
  {
    id: '11',
    name: 'Jade',
    species: 'Jade Plant',
    scientificName: 'Crassula ovata',
    room: 'Bedroom',
    image: '',
    height: 30,
    lastWatered: '2024-03-07',
    nextWater: '2024-03-21',
    moistureLevel: 15,
    addedDate: '2024-02-05',
    waterFrequency: 14,
    sunlight: 'Bright direct light',
    careLevel: 'easy',
    careLogs: []
  },
  {
    id: '12',
    name: 'Fernie',
    species: 'Boston Fern',
    scientificName: 'Nephrolepis exaltata',
    room: 'Bathroom',
    image: '',
    height: 45,
    lastWatered: '2024-03-13',
    nextWater: '2024-03-15',
    moistureLevel: 70,
    addedDate: '2024-01-10',
    waterFrequency: 2,
    sunlight: 'Bright indirect light',
    careLevel: 'hard',
    careLogs: []
  }
]

export default function Home() {
  const [activeTab, setActiveTab] = useState<'home' | 'dashboard' | 'settings'>('home')
  const [plants, setPlants] = useState<Plant[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<'name' | 'nextWater' | 'added'>('nextWater')
  const [darkMode, setDarkMode] = useState(false)
  const [userName, setUserName] = useState('Plant Parent')
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null)
  
  // Modals
  const [showAddModal, setShowAddModal] = useState(false)
  const [showCareModal, setShowCareModal] = useState(false)
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null)
  
  // Add form state
  const [newPlantName, setNewPlantName] = useState('')
  const [newPlantRoom, setNewPlantRoom] = useState('Living Room')
  const [newPlantImage, setNewPlantImage] = useState('')
  const [detectingSpecies, setDetectingSpecies] = useState(false)
  const [formErrors, setFormErrors] = useState<{name?: string}>({})
  const fileInputRef = useState<HTMLInputElement | null>(null)

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('plants')
    const savedDark = localStorage.getItem('darkMode')
    const savedName = localStorage.getItem('userName')
    
    if (saved) {
      try {
        setPlants(JSON.parse(saved))
      } catch {
        setPlants(INITIAL_PLANTS)
      }
    } else {
      setPlants(INITIAL_PLANTS)
    }
    
    if (savedDark) setDarkMode(savedDark === 'true')
    if (savedName) setUserName(savedName)
    
    setTimeout(() => setLoading(false), 800)
  }, [])

  // Save to localStorage
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('plants', JSON.stringify(plants))
    }
  }, [plants, loading])

  useEffect(() => {
    localStorage.setItem('darkMode', String(darkMode))
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  useEffect(() => {
    localStorage.setItem('userName', userName)
  }, [userName])

  // Toast auto-hide
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000)
      return () => clearTimeout(timer)
    }
  }, [toast])

  const filteredPlants = plants
    .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                 p.species.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name)
      if (sortBy === 'nextWater') return new Date(a.nextWater).getTime() - new Date(b.nextWater).getTime()
      return new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime()
    })

  const needsWaterCount = plants.filter(p => daysUntil(p.nextWater) <= 0).length
  const totalPlants = plants.length
  const avgHeight = plants.length > 0 ? Math.round(plants.reduce((acc, p) => acc + p.height, 0) / plants.length) : 0

  const handleDelete = (id: string) => {
    setDeletingId(id)
    setTimeout(() => {
      setPlants(prev => prev.filter(p => p.id !== id))
      setDeletingId(null)
      setToast({ message: 'Plant removed successfully', type: 'success' })
    }, 300)
  }

  const handleWater = (plant: Plant) => {
    const today = new Date().toISOString().split('T')[0]
    const nextDate = new Date()
    nextDate.setDate(nextDate.getDate() + plant.waterFrequency)
    
    setPlants(prev => prev.map(p => {
      if (p.id === plant.id) {
        return {
          ...p,
          lastWatered: today,
          nextWater: nextDate.toISOString().split('T')[0],
          moistureLevel: 80,
          careLogs: [...p.careLogs, {
            id: generateId(),
            date: today,
            moisture: 80,
            height: p.height,
            notes: 'Watered via quick action'
          }]
        }
      }
      return p
    }))
    setToast({ message: `${plant.name} watered! Next watering in ${plant.waterFrequency} days`, type: 'success' })
  }

  const handleAddPlant = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newPlantName.trim()) {
      setFormErrors({ name: 'Plant name is required' })
      return
    }

    setDetectingSpecies(true)
    try {
      const species = await detectPlantSpecies(newPlantName)
      const today = new Date().toISOString().split('T')[0]
      const nextDate = new Date()
      nextDate.setDate(nextDate.getDate() + species.waterFrequency)

      const newPlant: Plant = {
        id: generateId(),
        name: newPlantName,
        species: species.commonName,
        scientificName: species.scientificName,
        room: newPlantRoom,
        image: newPlantImage,
        height: 20,
        lastWatered: today,
        nextWater: nextDate.toISOString().split('T')[0],
        moistureLevel: 50,
        addedDate: today,
        waterFrequency: species.waterFrequency,
        sunlight: species.sunlight,
        careLevel: species.careLevel,
        careLogs: []
      }

      setPlants(prev => [newPlant, ...prev])
      setShowAddModal(false)
      setNewPlantName('')
      setNewPlantImage('')
      setFormErrors({})
      setToast({ message: `${newPlant.name} added to your garden`, type: 'success' })
    } catch {
      setToast({ message: 'Failed to detect species. Please try again.', type: 'error' })
    } finally {
      setDetectingSpecies(false)
    }
  }

  const handleCareSubmit = (data: {
    moisture: number
    height: number
    photo?: string
    notes: string
    date: string
  }) => {
    if (!selectedPlant) return

    const nextDate = new Date()
    const seasonMultiplier = new Date().getMonth() < 2 || new Date().getMonth() > 10 ? 1.5 : 1
    const daysUntilWater = Math.round(selectedPlant.waterFrequency * seasonMultiplier * (data.moisture < 30 ? 0.8 : 1))
    nextDate.setDate(nextDate.getDate() + daysUntilWater)

    setPlants(prev => prev.map(p => {
      if (p.id === selectedPlant.id) {
        return {
          ...p,
          moistureLevel: data.moisture,
          height: data.height,
          nextWater: nextDate.toISOString().split('T')[0],
          careLogs: [...p.careLogs, {
            id: generateId(),
            date: data.date,
            moisture: data.moisture,
            height: data.height,
            photo: data.photo,
            notes: data.notes
          }]
        }
      }
      return p
    }))

    setShowCareModal(false)
    setSelectedPlant(null)
    setToast({ message: 'Care log updated with AI-adjusted schedule', type: 'success' })
  }

  const handleExport = () => {
    const data = JSON.stringify(plants, null, 2)
    navigator.clipboard.writeText(data)
    setToast({ message: 'Plant data copied to clipboard', type: 'success' })
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 5 * 1024 * 1024) {
      setToast({ message: 'Image must be smaller than 5MB', type: 'error' })
      return
    }
    const reader = new FileReader()
    reader.onload = (evt) => setNewPlantImage(evt.target?.result as string)
    reader.readAsDataURL(file)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 via-fuchsia-50 to-sky-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Toast */}
      {toast && (
        <div className={cn(
          'fixed bottom-4 right-4 z-50 px-4 py-3 rounded-lg shadow-lg animate-slide-up flex items-center gap-2',
          toast.type === 'success' ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'
        )}>
          {toast.type === 'success' ? <Activity className="w-4 h-4" /> : <X className="w-4 h-4" />}
          <span className="text-sm font-medium">{toast.message}</span>
        </div>
      )}

      {/* Navbar */}
      <nav className="sticky top-0 z-40 bg-white/70 dark:bg-slate-900/70 backdrop-blur-lg border-b border-violet-200/50 dark:border-slate-800/50">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="font-semibold text-violet-950 dark:text-slate-100 text-lg tracking-tight">
              Plant Parenthood Pro
            </span>
          </div>
          
          <div className="flex items-center gap-1 bg-violet-100/50 dark:bg-slate-800/50 rounded-lg p-1">
            {(['home', 'dashboard', 'settings'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  'px-3 py-1.5 rounded-md text-sm font-medium transition-all',
                  activeTab === tab 
                    ? 'bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 shadow-sm' 
                    : 'text-violet-600/70 dark:text-slate-400 hover:text-violet-900 dark:hover:text-slate-200'
                )}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-6">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-48 rounded-xl skeleton" />
            ))}
          </div>
        ) : activeTab === 'home' ? (
          <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-violet-950 dark:text-slate-100">
                  Welcome back, {userName.split(' ')[0]}
                </h1>
                <p className="text-violet-600/70 dark:text-slate-400 text-sm mt-1">
                  You have {needsWaterCount} plants needing attention today
                </p>
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-all font-medium shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 hover:-translate-y-0.5"
              >
                <Plus className="w-4 h-4" />
                Add Plant
              </button>
            </div>

            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-violet-400 dark:text-slate-500" />
                <input
                  type="text"
                  placeholder="Search plants..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 rounded-lg border border-violet-200 dark:border-slate-700 bg-white/60 dark:bg-slate-800/60 text-violet-950 dark:text-slate-100 placeholder:text-violet-400/50 dark:placeholder:text-slate-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all"
                />
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3 py-2 rounded-lg border border-violet-200 dark:border-slate-700 bg-white/60 dark:bg-slate-800/60 text-violet-950 dark:text-slate-100 text-sm focus:border-emerald-500 outline-none"
              >
                <option value="nextWater">Sort by Water Due</option>
                <option value="name">Sort by Name</option>
                <option value="added">Sort by Added Date</option>
              </select>
            </div>

            {/* Plant Grid */}
            {filteredPlants.length === 0 ? (
              <EmptyState onAdd={() => setShowAddModal(true)} />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPlants.map((plant) => (
                  <PlantCard
                    key={plant.id}
                    plant={plant}
                    isDeleting={deletingId === plant.id}
                    onClick={() => { setSelectedPlant(plant); setShowCareModal(true) }}
                    onWater={(e) => { e.stopPropagation(); handleWater(plant) }}
                    onDelete={(e) => { e.stopPropagation(); handleDelete(plant.id) }}
                  />
                ))}
              </div>
            )}
          </div>
        ) : activeTab === 'dashboard' ? (
          <div className="space-y-6 animate-fade-in">
            <h1 className="text-2xl font-bold text-violet-950 dark:text-slate-100">Dashboard</h1>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-lg rounded-xl border border-violet-200/50 dark:border-slate-700/50 p-4">
                <div className="flex items-center gap-2 text-violet-600 dark:text-slate-400 mb-2">
                  <Sprout className="w-4 h-4" />
                  <span className="text-sm font-medium">Total Plants</span>
                </div>
                <p className="text-2xl font-bold text-violet-950 dark:text-slate-100">{totalPlants}</p>
              </div>
              
              <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-lg rounded-xl border border-violet-200/50 dark:border-slate-700/50 p-4">
                <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 mb-2">
                  <Droplet className="w-4 h-4" />
                  <span className="text-sm font-medium">Need Water</span>
                </div>
                <p className="text-2xl font-bold text-violet-950 dark:text-slate-100">{needsWaterCount}</p>
              </div>
              
              <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-lg rounded-xl border border-violet-200/50 dark:border-slate-700/50 p-4">
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 mb-2">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm font-medium">Avg Height</span>
                </div>
                <p className="text-2xl font-bold text-violet-950 dark:text-slate-100">{avgHeight}cm</p>
              </div>
              
              <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-lg rounded-xl border border-violet-200/50 dark:border-slate-700/50 p-4">
                <div className="flex items-center gap-2 text-violet-600 dark:text-slate-400 mb-2">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm font-medium">Care Logs</span>
                </div>
                <p className="text-2xl font-bold text-violet-950 dark:text-slate-100">
                  {plants.reduce((acc, p) => acc + p.careLogs.length, 0)}
                </p>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-lg rounded-xl border border-violet-200/50 dark:border-slate-700/50 p-6">
              <h2 className="text-lg font-semibold text-violet-950 dark:text-slate-100 mb-4">Recent Activity</h2>
              <div className="space-y-3">
                {plants.flatMap(p => p.careLogs.map(log => ({ ...log, plantName: p.name })))
                  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                  .slice(0, 5)
                  .map((log, i) => (
                    <div key={`${log.id}-${i}`} className="flex items-center gap-3 py-2 border-b border-violet-100 dark:border-slate-700/50 last:border-0">
                      <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                        <Droplet className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-violet-950 dark:text-slate-100">{log.plantName}</p>
                        <p className="text-xs text-violet-500 dark:text-slate-500">{formatDate(log.date)} • Moisture: {log.moisture}%</p>
                      </div>
                      {log.notes && (
                        <span className="text-xs text-violet-600 dark:text-slate-400 truncate max-w-[150px]">{log.notes}</span>
                      )}
                    </div>
                  ))}
                {plants.every(p => p.careLogs.length === 0) && (
                  <p className="text-sm text-violet-500 dark:text-slate-500 text-center py-4">No activity yet. Start logging care for your plants!</p>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
            <h1 className="text-2xl font-bold text-violet-950 dark:text-slate-100">Settings</h1>
            
            <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-lg rounded-xl border border-violet-200/50 dark:border-slate-700/50 p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-violet-950 dark:text-slate-200 mb-2">
                  Display Name
                </label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-violet-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 text-violet-950 dark:text-slate-100 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                />
              </div>

              <div className="flex items-center justify-between py-2">
                <div>
                  <h3 className="text-sm font-medium text-violet-950 dark:text-slate-200">Dark Mode</h3>
                  <p className="text-xs text-violet-500 dark:text-slate-500">Toggle between light and dark themes</p>
                </div>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={cn(
                    'w-12 h-6 rounded-full transition-colors relative',
                    darkMode ? 'bg-emerald-600' : 'bg-violet-200 dark:bg-slate-700'
                  )}
                >
                  <div className={cn(
                    'absolute top-1 w-4 h-4 rounded-full bg-white transition-transform',
                    darkMode ? 'left-7' : 'left-1'
                  )}>
                    {darkMode ? <Moon className="w-3 h-3 text-slate-900" /> : <Sun className="w-3 h-3 text-amber-500" />}
                  </div>
                </button>
              </div>

              <div className="pt-4 border-t border-violet-200 dark:border-slate-700">
                <h3 className="text-sm font-medium text-violet-950 dark:text-slate-200 mb-3">Data Management</h3>
                <button
                  onClick={handleExport}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-violet-200 dark:border-slate-700 text-violet-700 dark:text-slate-300 hover:bg-violet-50 dark:hover:bg-slate-800 transition-colors text-sm font-medium"
                >
                  <Download className="w-4 h-4" />
                  Export Data to JSON
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Add Plant Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-violet-100 dark:border-slate-800 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-violet-950 dark:text-slate-100">Add New Plant</h2>
              <button 
                onClick={() => setShowAddModal(false)}
                className="p-2 hover:bg-violet-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-violet-500 dark:text-slate-400" />
              </button>
            </div>
            
            <form onSubmit={handleAddPlant} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-violet-950 dark:text-slate-200 mb-2">
                  Plant Name
                </label>
                <input
                  type="text"
                  value={newPlantName}
                  onChange={(e) => { setNewPlantName(e.target.value); setFormErrors({}) }}
                  placeholder="e.g., Monstera Deliciosa"
                  className={cn(
                    'w-full px-3 py-2 rounded-lg border bg-white/50 dark:bg-slate-800/50 text-violet-950 dark:text-slate-100 focus:ring-2 outline-none transition-all',
                    formErrors.name 
                      ? 'border-red-500 focus:ring-red-500/20' 
                      : 'border-violet-200 dark:border-slate-700 focus:border-emerald-500 focus:ring-emerald-500/20'
                  )}
                />
                {formErrors.name && (
                  <p className="text-xs text-red-500 mt-1">{formErrors.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-violet-950 dark:text-slate-200 mb-2">
                  Room Location
                </label>
                <select
                  value={newPlantRoom}
                  onChange={(e) => setNewPlantRoom(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-violet-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 text-violet-950 dark:text-slate-100 focus:border-emerald-500 outline-none"
                >
                  <option>Living Room</option>
                  <option>Bedroom</option>
                  <option>Kitchen</option>
                  <option>Bathroom</option>
                  <option>Office</option>
                  <option>Balcony</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-violet-950 dark:text-slate-200 mb-2">
                  Photo (optional)
                </label>
                <div className="border-2 border-dashed border-violet-200 dark:border-slate-700 rounded-lg p-4 text-center hover:border-violet-300 dark:hover:border-slate-600 transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="plant-photo"
                  />
                  <label htmlFor="plant-photo" className="cursor-pointer">
                    {newPlantImage ? (
                      <img src={newPlantImage} alt="Preview" className="max-h-32 mx-auto rounded-lg" />
                    ) : (
                      <>
                        <Camera className="w-8 h-8 mx-auto text-violet-400 dark:text-slate-500 mb-2" />
                        <p className="text-sm text-violet-600 dark:text-slate-400">Click to upload photo</p>
                      </>
                    )}
                  </label>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={detectingSpecies}
                  className="w-full py-2.5 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {detectingSpecies ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Detecting species...
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      Add Plant
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Care Modal */}
      {showCareModal && selectedPlant && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-violet-100 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-violet-950 dark:text-slate-100">{selectedPlant.name}</h2>
                <p className="text-sm text-violet-500 dark:text-slate-400">{selectedPlant.species}</p>
              </div>
              <button 
                onClick={() => { setShowCareModal(false); setSelectedPlant(null) }}
                className="p-2 hover:bg-violet-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-violet-500 dark:text-slate-400" />
              </button>
            </div>
            
            <div className="p-6">
              <CareForm
                currentHeight={selectedPlant.height}
                onSubmit={handleCareSubmit}
                onCancel={() => { setShowCareModal(false); setSelectedPlant(null) }}
              />
              
              {selectedPlant.careLogs.length > 0 && (
                <div className="mt-8 pt-6 border-t border-violet-100 dark:border-slate-800">
                  <h3 className="text-sm font-medium text-violet-950 dark:text-slate-200 mb-4">Growth Timeline</h3>
                  <div className="space-y-4 max-h-48 overflow-y-auto">
                    {[...selectedPlant.careLogs].reverse().map((log, idx) => (
                      <div key={log.id} className="flex gap-3 text-sm">
                        <div className="flex flex-col items-center">
                          <div className="w-2 h-2 rounded-full bg-emerald-500" />
                          {idx !== selectedPlant.careLogs.length - 1 && (
                            <div className="w-0.5 flex-1 bg-violet-200 dark:bg-slate-700 my-1" />
                          )}
                        </div>
                        <div className="pb-4">
                          <p className="font-medium text-violet-950 dark:text-slate-200">{formatDate(log.date)}</p>
                          <p className="text-violet-600 dark:text-slate-400 text-xs">
                            Height: {log.height}cm • Moisture: {log.moisture}%
                          </p>
                          {log.notes && (
                            <p className="text-violet-500 dark:text-slate-500 text-xs mt-1">{log.notes}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}