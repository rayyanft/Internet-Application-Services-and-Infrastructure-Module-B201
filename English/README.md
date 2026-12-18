# Internet Application Services and Infrastructure
### Self-Paced Laboratory Curriculum — Internet Application Services & Infrastructure

This repository is a comprehensive laboratory curriculum designed for students starting from scratch and structured to be **self-paced** so learners can study anytime. It guides learners from Git & internet networking fundamentals, UI/UX design, web and mobile application development, to running services on modern server infrastructure.

## Internet Application Architecture Overview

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

A simple analogy: **HTML** is the building frame, **CSS** is the interior layout and styling, **JavaScript** is the moving mechanics, **Backend/API** is the operational staff serving requests, **Database** is the filing cabinet, **Nginx** is the front desk routing visitors, and **Server/Docker** is the building hosting everything.

## Curriculum Map & Study Time Estimates (*Self-Paced*)

Learners can complete this curriculum at their own pace (**~45–60 hours total**, roughly ~4 weeks intensive or ~8 weeks relaxed at 6–8 hrs/week):

| Order | Module | Focus | Estimate |
| --- | --- | --- | --- |
| 0 | [Prerequisite Module](./Module/Module-Prerequisites/README.md) | Git/GitHub basics, `.gitignore`, DNS, IP/Ports, HTTP/HTTPS, CORS, Firewall. | 3–4 hrs |
| 1 | [UI/UX Module](./Module/Module-UI-UX/README.md) | Problem framing, user flows, wireframes, and interactive Figma prototypes. | 4–6 hrs |
| 2 | [Web Development Module](./Module/Module-Web-Development/README.md) | Frontend (`1-HTML` to `6-React.js`), Backend (`1-Node.js` to `4-Fullstack-Integration`), and Database. | 20–28 hrs |
| 3 | [Mobile Development Module](./Module/Module-Mobile-Development/README.md) | Flutter & React Native basics, State Management, and Mobile API Integration. | 8–10 hrs |
| 4 | [Server Infrastructure Module](./Module/Module-Server-Infrastructure/README.md) | Ubuntu Linux, Nginx (static & reverse proxy), Docker/Compose, and Deployment. | 6–8 hrs |
| 5 | [Practice Project](./Practice-Project/README.md) | Capstone project: building & deploying a **Laboratory Information Portal**. | 8–12 hrs |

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

- A computer with sufficient storage, a modern code editor (e.g., VS Code), a modern browser, and a terminal.
- **Git** for version control. Never commit passwords, API tokens, or private keys to Git.
- Install runtimes as needed: **Node.js LTS**, **Flutter SDK** or **Expo/React Native**, **SQLite**, and **Docker**.
- Use mock data during practice. Obtain supervisor approval and review costs before provisioning cloud resources.

## General Evaluation Rubric

Every module assignment and the capstone project are evaluated across 4 criteria:
1. **Functional Correctness (35%)**: Code/configuration runs as specified and handles empty and error states honestly.
2. **Conceptual Understanding (25%)**: Learner can explain design and code decisions in their own words.
3. **Code Quality, Accessibility & Security (25%)**: Clean structure, semantic/accessible UI, no committed secrets, and safe input handling.
4. **Documentation & Testing (15%)**: Clear setup instructions (`README`), test evidence, and honest reflection.

## Key References

- [MDN Web Docs](https://developer.mozilla.org/)
- [Git Documentation](https://git-scm.com/doc)
- [Flutter Documentation](https://docs.flutter.dev/)
- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [Ubuntu Server Documentation](https://ubuntu.com/server/docs)
- [Docker Documentation](https://docs.docker.com/)
