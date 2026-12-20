# Backend 4: Full-Stack Integration (Frontend + CORS + Express + SQLite)

Estimated study time: ~2.5–3 hours
Prerequisites: [Frontend 4](../../Frontend/4-DOM-Interactivity/README.md), [Backend 2](../2-Express-Server/README.md), [Backend 3](../3-API/README.md), and [SQLite Database](../../Database/README.md).

In earlier modules, Frontend, Backend, and Database ran separately. Here we **connect all three** in an end-to-end flow: an HTML page fetches data from an Express API, and Express reads that data from a local SQLite database using parameterized queries.

## Learning Outcomes

- Connect an Express server to a local SQLite database using parameterized queries.
- Configure **CORS** middleware safely for local cross-origin practice.
- Fetch API data from the Frontend and display honest loading, empty, and error states.

## End-to-End Data Flow

```mermaid
flowchart LR
    FE["Frontend (index.html)"] -->|"GET /api/services?q=..."| EX["Express Server (127.0.0.1:3000)"]
    EX -->|"CORS Middleware"| EX
    EX -->|"Parameterized SQL Query"| DB[("SQLite (lab.db)")]
    DB -->|"Result Rows"| EX
    EX -->|"200 OK (JSON)"| FE
```

## Tools and Lab Preparation

- Node.js LTS, npm, modern browser, and terminal.
- Inside this folder, install dependencies:
  ```bash
  npm install
  ```
  Installed packages: `express`, `cors`, and `better-sqlite3`. (If your machine hits C++ compilation issues when installing `better-sqlite3` and you run Node.js v22.5+, you can also check the zero-dependency built-in `node:sqlite` example in [Practice Project](../../../../Practice-Project/app/server.js).)

## Hands-on Steps

1. Review [server.js](./server.js): notice automatic table creation, `cors()` middleware, and `?` parameterized queries in `WHERE name LIKE ?`.
2. Start the backend with `npm start` (`http://127.0.0.1:3000`).
3. Test endpoints in your browser:
   - `http://127.0.0.1:3000/api/services`
   - `http://127.0.0.1:3000/api/services?q=lab`
4. Open [index.html](./index.html) via Live Server or directly in your browser and test searching.
5. **Test error handling**: stop Express (`Ctrl+C`) and submit a search—verify the UI displays an honest error message.
6. **Observe CORS**: temporarily comment out `app.use(cors())`, restart, and inspect the CORS error in DevTools Console.

## Module Assignment

Add a `POST /api/services` endpoint to [server.js](./server.js) to insert a new service (validate non-empty `name` and `description`, return `400` on invalid input and `201` on success), then add a form in [index.html](./index.html) that submits via `fetch(..., { method: "POST" })`.

## References

- [Express: CORS middleware](https://expressjs.com/en/resources/middleware/cors.html)
- [MDN: Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- [OWASP: SQL Injection Prevention](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html)
