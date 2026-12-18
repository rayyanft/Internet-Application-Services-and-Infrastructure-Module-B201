# Prasyarat 2: Dasar Jaringan Internet untuk Pengembang Aplikasi

> **Estimasi waktu belajar:** ~1,5–2 jam

Karena kurikulum ini membahas **Layanan Aplikasi Internet dan Infrastrukturnya**, kamu perlu memahami apa yang sebenarnya terjadi di jaringan saat pengguna mengetik sebuah alamat web di browser atau menekan tombol di aplikasi mobile.

## Capaian Pembelajaran

- Menjelaskan hubungan antara **Client**, **Server**, **DNS**, **Alamat IP**, dan **Port**.
- Membedakan **HTTP** dan **HTTPS** serta peran enkripsi **SSL/TLS**.
- Membaca struktur **URL**, metode HTTP, dan kelompok kode status HTTP (`2xx`, `3xx`, `4xx`, `5xx`).
- Memahami penyebab error **CORS** saat latihan frontend–backend lokal dan peran **Firewall** dasar.

## Perjalanan Satu Request di Internet

```mermaid
sequenceDiagram
    participant B as Browser (Client)
    participant DNS as DNS Server
    participant S as Web Server (Nginx / Express)
    B->>DNS: 1. Alamat IP untuk "portal.lab.example" apa?
    DNS-->>B: 2. IP-nya 203.0.113.10
    B->>S: 3. GET /api/services (HTTPS Port 443)
    S-->>B: 4. 200 OK + Data JSON
```

## Konsep Inti

### 1. Alamat IP, Localhost, dan Port
- **Alamat IP** adalah alamat rumah sebuah komputer di jaringan (contoh IPv4: `203.0.113.10`).
- **`127.0.0.1` (`localhost`)** adalah alamat khusus yang selalu menunjuk ke komputermu sendiri. Ini aman untuk latihan karena tidak dapat diakses dari luar.
- **Port** adalah nomor pintu layanan di komputer tersebut. Satu komputer bisa menjalankan banyak layanan sekaligus pada port berbeda:
  - `80`: HTTP (web tanpa enkripsi)
  - `443`: HTTPS (web terenkripsi)
  - `22`: SSH (akses terminal server Linux)
  - `3000` / `5173` / `8080`: port umum untuk latihan development lokal

### 2. DNS (*Domain Name System*)
DNS seperti buku kontak internet: menerjemahkan nama domain yang mudah diingat manusia (misalnya `example.org`) menjadi alamat IP yang dipahami komputer.

### 3. Struktur URL & HTTP/HTTPS
Contoh URL: `https://portal.lab.example:443/api/services?tersedia=true`
- `https://` — protokol (HTTP dengan enkripsi **SSL/TLS** agar data tidak mudah disadap atau diubah di tengah jalan).
- `portal.lab.example` — nama host / domain.
- `:443` — port (biasanya disembunyikan jika memakai port standar).
- `/api/services` — *path* sumber daya yang diminta.
- `?tersedia=true` — *query string* untuk parameter filter tambahan.

Kelompok **Kode Status HTTP** yang wajib dikenali:
- **`2xx` (Sukses):** `200 OK`, `201 Created`.
- **`3xx` (Pengalihan):** `301 Moved Permanently`, `302 Found`.
- **`4xx` (Kesalahan Client):** `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`.
- **`5xx` (Kesalahan Server):** `500 Internal Server Error`, `502 Bad Gateway`.

### 4. Mengapa CORS Sering Muncul Saat Latihan?
**CORS (*Cross-Origin Resource Sharing*)** adalah aturan keamanan browser yang membatasi halaman web di satu *origin* (misalnya `http://127.0.0.1:5500`) agar tidak sembarangan membaca data dari *origin* lain (misalnya API di `http://127.0.0.1:3000`) kecuali server API secara eksplisit mengizinkannya lewat header `Access-Control-Allow-Origin`. Kamu akan mempraktikkan pengaturannya di modul [Backend 4: Integrasi Full-Stack](../../Modul-Web-Development/Backend/4-Integrasi-Fullstack/README.md).

### 5. Firewall Dasar
Firewall adalah penjaga gerbang jaringan yang memutuskan port mana yang boleh menerima koneksi dari luar. Pada server publik (VPS), umumnya hanya port yang benar-benar dibutuhkan (misalnya `22`, `80`, `443`) yang dibuka; port database (`3306`, `5432`) sebaiknya tetap tertutup dari internet publik.

## Langkah-Langkah Praktikum (Hands-on)

1. Buka browser dan buka **Developer Tools** → tab **Network**.
2. Kunjungi satu situs publik tepercaya (misalnya `https://developer.mozilla.org`), lalu amati kolom **Status**, **Method**, dan **Protocol**.
3. Di terminal, jalankan `ping -c 3 127.0.0.1` (Linux/macOS) atau `ping -n 3 127.0.0.1` (Windows) untuk melihat koneksi loopback lokal.
4. Di terminal, coba `nslookup example.org` untuk melihat bagaimana DNS menerjemahkan domain menjadi alamat IP.

## Tugas Modul

Gambar ulang alur perjalanan request dari browser ke server lokal (`http://127.0.0.1:3000/api/services`) beserta penjelasan singkat peran **IP**, **Port**, **HTTP Status**, **HTTPS**, dan **CORS** dalam bahasamu sendiri.

## Referensi

- [MDN: How the Web works](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works)
- [MDN: An overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview)
- [MDN: Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)
