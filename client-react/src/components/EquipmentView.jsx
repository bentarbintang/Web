import { useState } from 'react'
import { SmartImage } from './SmartImage'

// ID kategori mengikuti nilai kategori yang dikirim oleh tabel equipment.
const EQUIPMENT_CATEGORIES = [
  { id: 'Semua', label: 'Semua' },
  { id: 'strength', label: 'Strength' },
  { id: 'cardio', label: 'Cardio' },
  { id: 'home', label: 'Home' },
]

function formatRupiah(amount) {
  // Menampilkan harga database dalam format mata uang Rupiah tanpa angka desimal.
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount)
}

// Komponen halaman Alat Olahraga: menampilkan katalog perlengkapan latihan dari database
export function EquipmentView({ equipmentList }) {
  const [selectedCategory, setSelectedCategory] = useState('Semua')
  const [searchQuery, setSearchQuery] = useState('')

  // Menyaring daftar alat olahraga berdasarkan kategori database dan pencarian nama/fungsi
  const filteredEquipment = equipmentList.filter((item) => {
    const matchCategory =
      selectedCategory === 'Semua' ||
      String(item.category).toLowerCase() === selectedCategory.toLowerCase()
    const q = searchQuery.trim().toLowerCase()
    const matchQuery =
      !q ||
      String(item.name || '').toLowerCase().includes(q) ||
      String(item.description || '').toLowerCase().includes(q)
    return matchCategory && matchQuery
  })

  return (
    <section aria-labelledby="equipment-page-title">
      <div className="toolbar-row">
        <div className="filter-row" role="tablist" aria-label="Filter kategori alat">
          {EQUIPMENT_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category.id}
              className={`filter-pill ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.label}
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

      <p className="folder-note">
        Folder gambar: <code>public/images/alat-olahraga/</code>
      </p>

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
                {item.urgency && (
                  <span className={item.urgency === 'Wajib' ? 'calorie-badge' : 'level-badge'}>
                    {item.urgency}
                  </span>
                )}
              </div>
              <h3>{item.name}</h3>
              <p className="sport-muscles">{item.description}</p>
              {item.priceMin && item.priceMax && (
                <p className="price-range">
                  {formatRupiah(item.priceMin)} – {formatRupiah(item.priceMax)}
                </p>
              )}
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
