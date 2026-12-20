import express from "express";

const app = express();
const port = 3000;

const services = [
  { id: 1, name: "Ruang Praktikum", available: true },
  { id: 2, name: "Konsultasi", available: false },
];

app.get("/api/services", (request, response) => {
  response.json(services);
});

// Bind ke 127.0.0.1 agar server latihan hanya bisa diakses dari komputer lokal
app.listen(port, "127.0.0.1", () => {
  console.log(`Server latihan berjalan di http://127.0.0.1:${port}`);
});
