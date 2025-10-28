# ReactJS Lanjutan — Genre & Penulis (Tugas)

## Base URL API
`https://akmal-bc.karyakreasi.id/`

> Catatan: Karena ini **Public API**, operasi `POST/PUT/DELETE` bisa saja tidak tersedia.
> Aplikasi ini tetap menyediakan form Update/Delete di UI dan akan menampilkan pesan error yang jelas jika endpoint tidak tersedia.

## Fitur
- Genre:
  - Read (GET /genres)
  - Create (POST /genres)*
  - Update (PUT /genres/:id)*
  - Delete (DELETE /genres/:id)*
- Penulis:
  - Read (GET /authors)
  - Create (POST /authors)*
  - Update (PUT /authors/:id)*
  - Delete (DELETE /authors/:id)*

Tanda * = tergantung ketersediaan endpoint pada Public API.

## Jalankan lokal
```bash
npm install
npm run dev
```

Buka: `http://localhost:5173/`

## Untuk Pengumpulan Tugas #1
- Minimal: **Read + Create** pada Genre & Penulis (UI dan logic tersedia).
- Jika endpoint POST/PUT/DELETE tidak tersedia, sertakan **screenshot error** dan jelaskan di laporan.

## Untuk Tugas #2
1. **Buat fitur Update dan Delete** (sudah ada di UI & code).
2. Upload kode ke **GitHub repo PRIVATE** dan invite **mentor**.
3. Salin link repo ke **MS Word**, jelaskan langkah & endpoint, lalu **export PDF** dan unggah ke **LMS**.
