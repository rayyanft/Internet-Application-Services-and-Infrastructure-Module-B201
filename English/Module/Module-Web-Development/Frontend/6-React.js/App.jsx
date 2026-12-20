import { useState } from "react";

// Props (title, description) are passed down from the parent component
function ServiceCard({ title, description }) {
  return (
    <article>
      <h2>{title}</h2>
      <p>{description}</p>
    </article>
  );
}

export default function App() {
  // useState triggers a component re-render whenever setVisits is called
  const [visits, setVisits] = useState(0);

  return (
    <main>
      <h1>Laboratory Portal</h1>
      <ServiceCard
        title="Practical Lab Rooms"
        description="Always verify scheduled room availability before arriving."
      />
      <p>Lab sessions viewed: {visits}</p>
      <button type="button" onClick={() => setVisits(visits + 1)}>
        Increment Views
      </button>
    </main>
  );
}
