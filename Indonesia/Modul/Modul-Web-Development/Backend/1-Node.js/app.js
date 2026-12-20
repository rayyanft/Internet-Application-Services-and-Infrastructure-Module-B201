// Indeks 0 dan 1 diisi lokasi Node dan nama berkas, jadi argumen pengguna mulai di indeks 2
const serviceName = process.argv[2];

if (!serviceName) {
  console.log("Cara pakai: node app.js <nama-layanan>");
} else {
  console.log(`Informasi untuk layanan ${serviceName} tersedia di portal laboratorium.`);
}
