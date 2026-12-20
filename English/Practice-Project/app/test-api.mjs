import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createApp } from "./server.js";

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "lab-portal-test-"));
const testDbPath = path.join(tmpDir, "test.db");

const { server, db } = createApp({ dbPath: testDbPath });

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const { port } = server.address();
const baseUrl = `http://127.0.0.1:${port}`;

try {
  // 1. Health check & static HTML
  const healthRes = await fetch(`${baseUrl}/api/health`);
  assert.equal(healthRes.status, 200);
  assert.deepEqual(await healthRes.json(), { status: "ok" });

  const htmlRes = await fetch(`${baseUrl}/`);
  assert.equal(htmlRes.status, 200);
  const htmlText = await htmlRes.text();
  assert.ok(htmlText.includes("Laboratory Services"));

  // 2. List & filter services
  const servicesRes = await fetch(`${baseUrl}/api/services`);
  assert.equal(servicesRes.status, 200);
  const services = await servicesRes.json();
  assert.equal(services.length, 6);

  const filteredRes = await fetch(`${baseUrl}/api/services?q=networking&available=1`);
  const filtered = await filteredRes.json();
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].name, "Networking Lab Workstation");

  // 3. Invalid booking (400) & unavailable service (400)
  const badBooking = await fetch(`${baseUrl}/api/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ service_id: 1, requester_name: "A", booking_date: "invalid" }),
  });
  assert.equal(badBooking.status, 400);

  const unavailService = services.find((s) => s.is_available === 0);
  const unavailBooking = await fetch(`${baseUrl}/api/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ service_id: unavailService.id, requester_name: "Alex", booking_date: "2026-12-20" }),
  });
  assert.equal(unavailBooking.status, 400);

  // 4. Create booking (201) -> Read (200) -> Approve PATCH (200) -> Delete (200)
  const createRes = await fetch(`${baseUrl}/api/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: 1,
      requester_name: "Alex Pratama",
      booking_date: "2026-12-22",
      notes: "CRUD practice",
    }),
  });
  assert.equal(createRes.status, 201);
  const created = await createRes.json();
  assert.equal(created.status, "pending");

  const listRes = await fetch(`${baseUrl}/api/bookings`);
  const bookings = await listRes.json();
  assert.equal(bookings.length, 1);

  const patchRes = await fetch(`${baseUrl}/api/bookings/${created.id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: "approved" }),
  });
  assert.equal(patchRes.status, 200);
  const updated = await patchRes.json();
  assert.equal(updated.status, "approved");

  const delRes = await fetch(`${baseUrl}/api/bookings/${created.id}`, { method: "DELETE" });
  assert.equal(delRes.status, 200);

  const notFoundRes = await fetch(`${baseUrl}/api/bookings/${created.id}`, { method: "DELETE" });
  assert.equal(notFoundRes.status, 404);

  console.log("All 9 CRUD & validation API simulation scenarios passed (PASS).");
} finally {
  db.close();
  server.close();
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
