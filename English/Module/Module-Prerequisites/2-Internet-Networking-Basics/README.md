# Prerequisite 2: Internet Networking Basics for Developers

> **Estimated study time:** ~1.5–2 hours

Because this curriculum covers **Internet Application Services and Infrastructure**, you need to understand what happens over the network when a user visits a URL in a browser or taps a button in a mobile app.

## Learning Outcomes

- Explain the relationship between **Client**, **Server**, **DNS**, **IP Address**, and **Ports**.
- Distinguish **HTTP** from **HTTPS** and understand the role of **SSL/TLS** encryption.
- Read **URL** components, HTTP methods, and HTTP status code classes (`2xx`, `3xx`, `4xx`, `5xx`).
- Understand why **CORS** errors happen during local frontend–backend development and the role of a basic **Firewall**.

## Lifecycle of an Internet Request

```mermaid
sequenceDiagram
    participant B as Browser (Client)
    participant DNS as DNS Server
    participant S as Web Server (Nginx / Express)
    B->>DNS: 1. What is the IP for "portal.lab.example"?
    DNS-->>B: 2. IP is 203.0.113.10
    B->>S: 3. GET /api/services (HTTPS Port 443)
    S-->>B: 4. 200 OK + JSON Data
```

## Core Concepts

### 1. IP Addresses, Localhost, and Ports
- **IP Address**: A computer's network address (e.g., IPv4 `203.0.113.10`).
- **`127.0.0.1` (`localhost`)**: The loopback address that always points to your own machine—safe for local practice.
- **Port**: A numbered endpoint on a machine so multiple services can run simultaneously:
  - `80`: HTTP (unencrypted web)
  - `443`: HTTPS (encrypted web)
  - `22`: SSH (remote Linux shell)
  - `3000` / `5173` / `8080`: common local development ports

### 2. DNS (*Domain Name System*)
DNS acts like the internet's phonebook, translating human-readable domain names (like `example.org`) into machine-routable IP addresses.

### 3. URL Structure & HTTP/HTTPS
Example URL: `https://portal.lab.example:443/api/services?available=true`
- `https://` — protocol (HTTP encrypted with **SSL/TLS** to protect data in transit).
- `portal.lab.example` — host / domain name.
- `:443` — port (omitted by default when using standard ports).
- `/api/services` — resource path.
- `?available=true` — query string parameters.

Essential **HTTP Status Code** groups:
- **`2xx` (Success):** `200 OK`, `201 Created`.
- **`3xx` (Redirection):** `301 Moved Permanently`, `302 Found`.
- **`4xx` (Client Error):** `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`.
- **`5xx` (Server Error):** `500 Internal Server Error`, `502 Bad Gateway`.

### 4. Why CORS Appears During Local Practice
**CORS (*Cross-Origin Resource Sharing*)** is a browser security policy preventing a page on one origin (e.g., `http://127.0.0.1:5500`) from reading responses from another origin (e.g., `http://127.0.0.1:3000`) unless the API server explicitly permits it via `Access-Control-Allow-Origin`. You will practice configuring it in [Backend 4: Full-Stack Integration](../../Module-Web-Development/Backend/4-Fullstack-Integration/README.md).

### 5. Basic Firewall
A firewall controls which network ports accept external traffic. On public servers (VPS), only necessary ports (such as `22`, `80`, `443`) should be exposed; database ports (`3306`, `5432`) should stay private.

## Hands-on Steps

1. Open browser **Developer Tools** → **Network** tab.
2. Visit a trusted public site (e.g., `https://developer.mozilla.org`) and inspect **Status**, **Method**, and **Protocol**.
3. Run `ping -c 3 127.0.0.1` (Linux/macOS) or `ping -n 3 127.0.0.1` (Windows) to observe local loopback connectivity.
4. Run `nslookup example.org` in your terminal to observe DNS resolution.

## Module Assignment

Diagram the request lifecycle from a browser to a local server (`http://127.0.0.1:3000/api/services`) and explain **IP**, **Port**, **HTTP Status**, **HTTPS**, and **CORS** in your own words.

## References

- [MDN: How the Web works](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works)
- [MDN: An overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview)
- [MDN: Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)
