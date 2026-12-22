import { useState } from 'react'
import { SmartImage } from './SmartImage'

const EQUIPMENT_CATEGORIES = ['Semua', 'Kekuatan', 'Kardio', 'Fleksibilitas & Core']

export function EquipmentView({ equipmentList }) {
  const [selectedCategory, setSelectedCategory] = useState('Semua')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredEquipment = equipmentList.filter((item) => {
    const matchCategory = selectedCategory === 'Semua' || item.category === selectedCategory
    const q = searchQuery.trim().toLowerCase()
    const matchQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.muscles.toLowerCase().includes(q)
    return matchCategory && matchQuery
  })

  return (
    <section aria-labelledby="equipment-page-title">
      <div className="toolbar-row">
        <div className="filter-row" role="tablist" aria-label="Filter kategori alat">
          {EQUIPMENT_CATEGORIES.map((category) => (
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
          placeholder="Cari alat..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="catalog-grid">
        {filteredEquipment.map((item) => (
          <article className="catalog-card" key={item.id}>
            <SmartImage
              folder="alat-olahraga"
              imageFile={item.imageFile}
              alt={item.name}
              variant="equipment"
            />
            <div className="catalog-body">
              <div className="sport-card-top">
                <span className="category-badge">{item.category}</span>
                <span className="level-badge">{item.level}</span>
              </div>
              <h3>{item.name}</h3>
              <p className="sport-muscles">{item.muscles}</p>
            </div>
          </article>
        ))}
      </div>

      {filteredEquipment.length === 0 && (
        <div className="empty-state panel">Alat tidak ditemukan.</div>
      )}
    </section>
  )
}
