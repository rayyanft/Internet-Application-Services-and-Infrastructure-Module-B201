import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, "public");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

const VALID_BOOKING_STATUSES = new Set(["approved", "cancelled"]);

function initDatabase(dbPath) {
  const db = new DatabaseSync(dbPath);
  db.exec(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      description TEXT NOT NULL,
      schedule TEXT NOT NULL,
      is_available INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      service_id INTEGER NOT NULL,
      requester_name TEXT NOT NULL,
      booking_date TEXT NOT NULL,
      notes TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'pending',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE
    );
  `);

  const count = db.prepare("SELECT COUNT(*) AS total FROM services").get().total;
  if (count === 0) {
    const insert = db.prepare(
      "INSERT INTO services (name, category, description, schedule, is_available) VALUES (?, ?, ?, ?, ?)"
    );
    const seed = [
      ["Ruang Praktikum Web", "Praktikum", "Komputer lab untuk latihan HTML, CSS, JavaScript, dan React.", "Senin–Jumat, 08.00–16.00", 1],
      ["Ruang Praktikum Jaringan", "Praktikum", "Meja praktik konfigurasi Linux, Nginx, dan container Docker.", "Selasa & Kamis, 09.00–15.00", 1],
      ["Konsultasi Asisten Lab", "Konsultasi", "Sesi bimbingan tugas modul, debugging API, dan review kode.", "Senin, Rabu, Jumat, 13.00–16.30", 1],
      ["Review Proyek Portofolio", "Konsultasi", "Evaluasi struktur GitHub, dokumentasi README, dan deployment.", "Kamis, 13.00–16.00", 1],
      ["Peminjaman Perangkat Uji Android", "Peminjaman", "Perangkat uji fisik untuk menjalankan aplikasi Flutter dan Expo.", "Senin–Jumat, 09.00–15.00", 0],
      ["Akses Sandbox VM Ubuntu", "Peminjaman", "Mesin virtual lokal untuk latihan setup server dan reverse proxy.", "Senin–Jumat, 08.00–17.00", 1],
    ];
    for (const row of seed) insert.run(...row);
  }
  return db;
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 64 * 1024) reject(new Error("BODY_TOO_LARGE"));
    });
    req.on("end", () => {
      if (!raw.trim()) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("INVALID_JSON"));
      }
    });
    req.on("error", reject);
  });
}

function parsePositiveId(rawId) {
  const id = Number(rawId);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function serveStatic(reqPath, res) {
  const target = reqPath === "/" ? "/index.html" : reqPath;
  const safePath = path.normalize(target).replace(/^(\.\.[/\\])+/, "");
  const fullPath = path.join(PUBLIC_DIR, safePath);

  if (!fullPath.startsWith(PUBLIC_DIR) || !fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Halaman tidak ditemukan.");
  }

  const ext = path.extname(fullPath);
  res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
  fs.createReadStream(fullPath).pipe(res);
}

export function createApp({ dbPath = process.env.DB_PATH || path.join(__dirname, "lab-portal.db") } = {}) {
  const db = initDatabase(dbPath);

  const server = http.createServer(async (req, res) => {
    const reqUrl = new URL(req.url, `http://${req.headers.host || "127.0.0.1"}`);
    const pathname = reqUrl.pathname;

    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
      res.writeHead(204);
      return res.end();
    }

    try {
      if (req.method === "GET" && pathname === "/api/health") {
        return sendJson(res, 200, { status: "ok" });
      }

      if (req.method === "GET" && pathname === "/api/services") {
        const q = (reqUrl.searchParams.get("q") || "").trim().toLowerCase();
        const category = (reqUrl.searchParams.get("category") || "").trim();
        const onlyAvailable = reqUrl.searchParams.get("available") === "1";

        const clauses = [];
        const params = [];

        if (q) {
          clauses.push("(LOWER(name) LIKE ? OR LOWER(description) LIKE ?)");
          params.push(`%${q}%`, `%${q}%`);
        }
        if (category && category !== "Semua") {
          clauses.push("category = ?");
          params.push(category);
        }
        if (onlyAvailable) {
          clauses.push("is_available = 1");
        }

        const whereSql = clauses.length ? `WHERE ${clauses.join(" AND ")}` : "";
        const rows = db
          .prepare(`SELECT id, name, category, description, schedule, is_available FROM services ${whereSql} ORDER BY id ASC`)
          .all(...params);
        return sendJson(res, 200, rows);
      }

      const serviceMatch = pathname.match(/^\/api\/services\/([^/]+)$/);
      if (req.method === "GET" && serviceMatch) {
        const id = parsePositiveId(serviceMatch[1]);
        if (!id) return sendJson(res, 400, { error: "Parameter id layanan harus berupa bilangan bulat positif." });
        const row = db.prepare("SELECT id, name, category, description, schedule, is_available FROM services WHERE id = ?").get(id);
        if (!row) return sendJson(res, 404, { error: "Layanan tidak ditemukan." });
        return sendJson(res, 200, row);
      }

      if (req.method === "GET" && pathname === "/api/bookings") {
        const rows = db
          .prepare(`
            SELECT b.id, b.service_id, s.name AS service_name, b.requester_name, b.booking_date, b.notes, b.status, b.created_at
            FROM bookings b
            JOIN services s ON s.id = b.service_id
            ORDER BY b.id DESC
          `)
          .all();
        return sendJson(res, 200, rows);
      }

      if (req.method === "POST" && pathname === "/api/bookings") {
        const body = await readJsonBody(req);
        const serviceId = parsePositiveId(body.service_id);
        const requesterName = typeof body.requester_name === "string" ? body.requester_name.trim() : "";
        const bookingDate = typeof body.booking_date === "string" ? body.booking_date.trim() : "";
        const notes = typeof body.notes === "string" ? body.notes.trim() : "";

        if (!serviceId) return sendJson(res, 400, { error: "Layanan yang dipilih tidak valid." });
        if (requesterName.length < 2 || requesterName.length > 80) {
          return sendJson(res, 400, { error: "Nama pemohon wajib diisi (2–80 karakter)." });
        }
        if (!/^\d{4}-\d{2}-\d{2}$/.test(bookingDate)) {
          return sendJson(res, 400, { error: "Tanggal reservasi harus berformat YYYY-MM-DD." });
        }
        if (notes.length > 250) {
          return sendJson(res, 400, { error: "Catatan maksimal 250 karakter." });
        }

        const service = db.prepare("SELECT id, name, is_available FROM services WHERE id = ?").get(serviceId);
        if (!service) return sendJson(res, 404, { error: "Layanan tidak ditemukan." });
        if (!service.is_available) {
          return sendJson(res, 400, { error: "Layanan sedang tidak tersedia untuk reservasi." });
        }

        const result = db
          .prepare("INSERT INTO bookings (service_id, requester_name, booking_date, notes, status) VALUES (?, ?, ?, ?, 'pending')")
          .run(serviceId, requesterName, bookingDate, notes);

        const created = db
          .prepare(`
            SELECT b.id, b.service_id, s.name AS service_name, b.requester_name, b.booking_date, b.notes, b.status, b.created_at
            FROM bookings b
            JOIN services s ON s.id = b.service_id
            WHERE b.id = ?
          `)
          .get(result.lastInsertRowid);

        return sendJson(res, 201, created);
      }

      const bookingMatch = pathname.match(/^\/api\/bookings\/([^/]+)$/);
      if (bookingMatch && req.method === "PATCH") {
        const id = parsePositiveId(bookingMatch[1]);
        if (!id) return sendJson(res, 400, { error: "Parameter id reservasi tidak valid." });

        const body = await readJsonBody(req);
        const status = typeof body.status === "string" ? body.status.trim() : "";
        if (!VALID_BOOKING_STATUSES.has(status)) {
          return sendJson(res, 400, { error: "Status harus bernilai 'approved' atau 'cancelled'." });
        }

        const existing = db.prepare("SELECT id FROM bookings WHERE id = ?").get(id);
        if (!existing) return sendJson(res, 404, { error: "Data reservasi tidak ditemukan." });

        db.prepare("UPDATE bookings SET status = ? WHERE id = ?").run(status, id);
        const updated = db
          .prepare(`
            SELECT b.id, b.service_id, s.name AS service_name, b.requester_name, b.booking_date, b.notes, b.status, b.created_at
            FROM bookings b
            JOIN services s ON s.id = b.service_id
            WHERE b.id = ?
          `)
          .get(id);
        return sendJson(res, 200, updated);
      }

      if (bookingMatch && req.method === "DELETE") {
        const id = parsePositiveId(bookingMatch[1]);
        if (!id) return sendJson(res, 400, { error: "Parameter id reservasi tidak valid." });

        const result = db.prepare("DELETE FROM bookings WHERE id = ?").run(id);
        if (result.changes === 0) return sendJson(res, 404, { error: "Data reservasi tidak ditemukan." });
        return sendJson(res, 200, { deleted: true, id });
      }

      if (pathname.startsWith("/api/")) {
        return sendJson(res, 404, { error: "Endpoint API tidak ditemukan." });
      }

      return serveStatic(pathname, res);
    } catch (err) {
      if (err.message === "INVALID_JSON") {
        return sendJson(res, 400, { error: "Body request harus berupa JSON yang valid." });
      }
      if (err.message === "BODY_TOO_LARGE") {
        return sendJson(res, 400, { error: "Ukuran payload terlalu besar." });
      }
      console.error("Server error:", err);
      return sendJson(res, 500, { error: "Terjadi kesalahan internal pada server." });
    }
  });

  return { server, db };
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirectRun) {
  const port = Number(process.env.PORT || 3000);
  const host = process.env.HOST || "127.0.0.1";
  const { server } = createApp();
  server.listen(port, host, () => {
    console.log(`Portal Layanan Lab berjalan di http://${host}:${port}`);
  });
}
