// Catatan arsitektur:
// Seluruh data utama web (workouts, equipment, nutrition_foods, users) sekarang diambil
// langsung dari database MySQL (db_sport_wellness) melalui server Express.
// File ini hanya menyimpan kamus nilai MET & pengali intensitas untuk Kalkulator Bakar Kalori
// agar user dapat mengetik jenis olahraga secara bebas dan kalorinya tetap terhitung otomatis.

export const SPORT_MET_KEYWORDS = [
  // Frasa spesifik (dicek lebih dulu agar tidak tertukar dengan kata tunggal)
  { keyword: 'lari cepat', label: 'Lari Cepat / Sprint', met: 11.0 },
  { keyword: 'lari gawang', label: 'Lari Gawang (Hurdles)', met: 10.0 },
  { keyword: 'lari jarak jauh', label: 'Lari Jarak Jauh', met: 9.0 },
  { keyword: 'trail running', label: 'Trail Running', met: 9.5 },
  { keyword: 'lompat tali', label: 'Lompat Tali', met: 11.5 },
  { keyword: 'lompat jauh', label: 'Lompat Jauh', met: 6.0 },
  { keyword: 'lompat tinggi', label: 'Lompat Tinggi', met: 6.0 },
  { keyword: 'lompat galah', label: 'Lompat Galah', met: 6.5 },
  { keyword: 'tolak peluru', label: 'Tolak Peluru', met: 5.0 },
  { keyword: 'lempar lembing', label: 'Lempar Lembing', met: 5.0 },
  { keyword: 'lempar cakram', label: 'Lempar Cakram', met: 5.0 },
  { keyword: 'sepeda cepat', label: 'Bersepeda Cepat', met: 10.0 },
  { keyword: 'balap sepeda', label: 'Balap Sepeda', met: 10.5 },
  { keyword: 'mountain bike', label: 'Mountain Bike (MTB)', met: 8.5 },
  { keyword: 'jalan cepat', label: 'Jalan Cepat', met: 4.8 },
  { keyword: 'jalan santai', label: 'Jalan Santai', met: 3.5 },
  { keyword: 'naik tangga', label: 'Naik Tangga', met: 8.8 },
  { keyword: 'tenis meja', label: 'Tenis Meja', met: 4.0 },
  { keyword: 'table tennis', label: 'Tenis Meja', met: 4.0 },
  { keyword: 'bulu tangkis', label: 'Bulu Tangkis', met: 7.0 },
  { keyword: 'sepak bola', label: 'Sepak Bola', met: 8.5 },
  { keyword: 'american football', label: 'American Football', met: 8.0 },
  { keyword: 'sepak takraw', label: 'Sepak Takraw', met: 8.0 },
  { keyword: 'voli pantai', label: 'Voli Pantai', met: 8.0 },
  { keyword: 'beach volleyball', label: 'Voli Pantai', met: 8.0 },
  { keyword: 'bola tangan', label: 'Bola Tangan (Handball)', met: 9.0 },
  { keyword: 'bola basket', label: 'Bola Basket', met: 8.0 },
  { keyword: 'bola voli', label: 'Bola Voli', met: 5.5 },
  { keyword: 'hoki es', label: 'Hoki Es (Ice Hockey)', met: 8.5 },
  { keyword: 'ice hockey', label: 'Hoki Es', met: 8.5 },
  { keyword: 'field hockey', label: 'Hoki Lapangan', met: 8.0 },
  { keyword: 'hoki lapangan', label: 'Hoki Lapangan', met: 8.0 },
  { keyword: 'angkat beban', label: 'Angkat Beban', met: 6.0 },
  { keyword: 'angkat besi', label: 'Angkat Besi', met: 6.5 },
  { keyword: 'panjat tebing', label: 'Panjat Tebing', met: 7.5 },
  { keyword: 'naik gunung', label: 'Mendaki / Hiking', met: 6.5 },
  { keyword: 'pencak silat', label: 'Pencak Silat', met: 8.5 },
  { keyword: 'muay thai', label: 'Muay Thai', met: 10.0 },
  { keyword: 'jiu jitsu', label: 'Jiu-Jitsu', met: 8.5 },
  { keyword: 'jiujitsu', label: 'Jiu-Jitsu', met: 8.5 },
  { keyword: 'wing chun', label: 'Wing Chun', met: 7.5 },
  { keyword: 'kung fu', label: 'Kung Fu / Wushu', met: 8.0 },
  { keyword: 'polo air', label: 'Polo Air', met: 9.5 },
  { keyword: 'water polo', label: 'Polo Air', met: 9.5 },
  { keyword: 'loncat indah', label: 'Loncat Indah', met: 5.0 },
  { keyword: 'arung jeram', label: 'Arung Jeram', met: 6.5 },
  { keyword: 'ski air', label: 'Ski Air', met: 6.5 },
  { keyword: 'sepatu roda', label: 'Sepatu Roda', met: 7.0 },
  { keyword: 'inline skating', label: 'Inline Skating', met: 7.5 },
  { keyword: 'roller skating', label: 'Roller Skating', met: 7.0 },
  { keyword: 'ice skating', label: 'Ice Skating', met: 7.0 },
  { keyword: 'figure skating', label: 'Figure Skating', met: 7.0 },
  { keyword: 'speed skating', label: 'Speed Skating', met: 9.0 },
  { keyword: 'senam artistik', label: 'Senam Artistik', met: 5.5 },
  { keyword: 'senam ritmik', label: 'Senam Ritmik', met: 5.0 },

  // Kata tunggal umum (100+ referensi Wikipedia List of Sports)
  { keyword: 'sprint', label: 'Sprint', met: 11.0 },
  { keyword: 'skipping', label: 'Skipping', met: 11.5 },
  { keyword: 'hiit', label: 'HIIT', met: 9.5 },
  { keyword: 'tabata', label: 'Tabata / HIIT', met: 9.5 },
  { keyword: 'crossfit', label: 'CrossFit', met: 9.0 },
  { keyword: 'triatlon', label: 'Triatlon', met: 10.0 },
  { keyword: 'triathlon', label: 'Triatlon', met: 10.0 },
  { keyword: 'duatlon', label: 'Duatlon', met: 9.5 },
  { keyword: 'pentatlon', label: 'Pentatlon', met: 8.5 },
  { keyword: 'decathlon', label: 'Decathlon', met: 8.0 },
  { keyword: 'kickboxing', label: 'Kickboxing', met: 10.0 },
  { keyword: 'boxing', label: 'Boxing / Tinju', met: 9.0 },
  { keyword: 'tinju', label: 'Tinju', met: 9.0 },
  { keyword: 'mma', label: 'MMA', met: 10.0 },
  { keyword: 'taekwondo', label: 'Taekwondo', met: 8.5 },
  { keyword: 'karate', label: 'Karate', met: 8.5 },
  { keyword: 'silat', label: 'Pencak Silat', met: 8.5 },
  { keyword: 'judo', label: 'Judo', met: 8.5 },
  { keyword: 'gulat', label: 'Gulat (Wrestling)', met: 8.0 },
  { keyword: 'wrestling', label: 'Gulat (Wrestling)', met: 8.0 },
  { keyword: 'anggar', label: 'Anggar (Fencing)', met: 6.0 },
  { keyword: 'fencing', label: 'Anggar (Fencing)', met: 6.0 },
  { keyword: 'kendo', label: 'Kendo', met: 7.5 },
  { keyword: 'capoeira', label: 'Capoeira', met: 8.0 },
  { keyword: 'wushu', label: 'Wushu', met: 8.0 },
  { keyword: 'squash', label: 'Squash', met: 8.5 },
  { keyword: 'padel', label: 'Padel', met: 8.5 },
  { keyword: 'pickleball', label: 'Pickleball', met: 5.5 },
  { keyword: 'racquetball', label: 'Racquetball', met: 8.0 },
  { keyword: 'futsal', label: 'Futsal', met: 8.5 },
  { keyword: 'soccer', label: 'Sepak Bola', met: 8.5 },
  { keyword: 'rugby', label: 'Rugby', met: 8.5 },
  { keyword: 'handball', label: 'Handball', met: 9.0 },
  { keyword: 'lacrosse', label: 'Lacrosse', met: 8.0 },
  { keyword: 'netball', label: 'Netball', met: 7.0 },
  { keyword: 'floorball', label: 'Floorball', met: 8.0 },
  { keyword: 'dodgeball', label: 'Dodgeball', met: 6.5 },
  { keyword: 'hoki', label: 'Hoki', met: 8.0 },
  { keyword: 'hockey', label: 'Hoki', met: 8.0 },
  { keyword: 'basket', label: 'Basket', met: 8.0 },
  { keyword: 'basketball', label: 'Basket', met: 8.0 },
  { keyword: 'bisbol', label: 'Bisbol (Baseball)', met: 5.0 },
  { keyword: 'baseball', label: 'Baseball', met: 5.0 },
  { keyword: 'sofbol', label: 'Sofbol (Softball)', met: 5.0 },
  { keyword: 'softball', label: 'Softball', met: 5.0 },
  { keyword: 'kriket', label: 'Kriket (Cricket)', met: 5.0 },
  { keyword: 'cricket', label: 'Cricket', met: 5.0 },
  { keyword: 'renang', label: 'Renang', met: 8.0 },
  { keyword: 'swimming', label: 'Renang', met: 8.0 },
  { keyword: 'selam', label: 'Selam (Diving)', met: 6.0 },
  { keyword: 'diving', label: 'Selam / Loncat Indah', met: 6.0 },
  { keyword: 'selancar', label: 'Selancar (Surfing)', met: 5.5 },
  { keyword: 'surfing', label: 'Surfing', met: 5.5 },
  { keyword: 'wakeboarding', label: 'Wakeboarding', met: 6.5 },
  { keyword: 'paddleboard', label: 'Paddleboarding', met: 6.0 },
  { keyword: 'layar', label: 'Layar (Sailing)', met: 4.0 },
  { keyword: 'sailing', label: 'Sailing', met: 4.0 },
  { keyword: 'rafting', label: 'Arung Jeram', met: 6.5 },
  { keyword: 'kettlebell', label: 'Kettlebell', met: 8.0 },
  { keyword: 'powerlifting', label: 'Powerlifting', met: 6.5 },
  { keyword: 'weightlifting', label: 'Angkat Besi', met: 6.5 },
  { keyword: 'calisthenics', label: 'Calisthenics', met: 7.5 },
  { keyword: 'gymnastics', label: 'Gymnastics', met: 5.5 },
  { keyword: 'trampolin', label: 'Trampolin', met: 5.5 },
  { keyword: 'parkour', label: 'Parkour', met: 8.0 },
  { keyword: 'tenis', label: 'Tenis', met: 7.5 },
  { keyword: 'tennis', label: 'Tenis', met: 7.5 },
  { keyword: 'bouldering', label: 'Bouldering', met: 7.5 },
  { keyword: 'climbing', label: 'Panjat Tebing', met: 7.5 },
  { keyword: 'jogging', label: 'Jogging', met: 7.0 },
  { keyword: 'lari', label: 'Lari', met: 7.5 },
  { keyword: 'running', label: 'Lari', met: 7.5 },
  { keyword: 'marathon', label: 'Marathon', met: 9.0 },
  { keyword: 'badminton', label: 'Bulu Tangkis', met: 7.0 },
  { keyword: 'dayung', label: 'Dayung', met: 7.0 },
  { keyword: 'rowing', label: 'Dayung', met: 7.0 },
  { keyword: 'kano', label: 'Kano (Canoeing)', met: 6.0 },
  { keyword: 'canoeing', label: 'Canoeing', met: 6.0 },
  { keyword: 'kayak', label: 'Kayak', met: 6.5 },
  { keyword: 'zumba', label: 'Zumba', met: 6.5 },
  { keyword: 'aerobik', label: 'Senam Aerobik', met: 6.5 },
  { keyword: 'senam', label: 'Senam', met: 6.0 },
  { keyword: 'hiking', label: 'Hiking', met: 6.5 },
  { keyword: 'mendaki', label: 'Mendaki', met: 6.5 },
  { keyword: 'orienteering', label: 'Orienteering', met: 7.5 },
  { keyword: 'mtb', label: 'Mountain Bike', met: 8.5 },
  { keyword: 'bmx', label: 'BMX', met: 8.5 },
  { keyword: 'sepeda', label: 'Bersepeda', met: 6.5 },
  { keyword: 'gowes', label: 'Bersepeda', met: 6.5 },
  { keyword: 'cycling', label: 'Bersepeda', met: 6.5 },
  { keyword: 'spinning', label: 'Spinning', met: 8.5 },
  { keyword: 'ski', label: 'Ski', met: 7.0 },
  { keyword: 'snowboard', label: 'Snowboarding', met: 6.5 },
  { keyword: 'biathlon', label: 'Biathlon', met: 9.0 },
  { keyword: 'curling', label: 'Curling', met: 4.0 },
  { keyword: 'gym', label: 'Gym / Beban', met: 6.0 },
  { keyword: 'fitness', label: 'Fitness', met: 6.0 },
  { keyword: 'beban', label: 'Latihan Beban', met: 6.0 },
  { keyword: 'barbel', label: 'Latihan Beban', met: 6.0 },
  { keyword: 'dumbbell', label: 'Latihan Beban', met: 6.0 },
  { keyword: 'skateboard', label: 'Skateboard', met: 6.0 },
  { keyword: 'longboard', label: 'Longboard', met: 5.5 },
  { keyword: 'voli', label: 'Bola Voli', met: 5.5 },
  { keyword: 'volleyball', label: 'Bola Voli', met: 5.5 },
  { keyword: 'berkuda', label: 'Berkuda (Equestrian)', met: 4.5 },
  { keyword: 'equestrian', label: 'Berkuda', met: 4.5 },
  { keyword: 'polo', label: 'Polo', met: 6.5 },
  { keyword: 'golf', label: 'Golf', met: 4.3 },
  { keyword: 'bowling', label: 'Bowling', met: 3.5 },
  { keyword: 'biliar', label: 'Biliar', met: 2.5 },
  { keyword: 'snooker', label: 'Snooker', met: 2.5 },
  { keyword: 'darts', label: 'Darts', met: 2.5 },
  { keyword: 'pingpong', label: 'Tenis Meja', met: 4.0 },
  { keyword: 'panahan', label: 'Panahan', met: 3.8 },
  { keyword: 'archery', label: 'Panahan', met: 3.8 },
  { keyword: 'menembak', label: 'Menembak (Shooting)', met: 2.5 },
  { keyword: 'pilates', label: 'Pilates', met: 3.8 },
  { keyword: 'jalan', label: 'Jalan Kaki', met: 3.5 },
  { keyword: 'walking', label: 'Jalan Kaki', met: 3.5 },
  { keyword: 'yoga', label: 'Yoga', met: 3.0 },
  { keyword: 'stretching', label: 'Peregangan', met: 2.8 },
  { keyword: 'peregangan', label: 'Peregangan', met: 2.8 },
]

function normalizeSportName(name = '') {
  return String(name)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

export const CALORIE_REFERENCE_WEIGHT_KG = 65

// Mencocokkan olahraga dari database sebelum memakai estimasi kata kunci lokal.
export function resolveSportMet(inputText = '', workoutList = []) {
  const normalized = inputText.trim().toLowerCase()
  if (!normalized) {
    return { matchedLabel: 'Olahraga Umum', met: 6.0, isRecognized: false }
  }

  const normalizedQuery = normalizeSportName(inputText)
  const databaseMatches = workoutList.filter((workout) => {
    const name = normalizeSportName(workout.name)
    return name && (name.includes(normalizedQuery) || normalizedQuery.includes(name))
  })
  const databaseWorkout =
    databaseMatches.find((workout) => normalizeSportName(workout.name) === normalizedQuery) ||
    (databaseMatches.length === 1 ? databaseMatches[0] : null)

  if (databaseWorkout) {
    const durationMin = Number(databaseWorkout.durationMin)
    const calories = Number(databaseWorkout.calories)
    if (durationMin > 0 && calories > 0) {
      const met = calories / (CALORIE_REFERENCE_WEIGHT_KG * (durationMin / 60))
      return {
        matchedLabel: databaseWorkout.name,
        met: Number(met.toFixed(1)),
        isRecognized: true,
      }
    }
  }

  const found = SPORT_MET_KEYWORDS.find((entry) => normalized.includes(entry.keyword))
  if (found) {
    return { matchedLabel: found.label, met: found.met, isRecognized: true }
  }

  return { matchedLabel: 'Estimasi Standar', met: 6.0, isRecognized: false }
}

export const INTENSITY_MULTIPLIERS = [
  { id: 'ringan', label: 'Ringan', factor: 0.85, desc: 'Napas santai, masih mudah berbicara' },
  { id: 'sedang', label: 'Sedang', factor: 1.0, desc: 'Detak jantung naik stabil, berkeringat' },
  { id: 'tinggi', label: 'Tinggi', factor: 1.2, desc: 'Usaha maksimal, napas cepat' },
]
