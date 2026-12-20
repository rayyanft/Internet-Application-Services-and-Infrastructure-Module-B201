import { useState } from "react";

// Props (title, description) dikirim dari komponen induk
function ServiceCard({ title, description }) {
  return (
    <article>
      <h2>{title}</h2>
      <p>{description}</p>
    </article>
  );
}

export default function App() {
  // useState memicu render ulang komponen setiap kali setVisits dipanggil
  const [visits, setVisits] = useState(0);

  return (
    <main>
      <h1>Portal Laboratorium</h1>
      <ServiceCard
        title="Ruang Praktikum"
        description="Periksa jadwal sebelum menggunakan ruang."
      />
      <p>Jumlah latihan dibuka: {visits}</p>
      <button type="button" onClick={() => setVisits(visits + 1)}>
        Tambah hitungan
      </button>
    </main>
  );
}
