// ============================================================
// HafalanApp.jsx — Aplikasi Penghitung Hafalan Al-Qur'an
// Fitur: counter, progress bar, motivasi islami, riwayat
// Menggunakan: useState, spread operator, map()
// ============================================================

import { useState } from 'react'
import './App.css'

// ── Target hafalan ──
const TARGET = 30 // 30 juz

// ── Milestone pencapaian ──
const milestones = [
  { label: 'Pemula',   val: 1,  icon: '🌱' },
  { label: 'Berkembang', val: 5, icon: '🌿' },
  { label: 'Menengah', val: 10, icon: '🌳' },
  { label: 'Mahir',    val: 20, icon: '⭐' },
  { label: 'Hafidz',   val: 30, icon: '🏆' },
]

// ── Kutipan motivasi islami ──
const motivasiList = [
  { text: 'Sebaik-baik kalian adalah orang yang belajar Al-Qur\'an dan mengajarkannya.', sumber: 'HR. Bukhari' },
  { text: 'Orang yang mahir membaca Al-Qur\'an akan bersama para malaikat yang mulia.', sumber: 'HR. Bukhari & Muslim' },
  { text: 'Bacalah Al-Qur\'an, karena ia akan datang pada hari kiamat sebagai pemberi syafaat.', sumber: 'HR. Muslim' },
  { text: 'Sesungguhnya Allah mengangkat derajat suatu kaum dengan kitab ini.', sumber: 'HR. Muslim' },
  { text: 'Hati yang tidak ada Al-Qur\'an di dalamnya seperti rumah yang rusak.', sumber: 'HR. Tirmidzi' },
]

// ── Riwayat hafalan statis ──
const riwayatData = [
  { id: 1, surah: 'Al-Fatihah',  ayat: 7,  time: 'Kemarin' },
  { id: 2, surah: 'Al-Baqarah',  ayat: 20, time: '2 hari lalu' },
  { id: 3, surah: 'Ali Imran',   ayat: 15, time: '3 hari lalu' },
]

// ── Komponen Ring Progress SVG ──
const RingProgress = ({ value, max }) => {
  const radius = 66
  const circumference = 2 * Math.PI * radius
  const pct = Math.min(value / max, 1)
  const offset = circumference * (1 - pct)

  return (
    <div className="hafalan-counter__ring">
      <svg className="hafalan-counter__svg" viewBox="0 0 160 160">
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#6366f1" />
            <stop offset="50%"  stopColor="#a855f7" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
        <circle className="hafalan-counter__circle-bg"   cx="80" cy="80" r={radius} />
        <circle
          className="hafalan-counter__circle-fill"
          cx="80" cy="80" r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="hafalan-counter__center">
        <span className="hafalan-counter__number">{value}</span>
        <span className="hafalan-counter__unit">Juz</span>
      </div>
    </div>
  )
}

// ── Komponen utama HafalanApp ──
const HafalanApp = () => {
  // State counter hafalan
  const [juz, setJuz] = useState(0)

  // State riwayat sesi (spread operator saat tambah)
  const [riwayat, setRiwayat] = useState(riwayatData)

  // Motivasi berdasarkan progress
  const motivasiIndex = Math.min(Math.floor((juz / TARGET) * motivasiList.length), motivasiList.length - 1)
  const motivasi = motivasiList[motivasiIndex]

  // Persentase progress
  const progress = Math.round((juz / TARGET) * 100)

  // ── Tambah 1 juz ──
  const handleAdd = () => {
    if (juz >= TARGET) return
    const newJuz = juz + 1
    setJuz(newJuz)

    // Tambah ke riwayat menggunakan spread operator
    const newEntry = {
      id: Date.now(),
      surah: `Juz ke-${newJuz}`,
      ayat: Math.floor(Math.random() * 20) + 5,
      time: 'Baru saja',
    }
    setRiwayat([newEntry, ...riwayat])
  }

  // ── Kurangi 1 juz ──
  const handleMinus = () => {
    if (juz <= 0) return
    setJuz(juz - 1)
  }

  // ── Reset ──
  const handleReset = () => {
    setJuz(0)
    setRiwayat(riwayatData)
  }

  return (
    <div className="hafalan-app">

      {/* Header */}
      <div className="hafalan-app__header">
        <h1 className="hafalan-app__title">📖 Penghitung Hafalan</h1>
        <p className="hafalan-app__subtitle">Catat dan pantau progress hafalan Al-Qur'anmu</p>
      </div>

      {/* Ayat motivasi */}
      <div className="hafalan-ayat">
        <p className="hafalan-ayat__arabic">
          إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ
        </p>
        <p className="hafalan-ayat__latin">
          Innā naḥnu nazzalnā al-żikra wa innā lahū laḥāfiẓūn
        </p>
        <p className="hafalan-ayat__terjemah">
          "Sesungguhnya Kami-lah yang menurunkan Al-Qur'an, dan pasti Kami yang memeliharanya."
          — QS. Al-Hijr: 9
        </p>
      </div>

      {/* Counter utama */}
      <div className="hafalan-counter">
        {/* Ring progress */}
        <RingProgress value={juz} max={TARGET} />

        {/* Tombol aksi */}
        <div className="hafalan-counter__actions">
          {/* Kurangi */}
          <button
            className="hafalan-btn hafalan-btn--minus"
            onClick={handleMinus}
            disabled={juz === 0}
            aria-label="Kurangi 1 juz"
          >
            −
          </button>

          {/* Tambah */}
          <button
            className="hafalan-btn hafalan-btn--add"
            onClick={handleAdd}
            disabled={juz >= TARGET}
            aria-label="Tambah 1 juz"
          >
            + Tambah Juz
          </button>

          {/* Reset */}
          <button
            className="hafalan-btn hafalan-btn--reset"
            onClick={handleReset}
            aria-label="Reset hafalan"
          >
            ↺
          </button>
        </div>
      </div>

      {/* Progress bar dengan milestone */}
      <div className="hafalan-progress">
        <div className="hafalan-progress__header">
          <span className="hafalan-progress__title">Progress Hafalan</span>
          <span className="hafalan-progress__pct">{progress}% ({juz}/{TARGET} Juz)</span>
        </div>
        <div className="hafalan-progress__bar">
          <div className="hafalan-progress__fill" style={{ width: `${progress}%` }} />
        </div>

        {/* Milestone — map() */}
        <div className="hafalan-milestones">
          {milestones.map((m) => (
            <div
              key={m.val}
              className={`milestone ${juz >= m.val ? 'milestone--reached' : ''}`}
            >
              <span className="milestone__icon">{m.icon}</span>
              <span className="milestone__label">{m.label}</span>
              <span className="milestone__val">{m.val} Juz</span>
            </div>
          ))}
        </div>
      </div>

      {/* Motivasi islami */}
      <div className="hafalan-motivasi">
        <span className="hafalan-motivasi__icon">💬</span>
        <p className="hafalan-motivasi__text">
          "{motivasi.text}" — <strong>{motivasi.sumber}</strong>
        </p>
      </div>

      {/* Riwayat sesi — map() */}
      <div className="hafalan-history">
        <h3 className="hafalan-history__title">📋 Riwayat Sesi</h3>
        <div className="hafalan-history__list">
          {riwayat.slice(0, 5).map((item) => (
            <div key={item.id} className="history-item">
              <span className="history-item__surah">{item.surah}</span>
              <span className="history-item__ayat">{item.ayat} ayat</span>
              <span className="history-item__time">{item.time}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}

export default HafalanApp
