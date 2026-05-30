# Tugas 4 — Penghitung Hafalan Al-Qur'an

Aplikasi React untuk mencatat dan memantau progress hafalan Al-Qur'an.

## Konsep yang Digunakan

- **useState** — menyimpan state jumlah juz dan riwayat sesi
- **spread operator** — menambah entri riwayat baru (`[entri, ...riwayat]`)
- **map()** — render milestone dan daftar riwayat
- **Functional Component** — semua komponen menggunakan function
- **SVG dinamis** — ring progress dihitung dari state juz

## Fitur

- Ring progress SVG animasi (gradient ungu-pink)
- Tombol Tambah Juz, Kurangi Juz, dan Reset
- Progress bar dengan persentase
- 5 milestone pencapaian (Pemula → Hafidz)
- Motivasi islami yang berubah sesuai progress
- Riwayat sesi hafalan (5 entri terakhir)
- Ayat Al-Qur'an pembuka (QS. Al-Hijr: 9)

## Cara Menjalankan

```bash
# 1. Masuk ke folder project
cd tugas-4-penghitung-hafalan

# 2. Install dependencies
npm install

# 3. Jalankan development server
npm run dev
```

Buka browser di `http://localhost:5173`

## Build untuk Production

```bash
npm run build
npm run preview
```

## Struktur File

```
tugas-4-penghitung-hafalan/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx      ← entry point
    ├── index.css     ← reset & base styles
    ├── App.jsx       ← komponen utama + logika counter
    └── App.css       ← styling lengkap
```
