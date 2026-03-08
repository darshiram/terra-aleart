<![CDATA[# 🌍 TerraAlert

**TerraAlert** is a full-stack, real-time disaster monitoring platform that aggregates live data from multiple authoritative sources and visualizes global events on an interactive map dashboard with analytics.

---

## ✨ Features

- **Real-Time Monitoring** — Live WebSocket feed pushes new disaster events to the dashboard the moment they're detected
- **Multi-Source Aggregation** — Pulls data from USGS (earthquakes), NASA EONET (wildfires, volcanoes, storms, floods), and GDELT (road accidents)
- **Interactive Map Dashboard** — deck.gl-powered scatterplot map with severity-based sizing, color-coded disaster types, and click-to-inspect detail panels
- **Analytics Dashboard** — Doughnut, line, and bar charts (Chart.js) for breakdowns by type, severity, region, and source
- **Live Notifications** — Toasts for high/critical severity events as they arrive in real time
- **Smart Filtering** — Filter by disaster type, severity, date range, magnitude, region, and text search
- **In-Memory Fallback** — Runs without MongoDB; data is stored in memory when no database is available
- **Landing Page** — Polished landing page with feature highlights and a call-to-action to enter the dashboard

---

## 🏗️ Architecture

```
┌───────────────────────────────────────────┐
│              React Frontend               │
│  (Vite · deck.gl · Chart.js · Tailwind)   │
│                                           │
│  Landing Page ──► Map Dashboard           │
│                    ├── Detail Panel        │
│                    ├── Analytics View      │
│                    └── Notification Toasts │
└────────────────┬──────────────────────────┘
                 │  REST + WebSocket
┌────────────────▼──────────────────────────┐
│            FastAPI Backend                │
│                                           │
│  Routers ──► Services ──► Database        │
│                │                          │
│         Scheduled Fetchers                │
│         ┌──── USGS  (60s)                 │
│         ├──── EONET (300s)                │
│         └──── GDELT (60s)                 │
└────────────────┬──────────────────────────┘
                 │
         MongoDB (or In-Memory)
```

---

## 🛠️ Tech Stack

| Layer      | Technology                                           |
|------------|------------------------------------------------------|
| Frontend   | React 18, Vite, deck.gl, MapLibre GL, Chart.js       |
| Styling    | Tailwind CSS 4, Lucide Icons                          |
| Backend    | Python, FastAPI, Uvicorn                              |
| Database   | MongoDB (Motor async driver) with in-memory fallback  |
| Real-Time  | WebSockets (native FastAPI)                           |
| Data APIs  | USGS Earthquake API, NASA EONET v3, GDELT Project     |

---

## 📂 Project Structure

```
├── backend/
│   ├── main.py                   # FastAPI app entry point & lifespan
│   └── app/
│       ├── config.py             # Settings (API URLs, intervals, DB config)
│       ├── database.py           # MongoDB connection + in-memory fallback
│       ├── api/routers/
│       │   └── disasters.py      # REST & WebSocket endpoints
│       ├── services/
│       │   ├── data_scheduler.py # Orchestrates all fetcher loops
│       │   ├── usgs_fetcher.py   # USGS earthquake data fetcher
│       │   ├── eonet_fetcher.py  # NASA EONET event fetcher
│       │   ├── gdelt_fetcher.py  # GDELT road accident fetcher
│       │   └── mock_generator.py # Mock data generator (dev/testing)
│       └── schemas/              # Pydantic schemas
│
├── frontend/
│   ├── package.json
│   └── src/
│       ├── App.jsx               # Router: Landing Page → Dashboard
│       ├── hooks/
│       │   └── useDisasters.js   # Data fetching, WebSocket, state mgmt
│       └── components/
│           ├── layout/
│           │   ├── LandingPage.jsx
│           │   └── DashboardLayout.jsx
│           ├── map/
│           │   ├── MapContainer.jsx       # deck.gl map visualization
│           │   └── DisasterDetailPanel.jsx
│           ├── analytics/
│           │   └── AnalyticsDashboard.jsx  # Chart.js analytics view
│           └── notifications/
│               └── NotificationSystem.jsx  # Real-time toast alerts
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **Python** ≥ 3.10
- **MongoDB** (optional — the app runs with an in-memory fallback)

### 1. Clone the Repository

```bash
git clone <repository-url>
cd <project-folder>
```

### 2. Backend Setup

```bash
cd backend

# Create and activate virtual environment
python -m venv venv

# Windows
.\venv\Scripts\activate
# macOS/Linux
source venv/bin/activate

# Install dependencies
pip install fastapi uvicorn motor httpx

# Start the server
uvicorn main:app --port 8000 --reload
```

The API will be available at `http://localhost:8000`. Interactive docs at `http://localhost:8000/docs`.

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## ⚙️ Configuration

Environment variables can be set to override defaults:

| Variable        | Default                       | Description                   |
|-----------------|-------------------------------|-------------------------------|
| `MONGODB_URL`   | `mongodb://localhost:27017`   | MongoDB connection string     |
| `DATABASE_NAME` | `terraalert`                  | MongoDB database name         |

Fetch intervals and API endpoints are configured in [`backend/app/config.py`](backend/app/config.py).

---

## 📡 API Endpoints

| Method      | Endpoint                          | Description                     |
|-------------|-----------------------------------|---------------------------------|
| `GET`       | `/`                               | Health check                    |
| `GET`       | `/api/disasters`                  | List disasters (with filters)   |
| `GET`       | `/api/disasters/search?q=`        | Full-text search                |
| `GET`       | `/api/disasters/analytics/summary`| Aggregated analytics data       |
| `GET`       | `/api/disasters/{id}`             | Get single disaster by ID       |
| `WebSocket` | `/api/disasters/ws`               | Real-time event stream          |

### Query Parameters for `GET /api/disasters`

| Param          | Type   | Description                          |
|----------------|--------|--------------------------------------|
| `type`         | string | Comma-separated types to filter by   |
| `severity`     | string | Filter by severity level             |
| `source`       | string | Filter by data source                |
| `date_from`    | string | ISO date — filter from               |
| `date_to`      | string | ISO date — filter to                 |
| `min_magnitude`| float  | Minimum magnitude threshold          |
| `region`       | string | Filter by region (case-insensitive)  |
| `search`       | string | Search in title/description          |
| `limit`        | int    | Max results (1–2000, default 500)    |
| `skip`         | int    | Offset for pagination                |

---

## 🗂️ Data Sources

| Source       | Data Type                  | Refresh Interval | API                                 |
|--------------|----------------------------|------------------|--------------------------------------|
| **USGS**     | Earthquakes (global)       | 60 seconds       | earthquake.usgs.gov                  |
| **NASA EONET** | Wildfires, volcanoes, storms, floods | 5 minutes | eonet.gsfc.nasa.gov          |
| **GDELT**    | Road accidents (news-based) | 60 seconds      | api.gdeltproject.org                 |

---

## 📝 License

This project is for educational and research purposes.
]]>
