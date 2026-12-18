# Internet Application Services and Infrastructure
### Kurikulum Pembelajaran Mandiri — Layanan dan Infrastruktur Aplikasi Internet

Repositori ini adalah kurikulum pembelajaran laboratorium untuk mahasiswa yang memulai dari nol dan dirancang **fleksibel (*self-paced*)** agar dapat dipelajari kapan saja. Materi menuntun peserta mulai dari fondasi Git & jaringan internet, perancangan pengalaman pengguna, pengembangan aplikasi web dan mobile, hingga menjalankan layanan pada infrastruktur server modern.

## Gambaran Arsitektur Layanan Aplikasi Internet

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

Analogi sederhana: **HTML** adalah kerangka bangunan, **CSS** adalah tata ruang dan warna, **JavaScript** adalah mekanisme yang bergerak, **Backend/API** adalah petugas operasional yang melayani permintaan, **Database** adalah lemari arsip, **Nginx** adalah meja resepsionis yang mengarahkan tamu, dan **Server/Docker** adalah gedung tempat semua layanan berjalan.

## Peta Kurikulum & Estimasi Waktu (*Self-Paced*)

Kurikulum ini dapat diselesaikan sesuai tempo masing-masing (**~45–60 jam total**, setara ~4 minggu intensif atau ~8 minggu santai @ 6–8 jam/minggu):

| Urutan | Modul | Fokus Utama | Estimasi |
| --- | --- | --- | --- |
| 0 | [Modul Prasyarat](./Modul/Modul-Prasyarat/README.md) | Git/GitHub dasar, `.gitignore`, DNS, IP/Port, HTTP/HTTPS, CORS, Firewall. | 3–4 jam |
| 1 | [Modul UI/UX](./Modul/Modul-UI-UX/README.md) | Perumusan masalah, *user flow*, *wireframe*, dan prototipe interaktif Figma. | 4–6 jam |
| 2 | [Modul Web Development](./Modul/Modul-Web-Development/README.md) | Frontend (`1-HTML` s.d. `6-React.js`), Backend (`1-Node.js` s.d. `4-Integrasi-Fullstack`), dan Database. | 20–28 jam |
| 3 | [Modul Mobile Development](./Modul/Modul-Mobile-Development/README.md) | Flutter & React Native dasar, State Management, dan Integrasi API Mobile. | 8–10 jam |
| 4 | [Modul Infrastruktur Server](./Modul/Modul-Infrastruktur-Server/README.md) | Linux Ubuntu, Nginx (statis & *reverse proxy*), Docker/Compose, dan Deployment. | 6–8 jam |
| 5 | [Practice Project](./Practice-Project/README.md) | Proyek terpadu membangun & men-*deploy* **Portal Informasi Laboratorium**. | 8–12 jam |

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

- Komputer dengan ruang penyimpanan cukup, editor kode (misal VS Code), browser modern, dan terminal.
- **Git** untuk mengelola versi proyek. Jangan pernah memasukkan kata sandi, token, atau *private key* ke Git.
- Pasang runtime sesuai kebutuhan modul: **Node.js LTS**, **Flutter SDK** atau **Expo/React Native**, **SQLite**, dan **Docker**.
- Gunakan data fiktif saat berlatih. Untuk mesin virtual atau layanan cloud, pastikan mendapat persetujuan pembimbing dan periksa potensi biaya terlebih dahulu.

## Cara Menggunakan Kurikulum Ini

1. Mulai dari [Modul Prasyarat](./Modul/Modul-Prasyarat/README.md) agar nyaman dengan Git dan istilah jaringan.
2. Lanjutkan secara berurutan ke **UI/UX** → **Web Development** → **Mobile Development** (pilih Flutter atau React Native sebagai jalur utama) → **Infrastruktur Server**.
3. Kerjakan [Practice Project](./Practice-Project/README.md) secara bertahap seiring modul yang selesai dipelajari.
4. Ketik ulang contoh kode, amati error di Console/terminal, uji satu perubahan pada satu waktu, dan dokumentasikan hasilnya.

## Rubrik Evaluasi Umum

Setiap tugas modul dan proyek akhir dinilai berdasarkan 4 aspek utama:
1. **Ketepatan Fungsional (35%)**: Program/konfigurasi berjalan sesuai spesifikasi dan menangani kondisi *empty* maupun *error* dengan jujur.
2. **Pemahaman Konsep & Penjelasan (25%)**: Peserta mampu menjelaskan alasan desain/kode dengan bahasanya sendiri.
3. **Kualitas Kode, Aksesibilitas & Keamanan (25%)**: Struktur rapi, semantik/aksesibel, tidak ada kredensial di Git, dan input ditangani secara aman.
4. **Dokumentasi & Pengujian (15%)**: Ada langkah menjalankan (*README*), bukti uji coba, dan catatan kendala/refleksi.

## Referensi Utama

- [MDN Web Docs](https://developer.mozilla.org/)
- [Git Documentation](https://git-scm.com/doc)
- [Dokumentasi Flutter](https://docs.flutter.dev/)
- [Dokumentasi React Native](https://reactnative.dev/docs/getting-started)
- [Dokumentasi Ubuntu Server](https://ubuntu.com/server/docs)
- [Dokumentasi Docker](https://docs.docker.com/)
