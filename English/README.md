# Internet Application Services and Infrastructure
### Self-Paced Laboratory Curriculum

This repo is written for students starting from scratch. You can go through each module at your own pace, starting from Git and basic networking, UI/UX design, web and mobile development, up to running and deploying apps on a server.

## Internet Application Architecture

```mermaid
flowchart TB
    UX["0. UI/UX Design (Figma)"] -.->|"Wireframe & Prototype"| CLIENT
    subgraph CLIENT["Client Applications"]
        WEB["Web Frontend (HTML, CSS, JS, React)"]
        MOB["Mobile App (Flutter / React Native)"]
    end
    CLIENT -->|"HTTP / HTTPS (JSON)"| NGINX["Web Server / Reverse Proxy (Nginx)"]
    NGINX -->|"proxy_pass /api"| BE["Backend API (Node.js + Express)"]
    BE -->|"Parameterized SQL"| DB[("Database (SQLite / MySQL / PostgreSQL / BaaS)")]
    subgraph INFRA["Infrastructure & Deployment"]
        NGINX
        BE
        DB
    end
```

Think of it like a restaurant: **HTML** is the building structure, **CSS** is the interior layout, **JavaScript** handles table-side interactions, **Backend/API** is the kitchen and staff processing orders, **Database** is the pantry/storage, **Nginx** is the front desk routing requests, and **Server/Docker** is the building hosting everything.

## Curriculum Map & Time Estimates

Total estimated study time is **45–60 hours** (~4 weeks full-time or ~8 weeks at 6–8 hours/week):

| Order | Module | Focus | Estimate |
| --- | --- | --- | --- |
| 0 | [Prerequisite Module](./Module/Module-Prerequisites/README.md) | Git/GitHub basics, `.gitignore`, DNS, IP/Ports, HTTP/HTTPS, CORS, Firewall. | 3–4 hrs |
| 1 | [UI/UX Module](./Module/Module-UI-UX/README.md) | Problem framing, user flows, wireframes, and Figma prototypes. | 4–6 hrs |
| 2 | [Web Development Module](./Module/Module-Web-Development/README.md) | Frontend (`1-HTML` to `6-React.js`), Backend (`1-Node.js` to `4-Fullstack-Integration`), and Database. | 20–28 hrs |
| 3 | [Mobile Development Module](./Module/Module-Mobile-Development/README.md) | Flutter & React Native basics, State Management, and Mobile API Integration. | 8–10 hrs |
| 4 | [Server Infrastructure Module](./Module/Module-Server-Infrastructure/README.md) | Ubuntu Linux, Nginx (static & reverse proxy), Docker/Compose, and Deployment. | 6–8 hrs |
| 5 | [Practice Project](./Practice-Project/README.md) | Portfolio-ready full-stack **Laboratory Services & Reservation Portal**. | 8–12 hrs |

## Directory Structure

```text
English/
├── README.md
├── Module/
│   ├── Module-Prerequisites/
│   │   ├── 1-Git-and-GitHub/
│   │   └── 2-Internet-Networking-Basics/
│   ├── Module-UI-UX/
│   ├── Module-Web-Development/
│   │   ├── Frontend/ (1-HTML, 2-CSS, 3-JavaScript, 4-DOM-Interactivity, 5-TailwindCSS, 6-React.js)
│   │   ├── Backend/  (1-Node.js, 2-Express-Server, 3-API, 4-Fullstack-Integration)
│   │   └── Database/ (SQLite/SQL, MySQL, PostgreSQL, Supabase, Firebase)
│   ├── Module-Mobile-Development/
│   │   ├── 1-Flutter-Basics/
│   │   ├── 2-React-Native-Basics/
│   │   ├── 3-State-Management/
│   │   └── 4-Mobile-API-Integration/
│   └── Module-Server-Infrastructure/
│       ├── 1-Linux-OS-Setup/
│       ├── 2-Web-Server-Nginx/
│       ├── 3-Docker-Containerization/
│       └── 4-Deployment-Methods/
└── Practice-Project/
```

## Tools and Lab Preparation

- A computer, code editor (such as VS Code), browser, and terminal.
- **Git** for version control. Never commit passwords, API tokens, or private keys to Git.
- Install runtimes as needed: **Node.js LTS** (v22+ recommended for built-in `node:sqlite`), **Flutter SDK** or **Expo/React Native**, and **Docker**.
- Use mock data during practice. Get supervisor approval and check free-tier limits before using cloud services.

## Recommended Learning Flow

1. Start with the [Prerequisite Module](./Module/Module-Prerequisites/README.md) to get comfortable with Git and networking terms.
2. Continue through **UI/UX** -> **Web Development** -> **Mobile Development** (pick Flutter or React Native as your primary track) -> **Server Infrastructure**.
3. Work on the [Practice Project](./Practice-Project/README.md) in parallel as you finish each module instead of waiting until the end.
4. Type out example code to get familiar with syntax and error messages. Change one thing at a time when experimenting.

## Common Beginner Pitfalls & Quick Fixes

| Error in Terminal / Browser | Likely Cause | Fix |
| --- | --- | --- |
| `Error: Cannot find module ...` | Running `node` from the wrong folder or missing `npm install`. | Check your working directory (`pwd` / `ls`) and run `npm install` if a `package.json` exists. |
| `EADDRINUSE: address already in use` | Port (e.g., `3000`) is still held by an earlier server process. | Stop the previous process with `Ctrl+C` or change the port in `.env`. |
| `CORS policy` error in Browser Console | Frontend HTML is served from a different origin than the API without CORS headers. | Enable `cors()` middleware on the backend or serve Frontend from the same origin. |
| Missing images or CSS | Path typo or case mismatch (Linux filenames are case-sensitive). | Verify relative paths and exact uppercase/lowercase spelling. |

## General Evaluation Rubric

1. **Functional Correctness (35%)**: Code/configuration runs as expected and handles empty and error states honestly.
2. **Conceptual Understanding (25%)**: Learner explains design and code choices in their own words.
3. **Code Quality, Accessibility & Security (25%)**: Clean structure, semantic HTML, no secrets in Git, parameterized queries.
4. **Documentation & Testing (15%)**: Clear run instructions (`README`), test evidence, and honest reflection.

## Key References

- [MDN Web Docs](https://developer.mozilla.org/)
- [Git Documentation](https://git-scm.com/doc)
- [Flutter Documentation](https://docs.flutter.dev/)
- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [Ubuntu Server Documentation](https://ubuntu.com/server/docs)
- [Docker Documentation](https://docs.docker.com/)
