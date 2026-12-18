# Prasyarat 1: Dasar Git dan GitHub

> **Estimasi waktu belajar:** ~1,5–2 jam

Git adalah sistem kontrol versi (*Version Control System*) yang mencatat riwayat perubahan kode. GitHub (atau GitLab) adalah layanan daring untuk menyimpan repositori Git dan berkolaborasi dengan tim. Analogi sederhananya: Git seperti fitur *save checkpoint* pada gim—kamu bisa kembali ke kondisi sebelumnya jika ada perubahan yang merusak program.

## Capaian Pembelajaran

- Mengonfigurasi identitas Git dan membuat repositori lokal.
- Menjalankan siklus kerja harian: `status` → `add` → `commit` → `log`.
- Membuat `.gitignore` agar `node_modules/`, file `.env`, dan kunci rahasia tidak ikut ter-commit.
- Memahami konsep *branch* sederhana dan alur mendorong kode ke GitHub (`push`/`pull`).

## Alur Kerja Dasar Git

```mermaid
flowchart LR
    WD["Working Directory (File yang diedit)"] -->|"git add"| SA["Staging Area (Siap disimpan)"]
    SA -->|"git commit"| LR["Local Repository (Riwayat lokal)"]
    LR -->|"git push"| RR["Remote Repository (GitHub)"]
    RR -->|"git pull"| WD
```

## Perintah Penting untuk Pemula

| Perintah | Kegunaan |
| --- | --- |
| `git config --global user.name "Nama"` | Mengatur nama penulis commit. |
| `git config --global user.email "email@example.com"` | Mengatur email penulis commit. |
| `git init` | Mengubah folder saat ini menjadi repositori Git baru. |
| `git status` | Melihat file yang berubah, belum di-stage, atau siap di-commit. |
| `git add nama-file` / `git add .` | Memasukkan perubahan ke *staging area*. |
| `git commit -m "pesan jelas"` | Menyimpan *snapshot* perubahan dengan pesan deskriptif. |
| `git log --oneline` | Melihat daftar riwayat commit secara ringkas. |
| `git checkout -b fitur-baru` | Membuat dan pindah ke *branch* baru agar eksperimen aman. |

## Contoh `.gitignore` Wajib

Buat file bernama `.gitignore` di folder akar proyek sebelum melakukan commit pertama:

```gitignore
# Dependensi (tidak perlu masuk Git, cukup install ulang lewat package.json)
node_modules/

# File konfigurasi rahasia & environment variables
.env
.env.local

# Database lokal & file sementara
*.db
*.sqlite
.DS_Store
```

> **Aturan Keamanan:** Jangan pernah meng-commit kata sandi, API key, token, atau *private key* SSH. Jika telanjur ter-push ke publik, segera ganti (*revoke/rotate*) kredensial tersebut—menghapus file di commit baru saja tidak menghapusnya dari riwayat Git.

## Langkah-Langkah Praktikum (Hands-on)

1. Pasang Git dari [git-scm.com](https://git-scm.com/) lalu verifikasi dengan `git --version`.
2. Buat folder latihan baru `latihan-git`, masuk ke dalamnya, lalu jalankan `git init`.
3. Buat file `.gitignore` menggunakan contoh di atas dan satu file `README.md` berisi nama proyek latihanmu.
4. Jalankan `git status`, lalu `git add .`, lalu `git commit -m "docs: tambah README dan gitignore"`.
5. Buat branch baru `git checkout -b latihan-branch`, ubah isi `README.md`, lalu commit lagi.
6. Jalankan `git log --oneline` untuk melihat riwayat commit yang tercatat.

## Tugas Modul

Buat repositori lokal dengan minimal 3 commit yang pesannya jelas, satu file `.gitignore` yang mengabaikan `.env` dan `node_modules/`, serta satu file `.env.example` berisi contoh kunci tanpa nilai asli (misal `PORT=3000`). Tunjukkan hasil `git status` dan `git log --oneline`.

## Referensi

- [Git Documentation](https://git-scm.com/doc)
- [Pro Git Book (Gratis)](https://git-scm.com/book/en/v2)
- [GitHub Docs: Ignoring files](https://docs.github.com/en/get-started/getting-started-with-git/ignoring-files)
