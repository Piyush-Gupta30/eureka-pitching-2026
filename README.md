# 🚀 Eureka! Pitching 2026 Platform

The official full-stack web platform for **Eureka! Pitching 2026**, organized by **E-Cell VBVP** (Vidyavardhini Bhausaheb Vartak Polytechnic) in strategic partnership with **E-Cell IIT Bombay**.

---

## 🌟 Key Features

- **Dark Theme Motion Platform**: Deep midnight dark palette with 60 FPS HTML5 canvas particle background, glassmorphism cards, and glowing cyber accents.
- **Top Navigation Menu**: Overview, Timeline, Rules, Location, Contact, and Register (highlighted CTA button).
- **Dynamic Motion Timeline**: Scroll-driven glowing progress line tracking key dates:
  - **August 22, 2026**: Final Registration Date (Closes at 11:59 PM IST)
  - **August 23, 2026**: Shortlisted Teams Notified via Email/Phone
  - **August 27, 2026**: Final Live Pitching Competition at Rajani Hall, VBVP
- **Dedicated 2-Step Registration Wizard**:
  - **Step 1 View**: Detailed stepwise instructions for registering on the official E-Cell IIT Bombay portal (`https://www.ecell.in/eureka/register`) with highlighted **NEC Referral Code: `NEC2683821`** and 1-click copy helper.
  - **Step 2 View**: Clean Campus Registration Form collecting **Eureka Team ID** (from Step 1), Team Name, Elevator Pitch, Team Leader Info, and dynamic 1 to 4 Team Members.
- **FastAPI & SQLite Backend**:
  - `POST /api/register`: Validates payload, stores team & member details in SQLite (`eureka_pitching.db`), and issues a unique `campus_pass_code`.
  - `GET /api/teams`: Admin/Organizer endpoint listing registered teams.
  - `GET /api/stats`: Platform analytics endpoint.
- **CSV Data Exporter**: Includes `export_data.py` to export registered teams into a spreadsheet for event day check-in at Rajani Hall.

---

## 🚀 Quick Start Guide

### 1. Run the Web Server Locally

```bash
python3 main.py
```
or use the shell script:
```bash
./start_server.sh
```

Access the application in your browser at: `http://127.0.0.1:8000`

### 2. Run Automated Test Suite

```bash
python3 test_backend.py
```

### 3. Export Registration Data to CSV

```bash
python3 export_data.py
```
Generates `registered_teams_export.csv` containing team leaders, members, contact info, and pass codes.

---

## 🐳 Docker Deployment

To build and run the platform using Docker:

```bash
# Build Docker container image
docker build -t eureka-pitching-2026 .

# Run Docker container
docker run -p 8000:8000 eureka-pitching-2026
```

---

## 📁 Repository File Structure

```
├── index.html                # Dark Theme HTML5 Web Frontend
├── styles.css                # Glassmorphic CSS Design System & Motion Keyframes
├── app.js                    # 60FPS Canvas Motion, 2-Step Wizard & Async FastAPI Fetch
├── main.py                   # FastAPI Web Application & Server Routes
├── database.py               # SQLite3 Database Layer & Transaction Helpers
├── schemas.py                # Pydantic Request & Response Validation Models
├── requirements.txt          # Python Dependencies
├── test_backend.py           # Automated Test Suite
├── export_data.py            # SQLite Registrations to CSV Exporter Utility
├── start_server.sh           # Server Startup Shell Script
├── Dockerfile                # Docker Container Deployment File
├── .dockerignore             # Docker Ignore Configuration
├── .gitignore                # Git Ignore Configuration
└── README.md                 # Project Documentation Guide
```

---

## 🤝 Competition Partnership
Organized by **E-Cell Vidyavardhini Bhausaheb Vartak Polytechnic**  
Partnered with **E-Cell IIT Bombay** (Eureka! Zonal Pathway: Delhi, Bengaluru, Mumbai)
