import { useState } from 'react'
import { SmartImage } from './SmartImage'

const FOOD_GOALS = [
  'Semua',
  'Sebelum Latihan',
  'Setelah Latihan',
  'Bakar Lemak',
  'Tambah Massa Otot',
]

export function FoodView({ foodList }) {
  const [selectedGoal, setSelectedGoal] = useState('Semua')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredFoods = foodList.filter((food) => {
    const matchGoal = selectedGoal === 'Semua' || food.goal === selectedGoal
    const q = searchQuery.trim().toLowerCase()
    const matchQuery =
      !q ||
      food.name.toLowerCase().includes(q) ||
      food.timing.toLowerCase().includes(q)
    return matchGoal && matchQuery
  })

  return (
    <section aria-labelledby="food-page-title">
      <div className="toolbar-row">
        <div className="filter-row" role="tablist" aria-label="Filter tujuan makanan">
          {FOOD_GOALS.map((goal) => (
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
          placeholder="Cari makanan..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <p className="folder-note">
        Folder gambar: <code>public/images/makanan/</code>
      </p>

      <div className="catalog-grid">
        {filteredFoods.map((food) => (
          <article className="catalog-card" key={food.id}>
            <SmartImage
              folder="makanan"
              imageFile={food.imageFile}
              alt={food.name}
              variant="food"
            />
            <div className="catalog-body">
              <div className="sport-card-top">
                <span className="category-badge">{food.goal}</span>
                <span className="calorie-badge">{food.calories} kkal</span>
              </div>
              <h3>{food.name}</h3>
              <p className="sport-muscles">{food.timing}</p>
              <div className="macro-row" aria-label="Makronutrisi">
                <span className="macro-chip">
                  <strong>{food.protein}g</strong> Protein
                </span>
                <span className="macro-chip">
                  <strong>{food.carbs}g</strong> Karbo
                </span>
                <span className="macro-chip">
                  <strong>{food.fat}g</strong> Lemak
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {filteredFoods.length === 0 && (
        <div className="empty-state panel">Menu makanan tidak ditemukan.</div>
      )}
    </section>
  )
}
