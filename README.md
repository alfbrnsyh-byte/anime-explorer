# Anime Explorer

Aplikasi web frontend (HTML, CSS, JavaScript, Vite/Node.js) untuk menjelajahi anime
memakai [Kitsu API](https://kitsu.docs.apiary.io). Tidak memerlukan API key.

## Fitur
- Daftar anime terpopuler dengan pagination
- Pencarian anime berdasarkan judul
- Halaman detail: sinopsis, genre, skor, peringkat, studio, dan trailer

## Menjalankan
```bash
npm install
npm run dev
```
Buka alamat yang tampil di terminal (biasanya http://localhost:5173).

## Build produksi
```bash
npm run build
npm run preview
```

## Struktur
```
index.html     daftar + pencarian
detail.html    detail anime (?id=...)
src/api.js     fungsi fetch ke Kitsu API
src/main.js    logika daftar, pencarian, pagination
src/detail.js  logika halaman detail
src/style.css  tampilan
```
