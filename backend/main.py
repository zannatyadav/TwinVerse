import asyncio
import math
import random
from datetime import datetime, timezone
from typing import Any

from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="TwinVerse API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://twinverse-frontend.onrender.com",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

INFRASTRUCTURE = [
    {
        "id": "B-101",
        "name": "City Bridge",
        "type": "Bridge",
        "lat": 28.1995,
        "lon": 76.6198,
        "health": 82,
        "risk": "Medium",
        "status": "Operational",
    },
    {
        "id": "P-201",
        "name": "North Power Station",
        "type": "Power",
        "lat": 28.2020,
        "lon": 76.6260,
        "health": 67,
        "risk": "High",
        "status": "Warning",
    },
    {
        "id": "H-301",
        "name": "District Hospital",
        "type": "Hospital",
        "lat": 28.1970,
        "lon": 76.6150,
        "health": 94,
        "risk": "Low",
        "status": "Operational",
    },
    {
        "id": "W-401",
        "name": "Water Treatment Plant",
        "type": "Water",
        "lat": 28.1905,
        "lon": 76.6285,
        "health": 88,
        "risk": "Low",
        "status": "Operational",
    },
]

SENSOR_STATE = {
    "airQuality": 452,
    "powerLoad": 36.7,
    "riverFlow": 1245,
    "temperature": 32.0,
    "humidity": 61.0,
    "bridgeVibration": 3.2,
    "waterLevel": 64.0,
}

connected_clients: set[WebSocket] = set()


def utc_now() -> str:
    return datetime.now(timezone.utc).isoformat()


def sensor_payload() -> dict[str, Any]:
    return {
        "timestamp": utc_now(),
        "airQuality": round(SENSOR_STATE["airQuality"], 1),
        "powerLoad": round(SENSOR_STATE["powerLoad"], 1),
        "riverFlow": round(SENSOR_STATE["riverFlow"], 1),
        "temperature": round(SENSOR_STATE["temperature"], 1),
        "humidity": round(SENSOR_STATE["humidity"], 1),
        "bridgeVibration": round(SENSOR_STATE["bridgeVibration"], 2),
        "waterLevel": round(SENSOR_STATE["waterLevel"], 1),
    }


def build_alerts() -> list[dict[str, Any]]:
    alerts = []

    if SENSOR_STATE["bridgeVibration"] >= 5:
        alerts.append({
            "id": "A-BRIDGE",
            "severity": "critical",
            "title": "Bridge vibration critical",
            "message": f"Bridge B-101 vibration is {SENSOR_STATE['bridgeVibration']:.2f} mm/s",
            "location": "City Bridge",
        })
    elif SENSOR_STATE["bridgeVibration"] >= 3:
        alerts.append({
            "id": "A-BRIDGE",
            "severity": "warning",
            "title": "Bridge vibration elevated",
            "message": f"Bridge B-101 vibration is {SENSOR_STATE['bridgeVibration']:.2f} mm/s",
            "location": "City Bridge",
        })

    if SENSOR_STATE["waterLevel"] >= 80:
        alerts.append({
            "id": "A-WATER",
            "severity": "critical",
            "title": "River water level critical",
            "message": f"Water level is {SENSOR_STATE['waterLevel']:.1f}%",
            "location": "River Monitoring Zone",
        })
    elif SENSOR_STATE["waterLevel"] >= 70:
        alerts.append({
            "id": "A-WATER",
            "severity": "warning",
            "title": "River water level rising",
            "message": f"Water level is {SENSOR_STATE['waterLevel']:.1f}%",
            "location": "River Monitoring Zone",
        })

    if SENSOR_STATE["powerLoad"] >= 45:
        alerts.append({
            "id": "A-POWER",
            "severity": "warning",
            "title": "Power load elevated",
            "message": f"Grid load is {SENSOR_STATE['powerLoad']:.1f} MW",
            "location": "North Power Station",
        })

    if not alerts:
        alerts.append({
            "id": "A-SYSTEM",
            "severity": "info",
            "title": "All monitored systems stable",
            "message": "No critical threshold has been exceeded.",
            "location": "Monitoring Center",
        })

    return alerts


@app.get("/")
def root():
    return {"name": "TwinVerse API", "status": "online"}


@app.get("/api/infrastructure")
def get_infrastructure():
    return INFRASTRUCTURE


@app.get("/api/sensors")
def get_sensors():
    return sensor_payload()


@app.get("/api/alerts")
def get_alerts():
    return build_alerts()


@app.get("/api/health")
def get_health():
    return {
        "overall": 87,
        "roads": 92,
        "bridges": 85,
        "buildings": 87,
        "power": 65,
        "water": 91,
    }


@app.get("/api/risk")
def get_risk():
    return {
        "overallRisk": "Moderate",
        "overallScore": 45.8,
        "flood": 54,
        "earthquake": 21,
        "fire": 31,
        "infrastructure": 38,
    }


@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    connected_clients.add(websocket)

    try:
        await websocket.send_json({
            "type": "initial",
            "sensors": sensor_payload(),
            "alerts": build_alerts(),
        })

        while True:
            await asyncio.sleep(2)

            # Simulate realistic sensor movement.
            SENSOR_STATE["temperature"] = max(
                20, min(45, SENSOR_STATE["temperature"] + random.uniform(-0.5, 0.5))
            )
            SENSOR_STATE["humidity"] = max(
                35, min(90, SENSOR_STATE["humidity"] + random.uniform(-1.5, 1.5))
            )
            SENSOR_STATE["airQuality"] = max(
                100, min(700, SENSOR_STATE["airQuality"] + random.uniform(-15, 15))
            )
            SENSOR_STATE["powerLoad"] = max(
                20, min(60, SENSOR_STATE["powerLoad"] + random.uniform(-1.5, 1.5))
            )
            SENSOR_STATE["riverFlow"] = max(
                700, min(1800, SENSOR_STATE["riverFlow"] + random.uniform(-25, 25))
            )
            SENSOR_STATE["bridgeVibration"] = max(
                1, min(7, SENSOR_STATE["bridgeVibration"] + random.uniform(-0.35, 0.45))
            )
            SENSOR_STATE["waterLevel"] = max(
                30, min(95, SENSOR_STATE["waterLevel"] + random.uniform(-1.5, 2.0))
            )

            message = {
                "type": "sensor_update",
                "sensors": sensor_payload(),
                "alerts": build_alerts(),
            }

            dead = []
            for client in connected_clients:
                try:
                    await client.send_json(message)
                except Exception:
                    dead.append(client)

            for client in dead:
                connected_clients.discard(client)

    except WebSocketDisconnect:
        connected_clients.discard(websocket)
    except Exception:
        connected_clients.discard(websocket)
