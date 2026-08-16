import axios from "axios";

export const API_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export const api = axios.create({
  baseURL: API_URL,
  timeout: 5000,
});

// Infrastructure
export async function getInfrastructure() {
  const response = await api.get("/api/infrastructure");
  return response.data;
}

// Sensors
export async function getSensors() {
  const response = await api.get("/api/sensors");
  return response.data;
}

// Alerts
export async function getAlerts() {
  const response = await api.get("/api/alerts");
  return response.data;
}

// System health
export async function getHealth() {
  const response = await api.get("/api/health");
  return response.data;
}

// Risk
export async function getRisk() {
  const response = await api.get("/api/risk");
  return response.data;
}

// WebSocket
export function createWebSocket() {
  const wsBase = API_URL.replace(/^http/, "ws");
  return new WebSocket(`${wsBase}/ws`);
}