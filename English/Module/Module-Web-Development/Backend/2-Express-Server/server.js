import express from "express";

const app = express();
const port = 3000;

const services = [
  { id: 1, name: "Practical Lab Rooms", available: true },
  { id: 2, name: "Consultation Hours", available: false },
];

app.get("/api/services", (request, response) => {
  response.json(services);
});

// Bind to 127.0.0.1 so the practice server is only reachable from this machine
app.listen(port, "127.0.0.1", () => {
  console.log(`Development server running at http://127.0.0.1:${port}`);
});
