import { useState } from "react";
import {
  Settings,
  Map,
  Bell,
  Radio,
  CloudRain,
  RotateCcw,
  Wifi,
  ShieldCheck,
} from "lucide-react";

export default function SettingsPage({ connected }) {
  const [notifications, setNotifications] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [floodSimulation, setFloodSimulation] = useState(false);
  const [mapLabels, setMapLabels] = useState(true);
  const [mapMode, setMapMode] = useState("3D");

  function resetSettings() {
    setNotifications(true);
    setAutoRefresh(true);
    setFloodSimulation(false);
    setMapLabels(true);
    setMapMode("3D");
  }

  return (
    <div className="settings-page">

      <div className="settings-header">
        <div>
          <span className="eyebrow">SYSTEM CONFIGURATION</span>
          <h1>TwinVerse Settings</h1>
          <p>
            Configure monitoring, map visualization and system preferences.
          </p>
        </div>

        <div className="settings-status">
          <Wifi size={16} />
          <span>{connected ? "System Connected" : "Disconnected"}</span>
          <span
            className={`settings-status-dot ${
              connected ? "online" : ""
            }`}
          />
        </div>
      </div>

      <div className="settings-grid">

        {/* MAP SETTINGS */}
        <section className="settings-card">
          <div className="settings-card-header">
            <div className="settings-icon">
              <Map size={18} />
            </div>
            <div>
              <h2>Map Visualization</h2>
              <p>Configure the digital twin map.</p>
            </div>
          </div>

          <div className="setting-row">
            <div>
              <strong>Map Mode</strong>
              <span>Default visualization mode</span>
            </div>

            <select
              value={mapMode}
              onChange={(e) => setMapMode(e.target.value)}
            >
              <option value="3D">3D Globe</option>
              <option value="2D">2D Map</option>
            </select>
          </div>

          <div className="setting-row">
            <div>
              <strong>Infrastructure Labels</strong>
              <span>Show asset names and health values</span>
            </div>

            <button
              className={`toggle ${mapLabels ? "on" : ""}`}
              onClick={() => setMapLabels((v) => !v)}
            >
              <span />
            </button>
          </div>
        </section>

        {/* ALERT SETTINGS */}
        <section className="settings-card">
          <div className="settings-card-header">
            <div className="settings-icon">
              <Bell size={18} />
            </div>
            <div>
              <h2>Alert Management</h2>
              <p>Control incident notification behavior.</p>
            </div>
          </div>

          <div className="setting-row">
            <div>
              <strong>Alert Notifications</strong>
              <span>Receive critical infrastructure alerts</span>
            </div>

            <button
              className={`toggle ${notifications ? "on" : ""}`}
              onClick={() => setNotifications((v) => !v)}
            >
              <span />
            </button>
          </div>
        </section>

        {/* SENSOR SETTINGS */}
        <section className="settings-card">
          <div className="settings-card-header">
            <div className="settings-icon">
              <Radio size={18} />
            </div>
            <div>
              <h2>Sensor Telemetry</h2>
              <p>Configure live IoT data behavior.</p>
            </div>
          </div>

          <div className="setting-row">
            <div>
              <strong>Automatic Refresh</strong>
              <span>Update sensor telemetry continuously</span>
            </div>

            <button
              className={`toggle ${autoRefresh ? "on" : ""}`}
              onClick={() => setAutoRefresh((v) => !v)}
            >
              <span />
            </button>
          </div>

          <div className="setting-info">
            <span>WebSocket connection</span>
            <strong className={connected ? "connected" : "disconnected"}>
              {connected ? "LIVE" : "OFFLINE"}
            </strong>
          </div>
        </section>

        {/* FLOOD SETTINGS */}
        <section className="settings-card">
          <div className="settings-card-header">
            <div className="settings-icon">
              <CloudRain size={18} />
            </div>
            <div>
              <h2>Simulation</h2>
              <p>Configure environmental simulations.</p>
            </div>
          </div>

          <div className="setting-row">
            <div>
              <strong>Flood Simulation</strong>
              <span>Enable flood-risk visualization by default</span>
            </div>

            <button
              className={`toggle ${floodSimulation ? "on" : ""}`}
              onClick={() => setFloodSimulation((v) => !v)}
            >
              <span />
            </button>
          </div>
        </section>

        {/* SYSTEM STATUS */}
        <section className="settings-card system-card">
          <div className="settings-card-header">
            <div className="settings-icon">
              <ShieldCheck size={18} />
            </div>
            <div>
              <h2>System Status</h2>
              <p>Current TwinVerse platform state.</p>
            </div>
          </div>

          <div className="system-status-list">
            <div>
              <span>Backend API</span>
              <strong className="connected">ONLINE</strong>
            </div>

            <div>
              <span>Live Sensor Stream</span>
              <strong className={connected ? "connected" : "disconnected"}>
                {connected ? "CONNECTED" : "OFFLINE"}
              </strong>
            </div>

            <div>
              <span>Digital Twin Engine</span>
              <strong className="connected">ACTIVE</strong>
            </div>

            <div>
              <span>Platform Version</span>
              <strong>MVP v1.0</strong>
            </div>
          </div>
        </section>

      </div>

      <div className="settings-footer">
        <button className="reset-settings" onClick={resetSettings}>
          <RotateCcw size={15} />
          Reset Settings
        </button>

        <span>
          Settings are stored for the current dashboard session.
        </span>
      </div>

    </div>
  );
}