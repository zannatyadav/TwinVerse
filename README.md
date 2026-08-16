# TwinVerse 4D GIS - Functional MVP

This starter builds a functional digital-twin dashboard in VS Code with:
- React + Vite frontend
- FastAPI backend
- Live WebSocket sensor updates
- Simulated infrastructure/sensor data
- Interactive 3D Cesium globe
- Layer toggles
- Live alerts
- Infrastructure health cards
- Charts
- 4D-style time slider UI
- Flood-risk simulation button

## Requirements
- Node.js 20+ recommended
- Python 3.11+
- VS Code
- Internet connection for Cesium base map tiles

## Run backend

Open Terminal 1:

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

If PowerShell blocks activation, run:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\venv\Scripts\Activate.ps1
```

## Run frontend

Open Terminal 2:

```powershell
cd frontend
npm install
npm run dev
```

Open the URL Vite prints, normally:
http://localhost:5173

## Cesium token

The app works with the globe without a Cesium Ion token. For advanced Cesium Ion terrain/buildings, create a free Cesium Ion account and put the token in:

frontend/.env

```env
VITE_CESIUM_ION_TOKEN=YOUR_TOKEN_HERE
```

Then restart Vite.

## Project structure

```text
TwinVerse/
├── frontend/
├── backend/
├── database/
├── iot-simulator/
└── docs/
```
