# Layanan dan Infrastruktur Aplikasi Internet
### Kurikulum Belajar Mandiri Laboratorium

Modul ini dibuat untuk mahasiswa yang baru mulai belajar dari nol. Materinya bisa diikuti bertahap sesuai waktu masing-masing, mulai dari pakai Git dan memahami cara kerja jaringan internet, desain UI/UX, bikin web dan aplikasi mobile, sampai menjalankan aplikasi di server.

## Arsitektur Aplikasi Internet

```mermaid
flowchart TB
    UX["0. Perancangan UI/UX (Figma)"] -.->|"Wireframe & Prototipe"| CLIENT
    subgraph CLIENT["Aplikasi Klien"]
        WEB["Web Frontend (HTML, CSS, JS, React)"]
        MOB["Mobile App (Flutter / React Native)"]
    end
    CLIENT -->|"HTTP / HTTPS (JSON)"| NGINX["Web Server / Reverse Proxy (Nginx)"]
    NGINX -->|"proxy_pass /api"| BE["Backend API (Node.js + Express)"]
    BE -->|"Parameterized SQL"| DB[("Database (SQLite / MySQL / PostgreSQL / BaaS)")]
    subgraph INFRA["Infrastruktur & Deployment"]
        NGINX
        BE
        DB
    end
```

Cara kerjanya mirip restoran: **HTML** adalah struktur bangunan, **CSS** adalah tata ruang dan tampilannya, **JavaScript** adalah interaksi di meja tamu, **Backend/API** adalah pelayan dan dapur yang memproses pesanan, **Database** adalah gudang penyimpanan data, **Nginx** adalah resepsionis yang mengarahkan tamu ke meja atau dapur, dan **Server/Docker** adalah tempat seluruh sistem berjalan.

## Peta Kurikulum & Estimasi Waktu

Total waktu belajar sekitar **45–60 jam** (bisa diselesaikan dalam ~4 minggu intensif atau ~8 minggu santai dengan 6–8 jam per minggu):

| Urutan | Modul | Fokus Utama | Estimasi |
| --- | --- | --- | --- |
| 0 | [Modul Prasyarat](./Modul/Modul-Prasyarat/README.md) | Git/GitHub dasar, `.gitignore`, DNS, IP/Port, HTTP/HTTPS, CORS, Firewall. | 3–4 jam |
| 1 | [Modul UI/UX](./Modul/Modul-UI-UX/README.md) | Perumusan masalah, *user flow*, *wireframe*, dan prototipe Figma. | 4–6 jam |
| 2 | [Modul Web Development](./Modul/Modul-Web-Development/README.md) | Frontend (`1-HTML` s.d. `6-React.js`), Backend (`1-Node.js` s.d. `4-Integrasi-Fullstack`), dan Database. | 20–28 jam |
| 3 | [Modul Mobile Development](./Modul/Modul-Mobile-Development/README.md) | Flutter & React Native dasar, State Management, dan Integrasi API Mobile. | 8–10 jam |
| 4 | [Modul Infrastruktur Server](./Modul/Modul-Infrastruktur-Server/README.md) | Linux Ubuntu, Nginx (statis & *reverse proxy*), Docker/Compose, dan Deployment. | 6–8 jam |
| 5 | [Proyek Praktik](./Practice-Project/README.md) | Proyek terpadu **Portal Layanan & Reservasi Laboratorium** (siap portofolio). | 8–12 jam |

## Struktur Direktori

```text
Indonesia/
├── README.md
├── Modul/
│   ├── Modul-Prasyarat/
│   │   ├── 1-Git-dan-GitHub/
│   │   └── 2-Dasar-Jaringan-Internet/
│   ├── Modul-UI-UX/
│   ├── Modul-Web-Development/
│   │   ├── Frontend/ (1-HTML, 2-CSS, 3-JavaScript, 4-DOM-Interactivity, 5-TailwindCSS, 6-React.js)
│   │   ├── Backend/  (1-Node.js, 2-Express-Server, 3-API, 4-Integrasi-Fullstack)
│   │   └── Database/ (SQLite/SQL, MySQL, PostgreSQL, Supabase, Firebase)
│   ├── Modul-Mobile-Development/
│   │   ├── 1-Flutter-Dasar/
│   │   ├── 2-React-Native-Dasar/
│   │   ├── 3-State-Management/
│   │   └── 4-Mobile-API-Integration/
│   └── Modul-Infrastruktur-Server/
│       ├── 1-Linux-OS-Setup/
│       ├── 2-Web-Server-Nginx/
│       ├── 3-Docker-Containerization/
│       └── 4-Deployment-Methods/
└── Practice-Project/
```

## Alat dan Persiapan Praktikum

- Komputer, editor kode (misal VS Code), browser (Chrome/Firefox), dan terminal.
- **Git** untuk mencatat riwayat perubahan kode. Jangan pernah meng-commit kata sandi, token, atau *private key* ke Git.
- Pasang runtime sesuai modul yang sedang dipelajari: **Node.js LTS** (disarankan v22+ agar mendukung `node:sqlite` bawaan), **Flutter SDK** atau **Expo/React Native**, dan **Docker**.
- Gunakan data fiktif saat berlatih. Untuk VM atau layanan cloud berbayar, pastikan mendapat izin pembimbing dan cek batas gratisnya.

## Cara Belajar yang Disarankan

1. Mulai dari [Modul Prasyarat](./Modul/Modul-Prasyarat/README.md) agar terbiasa dengan Git dan istilah jaringan.
2. Ikuti **UI/UX** -> **Web Development** -> **Mobile Development** (pilih Flutter atau React Native sesuai minat) -> **Infrastruktur Server**.
3. Kerjakan [Proyek Praktik](./Practice-Project/README.md) secara bertahap seiring modul selesai, bukan menunggu semua teori habis.
4. Ketik ulang contoh kode agar terbiasa membaca sintaks dan pesan error. Ubah satu hal dalam satu waktu saat mencoba.

## Kesalahan Umum Pemula & Solusinya

| Masalah di Terminal / Browser | Penyebab Umum | Cara Mengatasi |
| --- | --- | --- |
| `Error: Cannot find module ...` | Menjalankan perintah `node` dari folder yang salah atau belum `npm install`. | Pastikan posisi folder di terminal (`pwd` / `ls`) sudah tepat dan jalankan `npm install` jika ada `package.json`. |
| `EADDRINUSE: address already in use` | Port (misal `3000`) masih dipakai oleh server lain yang lupa dimatikan. | Hentikan server sebelumnya dengan `Ctrl+C` atau ubah nomor port di kode/`.env`. |
| Error `CORS policy` di Console browser | Halaman HTML dibuka dari origin berbeda dengan server API tanpa izin header CORS. | Pastikan middleware `cors()` aktif di backend atau sajikan Frontend dari server yang sama. |
| Gambar atau CSS tidak muncul | Penulisan nama file/folder tidak persis sama (huruf besar/kecil berpengaruh di Linux). | Periksa ejaan path relatif dan kapitalisasi nama file. |

## Rubrik Evaluasi Umum

Setiap tugas modul dan proyek praktik dinilai berdasarkan 4 aspek:
1. **Ketepatan Fungsional (35%)**: Program/konfigurasi berjalan sesuai tugas dan menangani kondisi kosong maupun error dengan jelas.
2. **Pemahaman Konsep (25%)**: Peserta mampu menjelaskan alur dan alasan keputusan teknisnya dengan bahasa sendiri.
3. **Kualitas Kode, Aksesibilitas & Keamanan (25%)**: Struktur rapi, HTML semantik, tidak ada rahasia di Git, dan query memakai parameter.
4. **Dokumentasi & Pengujian (15%)**: Ada petunjuk menjalankan (`README`), bukti uji coba, dan catatan kendala.

## Referensi Utama

- [MDN Web Docs](https://developer.mozilla.org/)
- [Git Documentation](https://git-scm.com/doc)
- [Dokumentasi Flutter](https://docs.flutter.dev/)
- [Dokumentasi React Native](https://reactnative.dev/docs/getting-started)
- [Dokumentasi Ubuntu Server](https://ubuntu.com/server/docs)
- [Dokumentasi Docker](https://docs.docker.com/)
