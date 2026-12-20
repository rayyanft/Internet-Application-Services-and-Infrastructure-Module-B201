const filterForm = document.getElementById("filter-form");
const searchInput = document.getElementById("search-input");
const categorySelect = document.getElementById("category-select");
const availableOnly = document.getElementById("available-only");
const servicesStatus = document.getElementById("services-status");
const serviceList = document.getElementById("service-list");

const bookingService = document.getElementById("booking-service");
const bookingForm = document.getElementById("booking-form");
const requesterName = document.getElementById("requester-name");
const bookingDate = document.getElementById("booking-date");
const bookingNotes = document.getElementById("booking-notes");
const formFeedback = document.getElementById("form-feedback");

const bookingsStatus = document.getElementById("bookings-status");
const bookingList = document.getElementById("booking-list");

bookingDate.min = new Date().toISOString().split("T")[0];

function setFeedback(el, message, type = "") {
  el.textContent = message;
  el.className = "status-text";
  if (type === "error") el.classList.add("status-error");
  if (type === "ok") el.classList.add("status-ok");
}

function renderServices(items) {
  serviceList.replaceChildren();
  if (items.length === 0) {
    setFeedback(servicesStatus, "Tidak ada layanan yang cocok dengan filter pencarian.");
    return;
  }

  setFeedback(servicesStatus, `Menampilkan ${items.length} layanan.`);
  for (const item of items) {
    const card = document.createElement("article");
    card.className = "card";

    const cat = document.createElement("span");
    cat.className = "category-tag";
    cat.textContent = item.category;

    const title = document.createElement("h3");
    title.textContent = item.name;

    const desc = document.createElement("p");
    desc.textContent = item.description;

    const sched = document.createElement("p");
    sched.textContent = `Jadwal: ${item.schedule}`;

    const badge = document.createElement("span");
    badge.className = item.is_available ? "badge badge-ok" : "badge badge-off";
    badge.textContent = item.is_available ? "Tersedia" : "Tidak tersedia";

    card.append(cat, title, desc, sched, badge);
    serviceList.append(card);
  }
}

function populateBookingOptions(items) {
  bookingService.replaceChildren();
  const availableItems = items.filter((s) => s.is_available);
  if (availableItems.length === 0) {
    const opt = document.createElement("option");
    opt.value = "";
    opt.textContent = "Tidak ada layanan tersedia";
    bookingService.append(opt);
    return;
  }

  for (const item of availableItems) {
    const opt = document.createElement("option");
    opt.value = String(item.id);
    opt.textContent = `${item.name} (${item.category})`;
    bookingService.append(opt);
  }
}

async function loadServices({ updateSelect = false } = {}) {
  setFeedback(servicesStatus, "Memuat daftar layanan...");
  const params = new URLSearchParams();
  if (searchInput.value.trim()) params.set("q", searchInput.value.trim());
  if (categorySelect.value !== "Semua") params.set("category", categorySelect.value);
  if (availableOnly.checked) params.set("available", "1");

  try {
    const res = await fetch(`/api/services?${params.toString()}`);
    if (!res.ok) throw new Error(`Status HTTP ${res.status}`);
    const data = await res.json();
    renderServices(data);
    if (updateSelect) populateBookingOptions(data);
  } catch (err) {
    serviceList.replaceChildren();
    setFeedback(servicesStatus, `Gagal memuat layanan dari server (${err.message}).`, "error");
  }
}

function statusBadgeInfo(status) {
  if (status === "approved") return { cls: "badge badge-ok", label: "Disetujui" };
  if (status === "cancelled") return { cls: "badge badge-off", label: "Dibatalkan" };
  return { cls: "badge badge-warn", label: "Menunggu" };
}

function renderBookings(items) {
  bookingList.replaceChildren();
  if (items.length === 0) {
    setFeedback(bookingsStatus, "Belum ada pengajuan reservasi.");
    return;
  }

  setFeedback(bookingsStatus, `Terdapat ${items.length} reservasi tercatat.`);
  for (const row of items) {
    const li = document.createElement("li");
    li.className = "booking-item";

    const title = document.createElement("strong");
    title.textContent = `${row.service_name} — ${row.requester_name}`;

    const meta = document.createElement("p");
    meta.className = "status-text";
    meta.textContent = `Tanggal: ${row.booking_date}${row.notes ? ` | Catatan: ${row.notes}` : ""}`;

    const badge = document.createElement("span");
    const info = statusBadgeInfo(row.status);
    badge.className = info.cls;
    badge.textContent = info.label;

    const actions = document.createElement("div");
    actions.className = "booking-actions";

    if (row.status === "pending") {
      const approveBtn = document.createElement("button");
      approveBtn.type = "button";
      approveBtn.className = "btn-secondary";
      approveBtn.textContent = "Setujui";
      approveBtn.addEventListener("click", () => updateBookingStatus(row.id, "approved"));

      const cancelBtn = document.createElement("button");
      cancelBtn.type = "button";
      cancelBtn.className = "btn-secondary";
      cancelBtn.textContent = "Batalkan";
      cancelBtn.addEventListener("click", () => updateBookingStatus(row.id, "cancelled"));

      actions.append(approveBtn, cancelBtn);
    }

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn-danger";
    delBtn.textContent = "Hapus";
    delBtn.addEventListener("click", () => deleteBooking(row.id));

    actions.append(delBtn);
    li.append(title, meta, badge, actions);
    bookingList.append(li);
  }
}

async function loadBookings() {
  setFeedback(bookingsStatus, "Memuat riwayat reservasi...");
  try {
    const res = await fetch("/api/bookings");
    if (!res.ok) throw new Error(`Status HTTP ${res.status}`);
    const data = await res.json();
    renderBookings(data);
  } catch (err) {
    bookingList.replaceChildren();
    setFeedback(bookingsStatus, `Gagal memuat riwayat reservasi (${err.message}).`, "error");
  }
}

async function updateBookingStatus(id, status) {
  try {
    const res = await fetch(`/api/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    const body = await res.json();
    if (!res.ok) throw new Error(body.error || `Status HTTP ${res.status}`);
    await loadBookings();
  } catch (err) {
    setFeedback(bookingsStatus, `Gagal memperbarui status: ${err.message}`, "error");
  }
}

async function deleteBooking(id) {
  try {
    const res = await fetch(`/api/bookings/${id}`, { method: "DELETE" });
    const body = await res.json();
    if (!res.ok) throw new Error(body.error || `Status HTTP ${res.status}`);
    await loadBookings();
  } catch (err) {
    setFeedback(bookingsStatus, `Gagal menghapus reservasi: ${err.message}`, "error");
  }
}

filterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  loadServices();
});

bookingForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  setFeedback(formFeedback, "Mengirim pengajuan...");

  const payload = {
    service_id: Number(bookingService.value),
    requester_name: requesterName.value.trim(),
    booking_date: bookingDate.value,
    notes: bookingNotes.value.trim(),
  };

  try {
    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || `Status HTTP ${res.status}`);

    bookingForm.reset();
    setFeedback(formFeedback, "Reservasi berhasil dicatat.", "ok");
    await loadBookings();
  } catch (err) {
    setFeedback(formFeedback, err.message, "error");
  }
});

loadServices({ updateSelect: true });
loadBookings();
