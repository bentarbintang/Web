import { useEffect, useState } from 'react'
import './App.css'
import { DashboardView } from './components/DashboardView'
import { EquipmentView } from './components/EquipmentView'
import { FoodView } from './components/FoodView'
import { CalorieCalculatorView } from './components/CalorieCalculatorView'

const API_BASE = 'http://localhost:3001/api/v1'
const BURN_LOGS_STORAGE_KEY = 'sw_burn_logs_v1'
const ACTIVE_VIEW_STORAGE_KEY = 'sw_active_view_v1'

// Membuat nama file slug yang rapi dari teks (misalnya untuk mencocokkan nama file gambar)
function toSlugFileName(text = '') {
  const slug = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
  return `${slug || 'item'}.jpg`
}

// Mengubah baris tabel equipment dari MySQL menjadi format data yang dipakai komponen web
function mapEquipmentFromDb(rows = []) {
  return rows.map((row) => {
    const rawPath = row.gambar || ''
    const fileName = rawPath.split('/').pop() || toSlugFileName(row.nama)
    return {
      id: row.id,
      name: row.nama,
      category: row.kategori,
      description: row.fungsi,
      urgency: row.urgensi,
      priceMin: row.harga_min,
      priceMax: row.harga_max,
      imageFile: fileName,
    }
  })
}

// Mengubah baris tabel nutrition_foods dari MySQL menjadi format data komponen makanan
function mapFoodsFromDb(rows = []) {
  return rows.map((row) => ({
    id: row.id,
    name: row.nama,
    category: row.kategori,
    goal: row.jenis,
    calories: row.kalori,
    protein: row.protein,
    carbs: row.karbo,
    fat: row.lemak,
    timing: row.waktu_konsumsi,
    imageFile: toSlugFileName(row.nama),
  }))
}

// Mengubah baris tabel workouts dari MySQL menjadi format data program latihan
function mapWorkoutsFromDb(rows = []) {
  return rows.map((row) => ({
    id: row.id,
    name: row.nama,
    category: row.kategori,
    goal: row.tujuan,
    level: row.level,
    durationMin: row.durasi_menit,
    muscles: row.target_otot,
    calories: row.kalori_terbakar,
  }))
}

// Membaca riwayat kalori terbakar yang tersimpan di localStorage browser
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

// Menentukan halaman awal saat web dibuka/refresh (cek URL hash dulu, lalu localStorage)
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
  // State data utama diambil langsung dari database MySQL (tanpa data hardcode)
  const [equipmentList, setEquipmentList] = useState([])
  const [foodList, setFoodList] = useState([])
  const [workoutList, setWorkoutList] = useState([])
  const [burnLogs, setBurnLogs] = useState(readBurnLogs)

  const burnedToday = burnLogs.reduce((sum, item) => sum + item.calories, 0)

  // Sinkronisasi halaman saat user menekan tombol Back/Forward di browser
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

  // Mengambil seluruh data utama (users, equipment, foods, workouts) langsung dari backend MySQL
  useEffect(() => {
    const controller = new AbortController()

    async function fetchDatabaseData() {
      try {
        const [usersRes, equipmentRes, foodsRes, workoutsRes] = await Promise.all([
          fetch(`${API_BASE}/users`, { signal: controller.signal }),
          fetch(`${API_BASE}/equipment`, { signal: controller.signal }),
          fetch(`${API_BASE}/foods`, { signal: controller.signal }),
          fetch(`${API_BASE}/workouts`, { signal: controller.signal }),
        ])

        if (!usersRes.ok || !equipmentRes.ok || !foodsRes.ok || !workoutsRes.ok) {
          throw new Error('Gagal mengambil data dari server API')
        }

        const [usersJson, equipmentJson, foodsJson, workoutsJson] = await Promise.all([
          usersRes.json(),
          equipmentRes.json(),
          foodsRes.json(),
          workoutsRes.json(),
        ])

        if (Array.isArray(usersJson.data)) {
          setMemberCount(usersJson.data.length)
        }
        if (Array.isArray(equipmentJson.data)) {
          setEquipmentList(mapEquipmentFromDb(equipmentJson.data))
        }
        if (Array.isArray(foodsJson.data)) {
          setFoodList(mapFoodsFromDb(foodsJson.data))
        }
        if (Array.isArray(workoutsJson.data)) {
          setWorkoutList(mapWorkoutsFromDb(workoutsJson.data))
        }

        setApiStatus('connected')
      } catch (error) {
        if (error.name !== 'AbortError') {
          setApiStatus('offline')
        }
      }
    }

    fetchDatabaseData()
    return () => controller.abort()
  }, [])

  // Fungsi untuk berpindah halaman, menyimpan posisi ke localStorage, & memperbarui URL hash
  function handleNavigate(view) {
    if (!VALID_VIEWS.includes(view)) return
    setActiveView(view)
    localStorage.setItem(ACTIVE_VIEW_STORAGE_KEY, view)
    if (window.location.hash !== `#${view}`) {
      window.location.hash = view
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Fungsi untuk langsung membuka kalkulator dengan nama olahraga yang dipilih dari Dashboard
  function handleCalculateSport(sportName) {
    setSelectedSportName(sportName)
    handleNavigate('calculator')
  }

  // Fungsi untuk menyimpan catatan sesi bakar kalori baru ke state dan localStorage
  function handleAddBurnLog(entry) {
    setBurnLogs((prev) => {
      const next = [entry, ...prev]
      localStorage.setItem(BURN_LOGS_STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }

  // Fungsi untuk menghapus satu catatan riwayat kalori berdasarkan id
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
          {apiStatus === 'loading' && 'Menghubungkan ke database…'}
          {apiStatus === 'connected' && `Database aktif · ${memberCount} anggota`}
          {apiStatus === 'offline' && 'API offline — memakai data lokal.'}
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
            equipmentCount={equipmentList.length}
            foodCount={foodList.length}
            workoutList={workoutList}
            burnedToday={burnedToday}
            apiStatus={apiStatus}
            onNavigate={handleNavigate}
            onCalculateSport={handleCalculateSport}
          />
        )}

        {activeView === 'equipment' && (
          <EquipmentView equipmentList={equipmentList} />
        )}

        {activeView === 'food' && (
          <FoodView foodList={foodList} />
        )}

        {activeView === 'calculator' && (
          <CalorieCalculatorView
            initialSportName={selectedSportName}
            workoutList={workoutList}
            burnLogs={burnLogs}
            onAddBurnLog={handleAddBurnLog}
            onDeleteBurnLog={handleDeleteBurnLog}
            onOpenFood={() => handleNavigate('food')}
          />
        )}

        <footer className="page-footer">
          Sport &amp; Wellness <span>·</span> Bergerak lebih baik, setiap hari.
        </footer>
      </main>
    </div>
  )
}

export default App
