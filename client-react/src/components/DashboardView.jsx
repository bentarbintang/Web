import { useState } from 'react'

// Nilai filter harus sesuai dengan kolom tujuan pada data workout dari MySQL.
const WORKOUT_GOALS = ['Semua', 'Bulking', 'Cutting', 'Endurance', 'Home Workout']

// Komponen halaman utama: menampilkan hero banner, ringkasan angka, dan daftar program olahraga dari tabel workouts MySQL
export function DashboardView({
  equipmentCount,
  foodCount,
  workoutList = [],
  burnedToday,
  apiStatus,
  onNavigate,
  onCalculateSport,
}) {
  const [selectedGoal, setSelectedGoal] = useState('Semua')
  const [searchQuery, setSearchQuery] = useState('')

  // Menyaring daftar program latihan dari database berdasarkan tujuan dan kata kunci pencarian
  const filteredWorkouts = workoutList.filter((workout) => {
    const matchGoal = selectedGoal === 'Semua' || workout.goal === selectedGoal
    const q = searchQuery.trim().toLowerCase()
    const matchQuery =
      !q ||
      String(workout.name || '').toLowerCase().includes(q) ||
      String(workout.muscles || '').toLowerCase().includes(q) ||
      String(workout.goal || '').toLowerCase().includes(q)
    return matchGoal && matchQuery
  })

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <img className="hero-image" src="/mipa.jpg" alt="Gedung Kampus MIPA" />
        <div className="hero-shade" />
        <div className="hero-content">
          <h2 id="hero-title">Sehatkan diri dengan berolahraga</h2>
          <p>Info olahraga, alat latihan, makanan sehat, dan kalkulator kalori.</p>
          <div className="hero-actions">
            <button
              type="button"
              className="button button-primary"
              onClick={() => onNavigate('calculator')}
            >
              Hitung Kalori →
            </button>
          </div>
        </div>
      </section>

      {/* Ringkasan mengikuti jumlah data DB dan log kalori yang tersimpan di aplikasi. */}
      <section className="stats-strip" aria-label="Ringkasan">
        <div className="stat-tile">
          <span>Program Workout</span>
          <strong>{workoutList.length}</strong>
        </div>
        <div className="stat-tile stat-tile-accent">
          <span>Alat Olahraga</span>
          <strong>{equipmentCount}</strong>
        </div>
        <div className="stat-tile">
          <span>Menu Makanan</span>
          <strong>{foodCount}</strong>
        </div>
        <div className="stat-tile stat-tile-dark">
          <span>Terbakar Hari Ini</span>
          <strong>{burnedToday} kkal</strong>
        </div>
      </section>

      <section className="overview-section" id="info-olahraga" aria-labelledby="workouts-title">
        <div className="section-heading">
          <h2 id="workouts-title">Program &amp; Informasi Olahraga</h2>
        </div>

        <div className="toolbar-row">
          <div className="filter-row" role="tablist" aria-label="Filter tujuan latihan">
            {WORKOUT_GOALS.map((goal) => (
              <button
                key={goal}
                type="button"
                role="tab"
                aria-selected={selectedGoal === goal}
                className={`filter-pill ${selectedGoal === goal ? 'active' : ''}`}
                onClick={() => setSelectedGoal(goal)}
              >
                {goal}
              </button>
            ))}
          </div>

          <input
            type="search"
            className="search-input"
            placeholder="Cari program latihan..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {apiStatus === 'offline' ? (
          <div className="empty-state panel">
            Server API belum terhubung. Jalankan backend <code>expres-basic</code> untuk memuat
            data dari database MySQL.
          </div>
        ) : filteredWorkouts.length > 0 ? (
          <div className="sports-grid">
            {filteredWorkouts.map((workout) => (
              <article className="sport-card" key={workout.id}>
                <div className="sport-card-top">
                  <span className="category-badge">{workout.goal}</span>
                  <span className="calorie-badge">{workout.calories} kkal</span>
                </div>
                <h3>{workout.name}</h3>
                <p className="sport-muscles">
                  {workout.level} · {workout.durationMin} mnt · {workout.muscles}
                </p>
                {/* Membuka kalkulator dengan nama workout yang sedang dipilih. */}
                <button
                  type="button"
                  className="inline-action-btn"
                  onClick={() => onCalculateSport(workout.name)}
                >
                  Hitung kalori →
                </button>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state panel">Program latihan tidak ditemukan.</div>
        )}
      </section>
    </>
  )
}
