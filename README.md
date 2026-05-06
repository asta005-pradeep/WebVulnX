# WebVulnX – Professional Web Vulnerability Scanning Platform

## Overview
WebVulnX is a professional web application vulnerability scanning platform built using Node.js, Express, MySQL, and Nuclei.

The platform automates web security testing workflows including:
- Vulnerability scanning
- HTTP security header auditing
- Scan reporting
- Severity classification
- API-based scan management

---

## Features

- OWASP-based vulnerability scanning
- Nuclei integration
- HTTP Security Header Audit
- REST API architecture
- JWT Authentication
- MySQL database integration
- Scan history management
- Severity-based vulnerability reporting

---

## Tech Stack

- Node.js
- Express.js
- MySQL
- Nuclei
- JWT Authentication

---

## Project Structure

```bash
WebVulnX/
├── public/
├── src/
├── reports/
├── screenshots/
├── server.js
├── package.json
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/WebVulnX.git
cd WebVulnX
```

### Install Dependencies

```bash
npm install
```

### Configure Environment

Create `.env` file using `.env.example`

---

## Run Project

### Development Mode

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

---

## API Endpoints

- `GET /api/health`
- `POST /api/auth`
- `POST /api/scan`
- `GET /api/scans`
- `GET /api/report`

---

## Security Features

- Header auditing
- Vulnerability classification
- Rate limiting
- Input validation
- JWT authentication

---

## Dashboard Preview

(Add screenshots inside `/screenshots` folder)

---

## Notes

- Built for educational and authorized security testing only
- Do not use against unauthorized targets

---

## Author

Pradeep S
