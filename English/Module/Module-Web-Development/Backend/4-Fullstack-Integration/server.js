import express from "express";
import cors from "cors";
import Database from "better-sqlite3";

const app = express();
const port = 3000;

// Initialize local SQLite database (lab.db is created automatically if missing).
const db = new Database("lab.db");

db.exec(`
  CREATE TABLE IF NOT EXISTS services (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    is_available INTEGER NOT NULL DEFAULT 1
  );
`);

// Seed sample rows only when the table is empty.
const countRow = db.prepare("SELECT COUNT(*) AS total FROM services").get();
if (countRow.total === 0) {
  const insert = db.prepare(
    "INSERT INTO services (name, description, is_available) VALUES (?, ?, ?)"
  );
  insert.run("Web Lab Workstation", "Access lab computers for HTML, CSS, and JS practice.", 1);
  insert.run("Teaching Assistant Consultation", "Mentoring session for internship modules and capstone.", 1);
  insert.run("Mobile Test Device Loan", "Physical test devices for mobile app practice.", 0);
}

// Allow cross-origin requests for local practice.
// In production, restrict origin to your official frontend domain instead of "*".
app.use(cors());
app.use(express.json());

// GET /api/services with optional search filter (?q=...)
app.get("/api/services", (req, res) => {
  try {
    const query = typeof req.query.q === "string" ? req.query.q.trim() : "";

    if (query) {
      // Parameterized query (?) prevents SQL Injection.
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
    console.error("Database read failed:", err);
    return res.status(500).json({ error: "Internal server error." });
  }
});

// GET /api/services/:id with parameter validation and 404 handling.
app.get("/api/services/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Parameter id must be a positive integer." });
  }

  const row = db
    .prepare("SELECT id, name, description, is_available FROM services WHERE id = ?")
    .get(id);

  if (!row) {
    return res.status(404).json({ error: "Service not found." });
  }

  return res.json(row);
});

app.listen(port, "127.0.0.1", () => {
  console.log(`Full-Stack practice server running at http://127.0.0.1:${port}`);
});
