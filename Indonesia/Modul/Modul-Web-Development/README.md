# Modul Web Development

> **Estimasi waktu belajar:** ~20–28 jam (fleksibel / *self-paced*)
> **Prasyarat:** Disarankan sudah membaca [Modul Prasyarat](../Modul-Prasyarat/README.md) (Git dasar & Dasar Jaringan Internet).

Modul ini mengenalkan pembagian aplikasi web menjadi antarmuka browser (**Frontend**), logika server (**Backend**), komunikasi data (**API**), dan penyimpanan (**Database**). Materi disusun berurutan dengan nomor agar peserta yang belajar dari nol dapat mengikuti alur secara bertahap.

## Capaian Pembelajaran

Setelah menyelesaikan modul ini, peserta mampu:
- membangun halaman web semantik, responsif, dan interaktif dengan HTML, CSS, dan JavaScript;
- menggunakan Tailwind CSS dan React.js untuk menyusun antarmuka berbasis komponen;
- membuat layanan backend sederhana dengan Node.js & Express serta memahami komunikasi HTTP/REST API;
- merancang skema tabel SQL dasar dan menghubungkan Frontend, Backend, dan Database secara *end-to-end*.

## Arsitektur Aplikasi Web

```mermaid
flowchart LR
    U["Pengguna (Browser)"] -->|"1. Membuka halaman"| FE["Frontend (HTML, CSS, JS / React)"]
    FE -->|"2. HTTP Request (fetch / JSON)"| API["Backend & API (Node.js + Express)"]
    API -->|"3. Query SQL"| DB[("Database (SQLite / PostgreSQL / MySQL)")]
    DB -->|"4. Hasil data"| API
    API -->|"5. HTTP Response (JSON + Status)"| FE
```

## Panduan Folder

```text
Modul-Web-Development/
├── Frontend/
│   ├── 1-HTML/               # Struktur & semantik halaman
│   ├── 2-CSS/                # Styling & layout responsif
│   ├── 3-JavaScript/         # Dasar JavaScript di browser
│   ├── 4-DOM-Interactivity/  # Praktik form, filter, & manipulasi DOM
│   ├── 5-TailwindCSS/        # Utility-first CSS
│   └── 6-React.js/           # Antarmuka berbasis komponen
├── Backend/
│   ├── 1-Node.js/            # Runtime JavaScript di luar browser
│   ├── 2-Express-Server/     # Routing server HTTP dengan Express
│   ├── 3-API/                # HTTP, fetch, REST, FastAPI, GraphQL, SOAP
│   └── 4-Integrasi-Fullstack/# Menghubungkan Frontend + CORS + Express + SQLite
└── Database/
    ├── README.md             # Dasar SQL & SQLite (mulai dari sini)
    ├── schema.sql            # Contoh skema & query latihan
    ├── MySQL/
    ├── PostgreSQL/
    ├── Supabase/
    └── Firebase/
```

### Frontend
Bagian yang ditampilkan dan digunakan melalui browser. Lihat [README Frontend](./Frontend/README.md) untuk urutan lengkap dari [1-HTML](./Frontend/1-HTML/README.md) hingga [6-React.js](./Frontend/6-React.js/README.md).

### Backend
Bagian yang menjalankan aturan aplikasi dan menangani request di luar browser pengguna. Lihat [README Backend](./Backend/README.md) untuk urutan dari [1-Node.js](./Backend/1-Node.js/README.md) sampai [4-Integrasi-Fullstack](./Backend/4-Integrasi-Fullstack/README.md).

### Database
Bagian yang menyimpan dan mengambil data aplikasi secara persisten. Mulai dari [dasar SQL dan SQLite](./Database/README.md), lalu bandingkan [MySQL](./Database/MySQL/README.md), [PostgreSQL](./Database/PostgreSQL/README.md), [Supabase](./Database/Supabase/README.md), dan [Firebase](./Database/Firebase/README.md).

## Urutan Belajar yang Disarankan

1. Kuasai fondasi browser di **Frontend**: `1-HTML` → `2-CSS` → `3-JavaScript` → `4-DOM-Interactivity`.
2. Lanjutkan ke ekosistem modern (opsional sesuai kebutuhan proyek): `5-TailwindCSS` dan `6-React.js`.
3. Masuk ke sisi server di **Backend**: `1-Node.js` → `2-Express-Server` → `3-API`.
4. Pelajari penyimpanan data di **Database** (`README.md` + `schema.sql`), lalu pahami perbandingan database lain.
5. Satukan semuanya melalui [Backend/4-Integrasi-Fullstack](./Backend/4-Integrasi-Fullstack/README.md) sebelum mengerjakan [Practice Project](../../Practice-Project/README.md).

## Tech Stack & Roadmap: Website Statis vs Dinamis

Untuk memberikan gambaran praktis tentang bagaimana modul-modul di atas digabungkan, berikut perbedaan jalur pengembangan (*roadmap*) dan teknologi (*tech stack*) untuk dua jenis website utama:

### 1. Website Statis (Static Website)
Menampilkan konten yang sama kepada setiap pengunjung. Cocok untuk *Personal Portfolio*, *Landing Page*, atau Profil Laboratorium sederhana.
- **Tech Stack (Hanya Frontend):** HTML, CSS, JavaScript (+ opsional Tailwind CSS).
- **Hosting:** GitHub Pages atau Vercel.
- **Alur:** Susun struktur dengan **HTML** → tata tampilan responsif dengan **CSS / Tailwind CSS** → tambahkan interaksi ringan dengan **JavaScript** → *deploy* ke **GitHub Pages / Vercel**.

### 2. Website Dinamis (Dynamic Website)
Memuat data yang berubah-ubah bergantung pada interaksi pengguna atau isi basis data. Cocok untuk Portal Informasi Laboratorium, *E-Commerce*, atau Dashboard Inventaris.
- **Tech Stack (Full-Stack):**
  - **Frontend:** HTML/CSS/JS atau React.js + Tailwind CSS.
  - **Backend:** Node.js + Express.js (penyedia REST API).
  - **Database:** SQLite (lokal), PostgreSQL / MySQL, atau BaaS seperti Supabase / Firebase.
  - **Hosting:** Vercel (Frontend) + VPS/Render/Railway/Docker (Backend & Database).
- **Alur:** Rancang tampilan **Frontend** → rancang skema **Database** → bangun **Backend API** → hubungkan Frontend ke API dengan `fetch` → *deploy* dan uji publik.

---

> **Catatan Keamanan:** Gunakan data fiktif saat latihan dan jangan pernah memasukkan kredensial, API key, atau private key ke Git.
