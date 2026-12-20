# Practice Project: Portal Layanan & Reservasi Laboratorium

Estimasi waktu pengerjaan: ~8–12 jam (dicicil paralel saat mempelajari modul)
Aplikasi referensi siap pakai: Tersedia di folder [app/](./app/) (`Node.js 22+` tanpa perlu kompilasi dependensi tambahan).

Proyek praktik ini menyatukan seluruh materi kurikulum menjadi aplikasi *full-stack* yang nyata: **Portal Layanan & Reservasi Laboratorium**. Selain menampilkan daftar layanan dan jadwal lab, aplikasi ini mendukung pencarian & filter kategori, pengajuan reservasi (`POST`), persetujuan/pembatalan status (`PATCH`), penghapusan data (`DELETE`), penyimpanan relasional SQLite (`services` & `bookings`), serta pengujian API otomatis.

## Mengapa Proyek Ini Cocok untuk Portofolio?

Kalau cuma bikin halaman statis atau daftar baca-saja (`GET`), biasanya terlihat terlalu sederhana seperti latihan tutorial. Versi di [app/](./app/) dibuat lebih lengkap supaya bisa langsung dipakai sebagai contoh proyek di GitHub:

- Pakai dua tabel SQLite yang saling terhubung (`services` dan `bookings` lewat foreign key), lengkap dengan validasi input di server dan status HTTP yang sesuai (`200`, `201`, `400`, `404`).
- Query SQL pakai placeholder (`?`) supaya aman dari SQL injection, render DOM pakai `textContent` supaya aman dari XSS, navigasi keyboard jalan, dan pesan loading/kosong/error jelas.
- Memakai modul bawaan Node.js (`node:http` dan `node:sqlite`) jadi langsung jalan tanpa ribet install paket C++, dan sudah ada skrip tes API (`npm test`).

## Arsitektur Proyek

```mermaid
flowchart LR
    U["Mahasiswa (Browser)"] -->|"HTTP"| FE["Frontend (HTML, CSS, JS di public/)"]
    FE -->|"GET / POST / PATCH / DELETE"| API["Backend REST API (server.js)"]
    API -->|"Parameterized SQL"| DB[("SQLite (services & bookings)")]
    API -->|"JSON + Status Code"| FE
```

## Menjalankan Aplikasi Referensi (`app/`)

Prasyarat: **Node.js v22.5+** (`node -v`).

```bash
cd app
npm test    # Menjalankan simulasi 9 skenario uji API CRUD & validasi
npm start   # Menjalankan server di http://127.0.0.1:3000
```

## Kontrak REST API

| Method | Endpoint | Fungsi |
| --- | --- | --- |
| `GET` | `/api/health` | Memeriksa kesehatan server (`{"status":"ok"}`). |
| `GET` | `/api/services?q=...&category=...&available=1` | Mengambil daftar layanan beserta filter opsional. |
| `GET` | `/api/services/:id` | Mengambil detail satu layanan. |
| `GET` | `/api/bookings` | Mengambil riwayat reservasi lengkap dengan nama layanan. |
| `POST` | `/api/bookings` | Membuat reservasi baru dengan validasi layanan tersedia. |
| `PATCH` | `/api/bookings/:id` | Mengubah status reservasi (`approved` atau `cancelled`). |
| `DELETE` | `/api/bookings/:id` | Menghapus catatan reservasi. |

## Tahapan Pengerjaan Sendiri

### Tahap 1 — Masalah dan Rancangan
1. Rumuskan masalah pengguna dalam satu kalimat dan tentukan ruang lingkup versi 1.0 (katalog layanan + reservasi tanpa login rumit).
2. Buat *user flow*, *wireframe*, dan prototipe Figma, lalu uji ke teman untuk mencatat bagian yang membingungkan.

### Tahap 2 — Frontend Semantik & Responsif
3. Susun HTML semantik (`header`, `nav`, `main`, `section`, `aside`, `footer`) dengan label form yang terhubung (`for` dan `id`).
4. Tata tampilan responsif dengan CSS Grid/Flexbox serta fokus keyboard yang terlihat jelas.
5. Terapkan JavaScript untuk memanggil API (`fetch`) dan merender elemen DOM menggunakan `textContent`.

### Tahap 3 — Backend API, Database & Pengujian
6. Rancang dua tabel SQL relasional (`services` dan `bookings`) dengan *foreign key* dan *parameterized query*.
7. Uji kondisi normal, hasil pencarian kosong, input salah (`400`), layanan tidak tersedia (`400`), data tidak ada (`404`), serta server mati.
8. Tulis skrip uji otomatis seperti [app/test-api.mjs](./app/test-api.mjs) agar setiap perubahan bisa diverifikasi ulang dengan cepat.

### Tahap 4 — Publikasi & Kemasan Portofolio
9. Bungkus dengan Docker atau *deploy* ke VPS/platform pilihan setelah mendapat persetujuan pembimbing.
10. Siapkan repositori GitHub khusus proyek ini dengan kelengkapan portofolio berikut:
    - `README.md` berisi ringkasan masalah, arsitektur, cara menjalankan (`npm start` & `npm test`), dan tangkapan layar tampilan desktop/ponsel.
    - Riwayat commit Git yang rapi dan `.gitignore` agar file `.db` dan `.env` tidak ikut ter-upload.
    - Contoh poin deskripsi untuk CV: *"Membangun Portal Layanan & Reservasi Laboratorium (Node.js, SQLite, REST API, HTML/CSS/JS) dengan validasi input, skema relasional, serta 9 skenario uji integrasi API otomatis."*

## Rubrik Penilaian Proyek Praktik

| Kriteria | Bobot | Indikator Lulus / Baik |
| --- | --- | --- |
| **Desain & Pengalaman Pengguna** | 20% | Masalah pengguna jelas, prototipe Figma teruji, tata letak responsif di layar ponsel & desktop. |
| **Fungsionalitas & Integrasi Data** | 30% | Filter layanan dan alur CRUD reservasi berjalan baik; status *loading*, kosong, dan *error* tampil jujur. |
| **Kualitas Kode & Aksesibilitas** | 20% | HTML semantik, navigasi keyboard berfungsi, DOM aman (`textContent`), dan SQL terparameterisasi. |
| **Keamanan & Deployment** | 15% | Tidak ada token/password/file `.db` di Git (`.gitignore` rapi), server dapat dijalankan sesuai panduan. |
| **Dokumentasi & Pengujian** | 15% | `README` cara menjalankan lengkap, skrip uji API lulus, dan refleksi ditulis jelas. |

## Referensi

- [MDN Web Docs](https://developer.mozilla.org/)
- [Node.js Documentation](https://nodejs.org/docs/latest/api/)
- [SQLite Documentation](https://www.sqlite.org/docs.html)
- [Docker Documentation](https://docs.docker.com/)
