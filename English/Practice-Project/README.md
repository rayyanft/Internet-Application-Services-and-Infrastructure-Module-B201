# Practice Project: Laboratory Services & Reservation Portal

Estimated time: ~8–12 hours (work in parallel as you finish modules)
Runnable reference app: Included in [app/](./app/) (requires `Node.js 22.5+` with zero external build dependencies).

This capstone brings the curriculum together into a portfolio-ready full-stack web application: a **Laboratory Services & Reservation Portal**. Beyond listing services and schedules, it supports live search and category filtering, submitting reservations (`POST`), approving or cancelling requests (`PATCH`), deleting records (`DELETE`), relational SQLite storage (`services` & `bookings`), and automated API integration tests.

## Why This Project Works for a Portfolio

A static page or read-only (`GET`) list usually looks like a basic tutorial exercise. The reference app in [app/](./app/) goes further so it works well as a real GitHub project:

- Uses two linked SQLite tables (`services` and `bookings` via foreign key), server-side input validation, and proper HTTP status codes (`200`, `201`, `400`, `404`).
- Uses parameterized SQL queries (`?`), renders user text with `textContent` (to prevent XSS), supports keyboard navigation, and shows clear loading/empty/error states.
- Runs on built-in Node.js modules (`node:http` and `node:sqlite`) with no native C++ build steps, and includes an API test script (`npm test`).

## Project Architecture

```mermaid
flowchart LR
    U["Student (Browser)"] -->|"HTTP"| FE["Frontend (HTML, CSS, JS in public/)"]
    FE -->|"GET / POST / PATCH / DELETE"| API["Backend REST API (server.js)"]
    API -->|"Parameterized SQL"| DB[("SQLite (services & bookings)")]
    API -->|"JSON + Status Code"| FE
```

## Running the Reference App (`app/`)

Prerequisites: **Node.js v22.5+** (`node -v`).

```bash
cd app
npm test    # Run 9 automated CRUD & validation API test scenarios
npm start   # Start the server at http://127.0.0.1:3000
```

## REST API Contract

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Health check (`{"status":"ok"}`). |
| `GET` | `/api/services?q=...&category=...&available=1` | List services with optional search and filters. |
| `GET` | `/api/services/:id` | Get a single service by ID. |
| `GET` | `/api/bookings` | List reservations joined with service name. |
| `POST` | `/api/bookings` | Create a reservation after validating service availability. |
| `PATCH` | `/api/bookings/:id` | Update reservation status (`approved` or `cancelled`). |
| `DELETE` | `/api/bookings/:id` | Delete a reservation record. |

## Hands-on Phases

### Phase 1 — Problem Framing & Design
1. Write a one-sentence problem statement and define v1.0 scope (service catalog + reservation workflow).
2. Create a user flow, wireframes, and a clickable Figma prototype; run a short peer usability test.

### Phase 2 — Semantic & Responsive Frontend
3. Build semantic HTML (`header`, `nav`, `main`, `section`, `aside`, `footer`) with explicit `label` associations.
4. Apply responsive CSS Grid/Flexbox layouts and visible keyboard focus outlines.
5. Connect the UI to the API with `fetch` and render content safely via `textContent`.

### Phase 3 — Backend API, Database & Testing
6. Design two relational SQL tables (`services` and `bookings`) with foreign keys and parameterized queries.
7. Test normal paths, empty search results, invalid payloads (`400`), unavailable services (`400`), missing IDs (`404`), and server-offline errors.
8. Write an automated API test script (see [app/test-api.mjs](./app/test-api.mjs)).

### Phase 4 — Deployment & Portfolio Packaging
9. Package with Docker or deploy to an approved host/platform.
10. Prepare your GitHub repository for your portfolio:
    - A clear `README.md` with problem summary, architecture diagram, `npm start` / `npm test` instructions, and desktop/mobile screenshots.
    - Clean commit history and a `.gitignore` excluding `.db` and `.env` files.
    - Sample resume bullet: *"Built a full-stack Laboratory Services & Reservation Portal (Node.js, SQLite, REST API, HTML/CSS/JS) with relational schema, input validation, and 9 automated API integration tests."*

## Evaluation Rubric

| Criterion | Weight | Passing Standard |
| --- | --- | --- |
| **UX & Responsive Design** | 20% | Clear problem framing, tested prototype, responsive layout on mobile & desktop. |
| **Functionality & Data Flow** | 30% | Service filtering and full CRUD bookings work; loading, empty, and error states are honest. |
| **Code Quality & Accessibility** | 20% | Semantic HTML, keyboard navigation, safe DOM updates (`textContent`), parameterized SQL. |
| **Security & Deployment** | 15% | No secrets or `.db` files in Git (`.gitignore` clean), reproducible startup instructions. |
| **Documentation & Testing** | 15% | Complete `README`, passing API test script, and clear reflection notes. |

## References

- [MDN Web Docs](https://developer.mozilla.org/)
- [Node.js Documentation](https://nodejs.org/docs/latest/api/)
- [SQLite Documentation](https://www.sqlite.org/docs.html)
- [Docker Documentation](https://docs.docker.com/)
