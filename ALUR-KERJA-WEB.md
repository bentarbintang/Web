# Alur Kerja & Gambaran Besar Kode Web Sport & Wellness

Dokumen ini menjelaskan struktur folder, alur kerja aplikasi, dan fungsi-fungsi utama yang ada di proyek `d:\Web_Porto`.

---

## 1. Gambaran Besar Arsitektur

Proyek ini terdiri dari 2 bagian utama:
1. **Frontend (`client-react/`)** — Aplikasi React + Vite untuk tampilan dashboard, katalog alat olahraga, rekomendasi makanan, dan kalkulator bakar kalori.
2. **Backend (`expres-basic/`)** — Server Express + MySQL di port `3001` yang menyediakan API data user/anggota (`/api/v1/users`). Jika server backend belum dijalankan, frontend otomatis berjalan dalam mode *fallback lokal* agar web tetap bisa dipakai.

```text
d:\Web_Porto\
├── client-react\
│   ├── public\
│   │   ├── mipa.jpg                     # Foto banner hero dashboard
│   │   └── images\
│   │       ├── alat-olahraga\           # Folder foto alat olahraga (.jpg/.png/.webp)
│   │       └── makanan\                 # Folder foto makanan sehat (.jpg/.png/.webp)
│   └── src\
│       ├── App.jsx                      # Pengatur utama halaman, navigasi, API, & penyimpanan lokal
│       ├── App.css                      # Seluruh styling layout & komponen
│       ├── data\sportData.js            # Data master olahraga, alat, makanan, & kamus MET kalori
│       └── components\
│           ├── DashboardView.jsx        # Halaman utama (Hero, ringkasan, daftar olahraga)
│           ├── EquipmentView.jsx        # Halaman katalog alat olahraga
│           ├── FoodView.jsx             # Halaman rekomendasi makanan & makronutrisi
│           ├── CalorieCalculatorView.jsx# Halaman kalkulator bakar kalori & riwayat
│           └── SmartImage.jsx           # Komponen pemuat gambar dari folder + fallback placeholder
└── expres-basic\
    └── main.js                          # Server Express API & koneksi MySQL
```

---

## 2. Alur Kerja Utama Web

1. **Alur Navigasi & Refresh Halaman (`App.jsx`)**
   - Saat web pertama kali dibuka atau di-refresh, fungsi `getInitialView()` membaca URL hash (`#dashboard`, `#equipment`, `#food`, `#calculator`) atau `localStorage` (`sw_active_view_v1`) agar halaman tidak kembali ke Dashboard.
   - Saat user klik menu di sidebar, `handleNavigate(view)` mengubah state halaman aktif, menyimpan ke `localStorage`, dan memperbarui hash URL.
2. **Alur Mengambil Data Anggota dari Backend (`App.jsx` -> `expres-basic/main.js`)**
   - `useEffect` di `App.jsx` memanggil `fetchUsers()` ke `http://localhost:3001/api/v1/users`.
   - Di sisi backend (`expres-basic/main.js`), endpoint `app.get("/api/v1/users", ...)` menjalankan query SQL `SELECT * FROM users` lalu mengirim JSON ke frontend.
   - Jika backend mati/offline, frontend otomatis menampilkan status `fallback lokal`.
3. **Alur Menampilkan Gambar dari Folder (`SmartImage.jsx`)**
   - `SmartImage` otomatis mencari file di `/images/<folder>/<nama>.jpg`, lalu mencoba `.jpeg`, `.png`, dan `.webp`.
   - Jika file gambar belum ditaruh di folder, komponen menampilkan kotak placeholder berisi ikon dan nama file yang diharapkan.
4. **Alur Perhitungan Kalori (`CalorieCalculatorView.jsx` + `sportData.js`)**
   - User mengetik jenis olahraga sendiri (tanpa dropdown).
   - Fungsi `resolveSportMet(sportInput)` mencocokkan teks olahraga dengan kamus `SPORT_MET_KEYWORDS` (120+ kata kunci) untuk mendapatkan nilai MET yang sesuai.
   - Rumus kalori: `MET × Berat Badan (kg) × (Durasi / 60) × Faktor Intensitas`.
   - Hasil bisa disimpan ke `localStorage` (`sw_burn_logs_v1`) melalui `handleAddBurnLog()` dan ditampilkan kembali di Dashboard maupun Riwayat.

---

## 3. Penjelasan Fungsi di Setiap File

### `client-react/src/App.jsx`
| Fungsi / Bagian | Kegunaan |
| :--- | :--- |
| `readBurnLogs()` | Membaca daftar riwayat pembakaran kalori yang tersimpan di `localStorage`. |
| `getInitialView()` | Menentukan halaman awal saat web dibuka/refresh berdasarkan URL hash atau `localStorage`. |
| `fetchUsers()` (dalam `useEffect`) | Mengambil data jumlah anggota dari API backend `http://localhost:3001/api/v1/users`. |
| `handleNavigate(view)` | Memindahkan tampilan halaman aktif, menyimpan ke `localStorage`, dan memperbarui hash URL. |
| `handleCalculateSport(sportName)` | Membuka halaman kalkulator dengan nama olahraga yang dipilih dari Dashboard. |
| `handleAddBurnLog(entry)` | Menambahkan catatan sesi olahraga baru ke state dan `localStorage`. |
| `handleDeleteBurnLog(id)` | Menghapus satu catatan riwayat kalori berdasarkan `id`. |

| `sportData.js` | Kamus nilai MET (`SPORT_MET_KEYWORDS`) & pengali intensitas (`INTENSITY_MULTIPLIERS`) khusus untuk Kalkulator Bakar Kalori |

### `client-react/src/components/DashboardView.jsx`
| Fungsi / Bagian | Kegunaan |
| :--- | :--- |
| `DashboardView(...)` | Menampilkan hero banner, ringkasan angka 1 baris, filter kategori + pencarian olahraga, serta kartu olahraga. |

### `client-react/src/components/EquipmentView.jsx`
| Fungsi / Bagian | Kegunaan |
| :--- | :--- |
| `EquipmentView({ equipmentList })` | Menampilkan daftar alat olahraga lengkap dengan filter kategori dan kotak pencarian. |

### `client-react/src/components/FoodView.jsx`
| Fungsi / Bagian | Kegunaan |
| :--- | :--- |
| `FoodView({ foodList })` | Menampilkan daftar rekomendasi makanan sehat dengan filter tujuan latihan dan pencarian. |

### `client-react/src/components/CalorieCalculatorView.jsx`
| Fungsi / Bagian | Kegunaan |
| :--- | :--- |
| `CalorieCalculatorView(...)` | Menghitung kalori terbakar, kecepatan (`kkal/mnt`), kebutuhan air (`ml`), dan menampilkan riwayat tersimpan. |
| `handleSaveLog(event)` | Mengirim data hasil perhitungan saat ini untuk disimpan ke riwayat harian. |

### `client-react/src/components/SmartImage.jsx`
| Fungsi / Bagian | Kegunaan |
| :--- | :--- |
| `getBaseName(fileName)` | Menghapus ekstensi file agar komponen bisa mencoba berbagai format gambar secara berurutan. |
| `handleImageError()` | Berpindah ke ekstensi gambar berikutnya (`.jpg` -> `.jpeg` -> `.png` -> `.webp`) atau menampilkan placeholder jika belum ada file. |

### `expres-basic/main.js`
| Fungsi / Bagian | Kegunaan |
| :--- | :--- |
| `mysql.createConnection(...)` | Membuat koneksi ke database MySQL `db_sport_wellness`. |
| `app.get("/api/v1/users", ...)` | Endpoint API untuk mengambil seluruh data tabel `users` dari database dan mengirimkannya sebagai JSON. |
| `app.listen(3001, ...)` | Menjalankan server backend Express di port `3001`. |
