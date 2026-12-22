import { useState } from 'react'
import { SPORTS_INFO } from '../data/sportData'

const SPORT_CATEGORIES = [
  'Semua',
  'Kardio & Atletik',
  'Kekuatan & Gym',
  'Olahraga Tim',
  'Raket',
  'Bela Diri',
  'Air & Outdoor',
  'Fleksibilitas',
]

export function DashboardView({
  equipmentCount,
  foodCount,
  burnedToday,
  onNavigate,
  onCalculateSport,
}) {
  const [selectedCategory, setSelectedCategory] = useState('Semua')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredSports = SPORTS_INFO.filter((sport) => {
    const matchCategory = selectedCategory === 'Semua' || sport.category === selectedCategory
    const q = searchQuery.trim().toLowerCase()
    const matchQuery =
      !q ||
      sport.name.toLowerCase().includes(q) ||
      sport.category.toLowerCase().includes(q)
    return matchCategory && matchQuery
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

      <section className="stats-strip" aria-label="Ringkasan">
        <div className="stat-tile">
          <span>Cabang Olahraga</span>
          <strong>{SPORTS_INFO.length}</strong>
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

      <section className="overview-section" id="info-olahraga" aria-labelledby="sports-info-title">
        <div className="section-heading">
          <h2 id="sports-info-title">Informasi Olahraga</h2>
        </div>

          <div className="toolbar-row">
            <div className="filter-row" role="tablist" aria-label="Filter kategori olahraga">
              {SPORT_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === category}
                  className={`filter-pill ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <input
              type="search"
              className="search-input"
              placeholder="Cari olahraga..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="sports-grid">
            {filteredSports.map((sport) => (
              <article className="sport-card" key={sport.id}>
                <div className="sport-card-top">
                  <span className="category-badge">{sport.category}</span>
                  <span className="calorie-badge">{sport.caloriesPer30Min}</span>
                </div>
                <h3>{sport.name}</h3>
                <p className="sport-muscles">
                  {sport.intensity} · {sport.duration}
                </p>
                <button
                  type="button"
                  className="inline-action-btn"
                  onClick={() => onCalculateSport(sport.name)}
                >
                  Hitung kalori →
                </button>
              </article>
            ))}
          </div>
      </section>
    </>
  )
}
