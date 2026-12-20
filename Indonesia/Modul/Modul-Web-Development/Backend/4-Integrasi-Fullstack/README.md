# Backend 4: Integrasi Full-Stack (Frontend + CORS + Express + SQLite)

Estimasi waktu belajar: ~2,5–3 jam
Prasyarat: [Frontend 4](../../Frontend/4-DOM-Interactivity/README.md), [Backend 2](../2-Express-Server/README.md), [Backend 3](../3-API/README.md), dan [Database SQLite](../../Database/README.md).

Di modul-modul sebelumnya, Frontend, Backend, dan Database masih berjalan terpisah. Di modul ini kita **menyatukan ketiganya** menjadi satu alur *end-to-end* yang utuh: halaman HTML mengambil data dari server Express menggunakan `fetch`, dan Express membaca data tersebut dari database SQLite lokal dengan *parameterized query*.

## Capaian Pembelajaran

- Menghubungkan server Express dengan database SQLite lokal menggunakan *parameterized query*.
- Mengonfigurasi middleware **CORS** secara aman untuk origin latihan lokal.
- Mengambil data API dari halaman Frontend (`fetch`), serta menampilkan status *loading*, *empty*, dan *error* dengan jujur.

## Alur Data End-to-End

```mermaid
flowchart LR
    FE["Frontend (index.html)"] -->|"GET /api/services?q=..."| EX["Express Server (127.0.0.1:3000)"]
    EX -->|"Middleware CORS"| EX
    EX -->|"Parameterized SQL Query"| DB[("SQLite (lab.db)")]
    DB -->|"Baris Data"| EX
    EX -->|"200 OK (JSON)"| FE
```

## Alat dan Persiapan Praktikum

- Node.js LTS, npm, browser modern, dan terminal.
- Masuk ke folder ini lalu pasang dependensi:
  ```bash
  npm install
  ```
  Dependensi yang dipasang:
  - `express`: framework web server HTTP.
  - `cors`: menambahkan header `Access-Control-Allow-Origin` agar browser mengizinkan Frontend membaca respons API.
  - `better-sqlite3`: driver SQLite lokal yang cepat dan mendukung *parameterized query*. (Jika perangkatmu mengalami kendala kompilasi C++ saat memasang `better-sqlite3` dan sudah memakai Node.js v22.5+, kamu juga bisa melihat contoh penggunaan `node:sqlite` bawaan tanpa instalasi paket eksternal di [Proyek Praktik](../../../../Practice-Project/app/server.js).)

## Langkah-Langkah Praktikum (Hands-on)

1. Pelajari [server.js](./server.js): perhatikan bagaimana tabel `services` dibuat otomatis jika belum ada, bagaimana `cors(...)` membatasi origin, dan bagaimana parameter `?` digunakan pada query SQL `WHERE name LIKE ?`.
2. Jalankan backend dengan `npm start` (server berjalan di `http://127.0.0.1:3000`).
3. Uji endpoint langsung di browser:
   - `http://127.0.0.1:3000/api/services`
   - `http://127.0.0.1:3000/api/services?q=ruang`
4. Buka [index.html](./index.html) melalui Live Server atau langsung di browser, lalu coba cari layanan.
5. **Uji kondisi error**: hentikan server Express (`Ctrl+C`), lalu tekan tombol **Muat Ulang / Cari** di browser. Pastikan halaman menampilkan pesan error yang jelas, bukan daftar kosong seolah-olah berhasil.
6. **Uji CORS**: coba nonaktifkan baris `app.use(cors(...))` sementara, restart server, dan amati pesan error CORS yang muncul di tab **Console** Developer Tools.

## Tugas Modul

Tambahkan endpoint `POST /api/services` pada [server.js](./server.js) untuk menambah layanan baru (validasi bahwa `name` dan `description` tidak kosong, kembalikan status `400` jika tidak valid dan `201` jika berhasil), lalu tambahkan form sederhana di [index.html](./index.html) untuk mengirim data tersebut dengan `fetch(..., { method: "POST" })`.

## Referensi

- [Express: CORS middleware](https://expressjs.com/en/resources/middleware/cors.html)
- [MDN: Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- [OWASP: SQL Injection Prevention](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html)
