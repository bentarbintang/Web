import { useState } from 'react'
import {
  CALORIE_REFERENCE_WEIGHT_KG,
  INTENSITY_MULTIPLIERS,
  resolveSportMet,
} from '../data/sportData'

// Komponen Kalkulator Bakar Kalori: menghitung kalori otomatis dari olahraga yang diketik user
export function CalorieCalculatorView({
  initialSportName,
  burnLogs,
  onAddBurnLog,
  onDeleteBurnLog,
  onOpenFood,
  workoutList = [],
}) {
  const [sportInput, setSportInput] = useState(initialSportName || 'Jogging')
  const [weightKg, setWeightKg] = useState(CALORIE_REFERENCE_WEIGHT_KG)
  const [durationMin, setDurationMin] = useState(45)
  const [intensityId, setIntensityId] = useState('sedang')

  // Prioritaskan workout DB; jika tidak cocok, resolver memakai kamus MET lokal.
  const sportMet = resolveSportMet(sportInput, workoutList)
  const intensity =
    INTENSITY_MULTIPLIERS.find((item) => item.id === intensityId) || INTENSITY_MULTIPLIERS[1]

  const displaySportName = sportInput.trim() || 'Olahraga Umum'
  // Batasi input agar perhitungan tetap berada dalam rentang yang didukung kalkulator.
  const safeWeight = Math.max(30, Math.min(200, Number(weightKg) || 60))
  const safeDuration = Math.max(5, Math.min(300, Number(durationMin) || 30))

  // Menghitung kalori terbakar dengan rumus MET * berat(kg) * durasi(jam) * faktor intensitas
  const burnedCalories = Math.round(
    sportMet.met * safeWeight * (safeDuration / 60) * intensity.factor
  )
  const caloriesPerMinute = (burnedCalories / safeDuration).toFixed(1)
  const hydrationMl = Math.round(safeDuration * 10 + burnedCalories * 0.4)
  const totalLoggedToday = burnLogs.reduce((sum, item) => sum + item.calories, 0)

  // Fungsi untuk mengirim/menyimpan hasil hitungan kalori saat ini ke daftar riwayat harian
  function handleSaveLog(event) {
    event.preventDefault()
    onAddBurnLog({
      id: Date.now(),
      activityName: displaySportName,
      durationMin: safeDuration,
      weightKg: safeWeight,
      intensityLabel: intensity.label,
      calories: burnedCalories,
      time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    })
  }

  return (
    <section aria-labelledby="calculator-page-title">
      <div className="calculator-grid">
        <form className="panel calculator-form" onSubmit={handleSaveLog}>
          <div className="calc-field">
            <div className="field-header">
              <label htmlFor="sport-name-input">Jenis Olahraga</label>
              <span className="met-badge">
                {sportMet.isRecognized ? sportMet.matchedLabel : 'Standar'} · MET {sportMet.met}
              </span>
            </div>
            <input
              id="sport-name-input"
              type="text"
              placeholder="Tulis olahraga"
              value={sportInput}
              onChange={(e) => setSportInput(e.target.value)}
              list="workout-options"
            />
            {/* Saran nama olahraga dari MySQL, tetapi input manual tetap diperbolehkan. */}
            <datalist id="workout-options">
              {workoutList.map((workout) => (
                <option key={workout.id} value={workout.name} />
              ))}
            </datalist>
          </div>

          <div className="calc-field">
            <div className="field-header">
              <label htmlFor="weight-input">Berat Badan</label>
              <span className="field-value">{safeWeight} kg</span>
            </div>
            <div className="range-pair">
              <input
                type="range"
                min="35"
                max="150"
                value={safeWeight}
                onChange={(e) => setWeightKg(Number(e.target.value))}
              />
              <input
                id="weight-input"
                type="number"
                min="30"
                max="200"
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="calc-field">
            <div className="field-header">
              <label htmlFor="duration-input">Durasi</label>
              <span className="field-value">{safeDuration} menit</span>
            </div>
            <div className="range-pair">
              <input
                type="range"
                min="5"
                max="180"
                step="5"
                value={safeDuration}
                onChange={(e) => setDurationMin(Number(e.target.value))}
              />
              <input
                id="duration-input"
                type="number"
                min="5"
                max="300"
                value={durationMin}
                onChange={(e) => setDurationMin(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="calc-field">
            <span className="field-label-text">Intensitas</span>
            <div className="intensity-grid">
              {INTENSITY_MULTIPLIERS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className={`intensity-option ${intensityId === option.id ? 'active' : ''}`}
                  onClick={() => setIntensityId(option.id)}
                >
                  <strong>{option.label}</strong>
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="button button-primary calc-submit-btn">
            Simpan Riwayat
          </button>
        </form>

        <div className="calculator-results">
          <article className="result-summary-card">
            <p>Kalori Terbakar</p>
            <strong className="result-big-number">
              {burnedCalories} <small>kkal</small>
            </strong>
            <span className="result-subtext">
              {displaySportName} · {safeDuration} mnt · {intensity.label}
            </span>
          </article>

          <div className="result-mini-grid">
            <div className="stat-tile">
              <span>Kecepatan</span>
              <strong>{caloriesPerMinute} kkal/mnt</strong>
            </div>
            <div className="stat-tile">
              <span>Kebutuhan Air</span>
              <strong>{hydrationMl} ml</strong>
            </div>
          </div>

          <button
            type="button"
            className="button button-primary"
            onClick={onOpenFood}
          >
            Rekomendasi Makanan →
          </button>
        </div>
      </div>

      {burnLogs.length > 0 && (
        <section className="panel log-panel" aria-labelledby="burn-log-title">
          <div className="panel-heading">
            <div>
              <p className="section-kicker">
                <span /> Riwayat
              </p>
              <h2 id="burn-log-title">Total Terbakar: {totalLoggedToday} kkal</h2>
            </div>
          </div>

          <div className="burn-log-list">
            {burnLogs.map((log) => (
              <article className="workout-item" key={log.id}>
                <span className="workout-icon" aria-hidden="true">✓</span>
                <div className="workout-copy">
                  <span>{log.time} · {log.intensityLabel}</span>
                  <strong>{log.activityName}</strong>
                  <p>{log.durationMin} mnt · {log.weightKg} kg</p>
                </div>
                <strong className="log-kcal">{log.calories} kkal</strong>
                <button
                  type="button"
                  className="delete-log-btn"
                  onClick={() => onDeleteBurnLog(log.id)}
                  aria-label={`Hapus ${log.activityName}`}
                >
                  Hapus
                </button>
              </article>
            ))}
          </div>
        </section>
      )}
    </section>
  )
}
