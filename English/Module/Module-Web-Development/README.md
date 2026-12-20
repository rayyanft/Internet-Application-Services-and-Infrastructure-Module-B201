# Web Development Module

Estimated study time: ~20–28 hours (self-paced)
Prerequisites: Read [Prerequisite Module](../Module-Prerequisites/README.md) (Git & Internet Networking Basics).

This module divides web applications into four core parts: browser UI (**Frontend**), server logic (**Backend**), data exchange (**API**), and storage (**Database**). Submodules are numbered in sequence so beginners can follow along from scratch.

## Learning Outcomes

After completing this module, learners can:
- build semantic, responsive, and interactive web pages using HTML, CSS, and JavaScript;
- use Tailwind CSS and React.js to compose reusable UI components;
- build a simple backend service with Node.js & Express and understand HTTP/REST APIs;
- design basic SQL tables and connect Frontend, Backend, and Database end-to-end.

## Web Application Architecture

```mermaid
flowchart LR
    U["User (Browser)"] -->|"1. Opens page"| FE["Frontend (HTML, CSS, JS / React)"]
    FE -->|"2. HTTP Request (fetch / JSON)"| API["Backend & API (Node.js + Express)"]
    API -->|"3. SQL Query"| DB[("Database (SQLite / PostgreSQL / MySQL)")]
    DB -->|"4. Rows"| API
    API -->|"5. HTTP Response (JSON + Status)"| FE
```

## Folder Guide

```text
Module-Web-Development/
├── Frontend/
│   ├── 1-HTML/               # Structure & semantic markup
│   ├── 2-CSS/                # Styling & responsive layouts
│   ├── 3-JavaScript/         # Browser JavaScript fundamentals
│   ├── 4-DOM-Interactivity/  # Forms, filtering & safe DOM manipulation
│   ├── 5-TailwindCSS/        # Utility-first CSS
│   └── 6-React.js/           # Component-based UI
├── Backend/
│   ├── 1-Node.js/            # Server-side JavaScript runtime
│   ├── 2-Express-Server/     # Express HTTP routing
│   ├── 3-API/                # HTTP, fetch, REST, FastAPI, GraphQL, SOAP
│   └── 4-Fullstack-Integration/ # Connecting Frontend + CORS + Express + SQLite
└── Database/
    ├── README.md             # SQL & SQLite fundamentals (start here)
    ├── schema.sql            # Sample schema & queries
    ├── MySQL/
    ├── PostgreSQL/
    ├── Supabase/
    └── Firebase/
```

### Frontend
Runs inside the user's browser. See [Frontend README](./Frontend/README.md) for the ordered track from [1-HTML](./Frontend/1-HTML/README.md) to [6-React.js](./Frontend/6-React.js/README.md).

### Backend
Executes application rules and handles requests outside the browser. See [Backend README](./Backend/README.md) for the track from [1-Node.js](./Backend/1-Node.js/README.md) through [4-Fullstack-Integration](./Backend/4-Fullstack-Integration/README.md).

### Database
Stores and retrieves persistent data. Start with [SQL and SQLite fundamentals](./Database/README.md), then compare [MySQL](./Database/MySQL/README.md), [PostgreSQL](./Database/PostgreSQL/README.md), [Supabase](./Database/Supabase/README.md), and [Firebase](./Database/Firebase/README.md).

## Suggested Learning Path

1. Master browser foundations in **Frontend**: `1-HTML` → `2-CSS` → `3-JavaScript` → `4-DOM-Interactivity`.
2. Add modern tooling as needed: `5-TailwindCSS` and `6-React.js`.
3. Move to the server side in **Backend**: `1-Node.js` → `2-Express-Server` → `3-API`.
4. Study relational storage in **Database** (`README.md` + `schema.sql`), then compare database options.
5. Connect all layers in [Backend/4-Fullstack-Integration](./Backend/4-Fullstack-Integration/README.md) before starting the [Practice Project](../../Practice-Project/README.md).

## Tech Stack & Roadmap: Static vs Dynamic Websites

To show how the modules above combine in practice, here is the difference in roadmap and tech stack for the two main types of websites:

### 1. Static Website
Displays the same content to every visitor. Well-suited for personal portfolios, landing pages, or simple laboratory profiles.
- **Tech Stack (Frontend Only):** HTML, CSS, JavaScript (+ optional Tailwind CSS).
- **Hosting:** GitHub Pages or Vercel.
- **Workflow:** Build structure with **HTML** -> style responsively with **CSS / Tailwind CSS** -> add lightweight interactivity with **JavaScript** -> deploy to **GitHub Pages / Vercel**.

### 2. Dynamic Website
Loads data that changes based on user interaction or database records. Well-suited for laboratory service portals, e-commerce, or inventory dashboards.
- **Tech Stack (Full-Stack):**
  - **Frontend:** HTML/CSS/JS or React.js + Tailwind CSS.
  - **Backend:** Node.js + Express.js (providing a REST API).
  - **Database:** SQLite (local), PostgreSQL / MySQL, or a BaaS such as Supabase / Firebase.
  - **Hosting:** Vercel (Frontend) + VPS/Render/Railway/Docker (Backend & Database).
- **Workflow:** Design **Frontend** UI -> design **Database** schema -> build **Backend API** -> connect Frontend via `fetch` -> deploy and test publicly.

---

Security Note: Use mock data during practice and never commit credentials, API keys, or private keys to Git.
