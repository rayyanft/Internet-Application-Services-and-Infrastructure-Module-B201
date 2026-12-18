import express from "express";
import cors from "cors";
import Database from "better-sqlite3";

const app = express();
const port = 3000;

// Inisialisasi database SQLite lokal (file lab.db dibuat otomatis jika belum ada).
const db = new Database("lab.db");

db.exec(`
  CREATE TABLE IF NOT EXISTS services (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    is_available INTEGER NOT NULL DEFAULT 1
  );
`);

// Isi data contoh hanya jika tabel masih kosong.
const countRow = db.prepare("SELECT COUNT(*) AS total FROM services").get();
if (countRow.total === 0) {
  const insert = db.prepare(
    "INSERT INTO services (name, description, is_available) VALUES (?, ?, ?)"
  );
  insert.run("Ruang Praktikum Web", "Akses komputer lab untuk praktikum HTML, CSS, dan JS.", 1);
  insert.run("Konsultasi Asisten Lab", "Sesi bimbingan tugas magang dan proyek akhir.", 1);
  insert.run("Peminjaman Perangkat Uji", "Perangkat uji mobile untuk latihan emulator/device.", 0);
}

// Izinkan request lintas-origin untuk latihan lokal.
// Di produksi, batasi origin hanya ke domain frontend resmi (bukan "*").
app.use(cors());
app.use(express.json());

// Endpoint GET /api/services dengan filter pencarian opsional (?q=...)
app.get("/api/services", (req, res) => {
  try {
    const query = typeof req.query.q === "string" ? req.query.q.trim() : "";

    if (query) {
      // Parameterized query (?) mencegah SQL Injection.
      const stmt = db.prepare(
        "SELECT id, name, description, is_available FROM services WHERE LOWER(name) LIKE ? OR LOWER(description) LIKE ?"
      );
      const pattern = `%${query.toLowerCase()}%`;
      return res.json(stmt.all(pattern, pattern));
    }

    const rows = db
      .prepare("SELECT id, name, description, is_available FROM services ORDER BY id ASC")
      .all();
    return res.json(rows);
  } catch (err) {
    console.error("Gagal membaca database:", err);
    return res.status(500).json({ error: "Terjadi kesalahan pada server." });
  }
});

// Endpoint GET /api/services/:id dengan validasi parameter dan status 404.
app.get("/api/services/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Parameter id harus berupa bilangan bulat positif." });
  }

  const row = db
    .prepare("SELECT id, name, description, is_available FROM services WHERE id = ?")
    .get(id);

  if (!row) {
    return res.status(404).json({ error: "Layanan tidak ditemukan." });
  }

  return res.json(row);
});

app.listen(port, "127.0.0.1", () => {
  console.log(`Server Full-Stack latihan berjalan di http://127.0.0.1:${port}`);
});
