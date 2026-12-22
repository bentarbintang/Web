import { useEffect, useState } from 'react'
import './App.css'
import { DEFAULT_EQUIPMENT, DEFAULT_FOODS } from './data/sportData'
import { DashboardView } from './components/DashboardView'
import { EquipmentView } from './components/EquipmentView'
import { FoodView } from './components/FoodView'
import { CalorieCalculatorView } from './components/CalorieCalculatorView'

const endpoint = 'http://localhost:3001/api/v1/users' //? alamat untuk mengambil data pada user 
const BURN_LOGS_STORAGE_KEY = 'sw_burn_logs_v1' //?tempat menyimpan data bakar kalori
const ACTIVE_VIEW_STORAGE_KEY = 'sw_active_view_v1'//? tempat menyimpan data tampilan aktif

function readBurnLogs() {
  try {
    const raw = localStorage.getItem(BURN_LOGS_STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

const VIEW_TITLES = {
  dashboard: 'Dashboard',
  equipment: 'Alat Olahraga',
  food: 'Rekomendasi Makanan',
  calculator: 'Kalkulator Bakar Kalori',
}

const VALID_VIEWS = Object.keys(VIEW_TITLES)

function getInitialView() {
  const hashView = window.location.hash.replace(/^#/, '')
  if (VALID_VIEWS.includes(hashView)) {
    return hashView
  }
  try {
    const saved = localStorage.getItem(ACTIVE_VIEW_STORAGE_KEY)
    if (saved && VALID_VIEWS.includes(saved)) {
      return saved
    }
  } catch {
    // Abaikan jika storage tidak tersedia
  }
  return 'dashboard'
}

function App() {
  const [activeView, setActiveView] = useState(getInitialView)
  const [selectedSportName, setSelectedSportName] = useState('Jogging')
  const [apiStatus, setApiStatus] = useState('loading')
  const [memberCount, setMemberCount] = useState(0)
  const [burnLogs, setBurnLogs] = useState(readBurnLogs)

  const burnedToday = burnLogs.reduce((sum, item) => sum + item.calories, 0)

  useEffect(() => {
    function handleHashChange() {
      const hashView = window.location.hash.replace(/^#/, '')
      if (VALID_VIEWS.includes(hashView)) {
        setActiveView(hashView)
        localStorage.setItem(ACTIVE_VIEW_STORAGE_KEY, hashView)
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    const controller = new AbortController()

    async function fetchUsers() {
      try {
        const response = await fetch(endpoint, { signal: controller.signal })
        if (!response.ok) {
          throw new Error(`Permintaan anggota gagal (${response.status})`)
        }

        const result = await response.json()
        if (!Array.isArray(result.data)) {
          throw new Error('Format data anggota tidak valid')
        }

        setMemberCount(result.data.length)
        setApiStatus('connected')
      } catch (error) {
        if (error.name !== 'AbortError') {
          setApiStatus('offline')
        }
      }
    }

    fetchUsers()
    return () => controller.abort()
  }, [])

  function handleNavigate(view) {
    if (!VALID_VIEWS.includes(view)) return
    setActiveView(view)
    localStorage.setItem(ACTIVE_VIEW_STORAGE_KEY, view)
    if (window.location.hash !== `#${view}`) {
      window.location.hash = view
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleCalculateSport(sportName) {
    setSelectedSportName(sportName)
    handleNavigate('calculator')
  }

  function handleAddBurnLog(entry) {
    setBurnLogs((prev) => {
      const next = [entry, ...prev]
      localStorage.setItem(BURN_LOGS_STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }

  function handleDeleteBurnLog(id) {
    setBurnLogs((prev) => {
      const next = prev.filter((item) => item.id !== id)
      localStorage.setItem(BURN_LOGS_STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }

  const currentTitle = VIEW_TITLES[activeView] || VIEW_TITLES.dashboard

  return (
    <div className="dashboard-shell">
      <aside className="sidebar" aria-label="Navigasi samping">
        <button
          type="button"
          className="brand button-reset"
          onClick={() => handleNavigate('dashboard')}
          aria-label="Sport and Wellness, kembali ke Dashboard"
        >
          <span className="brand-mark" aria-hidden="true">●</span>
          <span>
            Sport <span className="brand-amp">&amp;</span> Wellness
          </span>
        </button>

        <div className="sidebar-label">Menu</div>
        <nav className="side-nav" aria-label="Navigasi utama">
          <button
            type="button"
            className={`nav-link ${activeView === 'dashboard' ? 'active' : ''}`}
            onClick={() => handleNavigate('dashboard')}
          >
            <span aria-hidden="true">⌂</span> Dashboard
          </button>
          <button
            type="button"
            className={`nav-link ${activeView === 'equipment' ? 'active' : ''}`}
            onClick={() => handleNavigate('equipment')}
          >
            <span aria-hidden="true">▰</span> Alat Olahraga
          </button>
          <button
            type="button"
            className={`nav-link ${activeView === 'food' ? 'active' : ''}`}
            onClick={() => handleNavigate('food')}
          >
            <span aria-hidden="true">◉</span> Rekomendasi Makanan
          </button>
          <button
            type="button"
            className={`nav-link ${activeView === 'calculator' ? 'active' : ''}`}
            onClick={() => handleNavigate('calculator')}
          >
            <span aria-hidden="true">◷</span> Kalkulator Bakar Kalori
          </button>
        </nav>

        <div className={`api-status ${apiStatus}`} role="status">
          <span className="status-dot" aria-hidden="true" />
          {apiStatus === 'loading' && 'Menghubungkan data anggota…'}
          {apiStatus === 'connected' && `${memberCount} anggota terhubung`}
          {apiStatus === 'offline' && 'Sumber data: fallback lokal (mode offline siap pakai).'}
        </div>

        <div className="sidebar-bottom">
          <div className="avatar">SW</div>
          <div>
            <strong>Bentar Bintang Umeir</strong>
            <span>2509865</span>
          </div>
        </div>
      </aside>

      <main className="main-content" id="overview">
        <header className="topbar">
          <h1>{currentTitle}</h1>
          <button
            type="button"
            className="profile-chip button-reset"
            onClick={() => handleNavigate('calculator')}
          >
            <span className="profile-avatar">🔥</span>
            <span>{burnedToday} kkal hari ini</span>
          </button>
        </header>

        {activeView === 'dashboard' && (
          <DashboardView
            equipmentCount={DEFAULT_EQUIPMENT.length}
            foodCount={DEFAULT_FOODS.length}
            burnedToday={burnedToday}
            onNavigate={handleNavigate}
            onCalculateSport={handleCalculateSport}
          />
        )}

        {activeView === 'equipment' && (
          <EquipmentView equipmentList={DEFAULT_EQUIPMENT} />
        )}

        {activeView === 'food' && (
          <FoodView foodList={DEFAULT_FOODS} />
        )}

        {activeView === 'calculator' && (
          <CalorieCalculatorView
            initialSportName={selectedSportName}
            burnLogs={burnLogs}
            onAddBurnLog={handleAddBurnLog}
            onDeleteBurnLog={handleDeleteBurnLog}
            onOpenFood={() => handleNavigate('food')}
          />
        )}
      </main>
    </div>
  )
}

export default App
