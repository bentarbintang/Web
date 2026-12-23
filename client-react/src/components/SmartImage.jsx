import { useState } from 'react'

// Urutan format yang dicoba saat file gambar tidak memakai ekstensi .jpg.
const EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp']

// Menghapus ekstensi file agar komponen bisa mencoba format .jpg, .jpeg, .png, dan .webp
function getBaseName(fileName = '') {
  return fileName.replace(/\.(jpg|jpeg|png|webp)$/i, '')
}

// Komponen pemuat gambar dari folder public/images/ dengan fallback placeholder jika file belum ada
export function SmartImage({
  folder,
  imageFile,
  alt,
  variant = 'equipment',
}) {
  const baseName = getBaseName(imageFile)
  // Menyimpan ekstensi yang sedang dicoba dan status jika semua file gagal dimuat.
  const [extIndex, setExtIndex] = useState(0)
  const [failedAll, setFailedAll] = useState(false)

  const src = baseName ? `/images/${folder}/${baseName}${EXTENSIONS[extIndex]}` : ''

  // Fungsi fallback saat gambar gagal dimuat: coba ekstensi berikutnya atau tampilkan placeholder
  function handleImageError() {
    if (extIndex < EXTENSIONS.length - 1) {
      setExtIndex((prev) => prev + 1)
    } else {
      setFailedAll(true)
    }
  }

  return (
    <div className={`media-frame media-frame-${variant}`}>
      {!failedAll && src ? (
        <img
          src={src}
          alt={alt}
          className="media-img"
          onError={handleImageError}
        />
      ) : (
        <div className="media-placeholder">
          <div className="placeholder-icon" aria-hidden="true">
            {variant === 'food' ? (
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M4 13h16a8 8 0 0 1-16 0Z" />
                <path d="M8 9c0-1.5 1-2 1-3.5M12 9c0-1.5 1-2 1-3.5M16 9c0-1.5 1-2 1-3.5" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M6 7v10M18 7v10M3 9v6M21 9v6M6 12h12" />
              </svg>
            )}
          </div>
          <code className="placeholder-path">{imageFile}</code>
        </div>
      )}
    </div>
  )
}
