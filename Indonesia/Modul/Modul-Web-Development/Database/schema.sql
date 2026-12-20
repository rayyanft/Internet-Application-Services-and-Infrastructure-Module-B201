-- Hapus tabel latihan lama agar skrip bisa dijalankan ulang tanpa error duplikat
DROP TABLE IF EXISTS services;

CREATE TABLE services (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  is_available INTEGER NOT NULL DEFAULT 1
);

INSERT INTO services (name, description, is_available) VALUES
  ('Ruang Praktikum', 'Ruang latihan komputer berdasarkan jadwal.', 1),
  ('Konsultasi', 'Sesi tanya jawab dengan asisten laboratorium.', 1);

SELECT id, name, description
FROM services
WHERE is_available = 1;
