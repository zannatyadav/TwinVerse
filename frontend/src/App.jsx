import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bell,
  Building2,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  CloudRain,
  Cpu,
  Database,
  FileText,
  Gauge,
  Layers3,
  Map,
  Menu,
  Radio,
  Settings,
  ShieldAlert,
  SlidersHorizontal,
  Thermometer,
  Waves,
  Zap,
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { api, createWebSocket } from "./api";
import MapView from "./components/MapView";
import SensorsPage from "./components/SensorsPage";
import InfrastructurePage from "./components/InfrastructurePage";
import AlertsPage from "./components/AlertsPage";
import AnalyticsPage from "./components/AnalyticsPage";
import ReportsPage from "./components/ReportsPage";
import LayersPage from "./components/LayersPage";
import SettingsPage from "./components/SettingsPage";
const initialSensors = {
  airQuality: 452,
  powerLoad: 36.7,
  riverFlow: 1245,
  temperature: 32,
  humidity: 61,
  bridgeVibration: 3.2,
  waterLevel: 64,
};

const trendSeed = Array.from({ length: 12 }, (_, i) => ({
  time: `${String(10 + Math.floor(i / 2)).padStart(2, "0")}:${i % 2 ? "30" : "00"}`,
  value: 30 + Math.sin(i / 2) * 4 + i * 0.25,
}));

function App() {
  const [sensors, setSensors] = useState(initialSensors);
  const [alerts, setAlerts] = useState([]);
  const [infrastructure, setInfrastructure] = useState([]);
  const [health, setHealth] = useState({
    overall: 87,
    roads: 92,
    bridges: 85,
    buildings: 87,
    power: 65,
    water: 91,
  });
    const [risk, setRisk] = useState({
    overallRisk: "Moderate",
    overallScore: 45.8,
    flood: 54,
    earthquake: 21,
    fire: 31,
    infrastructure: 38,
  });
  const [activePage, setActivePage] = useState("Overview");
  const [layers, setLayers] = useState({
    buildings: true,
    roads: true,
    bridges: true,
    sensors: true,
    flood: false,
    power: false,
    water: false,
  });
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [floodMode, setFloodMode] = useState(false);
  const [connected, setConnected] = useState(false);
  const [chartData, setChartData] = useState(trendSeed);
  const [timeValue, setTimeValue] = useState(68);

  useEffect(() => {
    async function loadInitial() {
      try {
        const [infraRes, alertRes, healthRes, riskRes] = await Promise.all([
          api.get("/api/infrastructure"),
          api.get("/api/alerts"),
          api.get("/api/health"),
          api.get("/api/risk"),
]);
        setInfrastructure(infraRes.data);
        setAlerts(alertRes.data);
        setHealth(healthRes.data);
        setRisk(riskRes.data);
      } catch (error) {
        console.error("Backend is not available yet:", error);
      }
    }

    loadInitial();

    const ws = createWebSocket();

    ws.onopen = () => setConnected(true);
    ws.onclose = () => setConnected(false);

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.sensors) {
        setSensors(data.sensors);
        setChartData((prev) => [
          ...prev.slice(-11),
          {
            time: new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
            value: data.sensors.temperature,
          },
        ]);
      }
      if (data.alerts) setAlerts(data.alerts);
    };

    return () => ws.close();
  }, []);

  const criticalCount = alerts.filter((a) => a.severity === "critical").length;
  const warningCount = alerts.filter((a) => a.severity === "warning").length;

  const navItems = [
    { name: "Overview", icon: Gauge },
    { name: "Infrastructure", icon: Building2 },
    { name: "Layers", icon: Layers3 },
    { name: "Sensors", icon: Radio },
    { name: "Alerts", icon: Bell },
    { name: "Analytics", icon: BarChart3 },
    { name: "Reports", icon: FileText },
  ];

  const pageTitle = useMemo(() => {
    if (activePage === "Overview") return "National Monitoring Center";
    return activePage;
  }, [activePage]);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">
            <Cpu size={20} />
          </div>
          <div>
            <div className="brand-name">TwinVerse <span>4D GIS</span></div>
            <div className="brand-sub">National Critical Infrastructure Digital Twin Platform</div>
          </div>
        </div>

        <div className="topbar-center">
          <span className={`live-dot ${connected ? "online" : ""}`} />
          <span>{connected ? "LIVE" : "CONNECTING"}</span>
          <span className="separator">•</span>
          <span>{new Date().toLocaleTimeString()}</span>
        </div>

        <div className="top-actions">
          <div className="status-pill">
            <Database size={14} />
            System
            <span className="ok">Operational</span>
          </div>
          <div className="user-badge">AN</div>
        </div>
      </header>

      <div className="body">
        <aside className="sidebar">
          <div className="sidebar-label">COMMAND CENTER</div>

          {navItems.map(({ name, icon: Icon }) => (
            <button
              key={name}
              className={`nav-item ${activePage === name ? "active" : ""}`}
              onClick={() => setActivePage(name)}
            >
              <Icon size={17} />
              <span>{name}</span>
            </button>
          ))}

          <div className="sidebar-divider" />

          <div className="sidebar-label">SYSTEM</div>

          <button
  className={`nav-item ${activePage === "Settings" ? "active" : ""}`}
  onClick={() => setActivePage("Settings")}
>
  <Settings size={17} />
  <span>Settings</span>
</button>

          <div className="sidebar-footer">
            <div className="mini-system">
              <CircleDot size={14} />
              <span>Data stream</span>
              <strong>{connected ? "LIVE" : "OFFLINE"}</strong>
            </div>
            <div className="version">TwinVerse MVP v1.0</div>
          </div>
        </aside>

        <main className="main">
          <div className="page-head">
            <div>
              <div className="eyebrow">CITY OF REWARI • HARYANA</div>
              <h1>{pageTitle}</h1>
            </div>

            <div className="head-actions">
              <button className="ghost-btn">
                <Map size={15} /> 3D
              </button>
              <button
                className={`primary-btn ${floodMode ? "danger-btn" : ""}`}
                onClick={() => setFloodMode((v) => !v)}
              >
                <CloudRain size={15} />
                {floodMode ? "Exit Flood Simulation" : "Flood Simulation"}
              </button>
            </div>
          </div>

          <section className="dashboard-grid">
            <div className="map-card">
              <MapView
                infrastructure={infrastructure}
                layers={layers}
                floodMode={floodMode}
                onAssetSelect={setSelectedAsset}
              />

              <div className="map-toolbar">
                <button title="Layers"><Layers3 size={15} /></button>
                <button title="Map"><Map size={15} /></button>
                <button title="Controls"><SlidersHorizontal size={15} /></button>
              </div>

              <div className="map-legend">
                <span><i className="legend green" /> Normal</span>
                <span><i className="legend amber" /> Warning</span>
                <span><i className="legend red" /> Critical</span>
              </div>

              <div className="map-overlay">
                <div className="overlay-title">
                  <span>INFRASTRUCTURE ALERT</span>
                  <span className="severity-tag">MONITOR</span>
                </div>
                <strong>
                  {criticalCount > 0
                    ? "Critical infrastructure requires attention"
                    : "Infrastructure stable"}
                </strong>
                <small>
                  {warningCount} warning • {criticalCount} critical
                </small>
              </div>
            </div>

            <aside className="right-panel">
              <div className="panel-title-row">
                <div>
                  <span className="eyebrow">LIVE MONITORING</span>
                  <h2>Sensor telemetry</h2>
                </div>
                <Activity size={18} className="muted-icon" />
              </div>

              <MetricCard
                icon={<Thermometer size={16} />}
                label="Temperature"
                value={sensors.temperature.toFixed(1)}
                unit="°C"
                status="Normal"
                chart={chartData}
              />

              <MetricCard
                icon={<Zap size={16} />}
                label="Power Load"
                value={sensors.powerLoad.toFixed(1)}
                unit="MW"
                status={sensors.powerLoad > 45 ? "Elevated" : "Normal"}
                chart={chartData.map((d, i) => ({ ...d, value: d.value + i }))}
              />

              <MetricCard
                icon={<Waves size={16} />}
                label="River Flow"
                value={Math.round(sensors.riverFlow).toLocaleString()}
                unit="m³/s"
                status={sensors.riverFlow > 1500 ? "High" : "Normal"}
                chart={chartData.map((d, i) => ({ ...d, value: d.value * 20 + i * 3 }))}
              />

              {selectedAsset && (
                <div className="asset-detail">
                  <div className="panel-title-row">
                    <div>
                      <span className="eyebrow">SELECTED ASSET</span>
                      <h2>{selectedAsset.name}</h2>
                    </div>
                    <button className="icon-btn" onClick={() => setSelectedAsset(null)}>×</button>
                  </div>
                  <div className="detail-row"><span>Type</span><strong>{selectedAsset.type}</strong></div>
                  <div className="detail-row"><span>Health</span><strong>{selectedAsset.health}%</strong></div>
                  <div className="detail-row"><span>Risk</span><strong className={`risk-${selectedAsset.risk.toLowerCase()}`}>{selectedAsset.risk}</strong></div>
                  <div className="health-bar"><span style={{ width: `${selectedAsset.health}%` }} /></div>
                </div>
              )}
            </aside>
          </section>

          <section className="bottom-grid">
            <div className="panel health-panel">
              <div className="panel-title-row">
                <div>
                  <span className="eyebrow">INFRASTRUCTURE HEALTH</span>
                  <h2>Overall condition</h2>
                </div>
                <ShieldAlert size={18} className="muted-icon" />
              </div>

              <div className="health-content">
                <div className="health-ring">
                  <div>
                    <strong>{health.overall}%</strong>
                    <span>Overall health</span>
                  </div>
                </div>

                <div className="health-list">
                  {[
                    ["Roads", health.roads],
                    ["Bridges", health.bridges],
                    ["Buildings", health.buildings],
                    ["Power", health.power],
                    ["Water", health.water],
                  ].map(([label, value]) => (
                    <div className="health-item" key={label}>
                      <div><span>{label}</span><strong>{value}%</strong></div>
                      <div className="progress"><span style={{ width: `${value}%` }} /></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="panel alerts-panel">
              <div className="panel-title-row">
                <div>
                  <span className="eyebrow">ALERT SUMMARY</span>
                  <h2>Active incidents</h2>
                </div>
                <span className="alert-count">{alerts.length}</span>
              </div>

              <div className="alert-list">
                {alerts.map((alert) => (
                  <div className={`alert-item ${alert.severity}`} key={alert.id}>
                    <AlertTriangle size={15} />
                    <div>
                      <strong>{alert.title}</strong>
                      <span>{alert.message}</span>
                    </div>
                    <small>{alert.location}</small>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel environment-panel">
              <div className="panel-title-row">
                <div>
                  <span className="eyebrow">WEATHER & ENVIRONMENT</span>
                  <h2>Current conditions</h2>
                </div>
                <CloudRain size={18} className="muted-icon" />
              </div>

              <div className="weather-main">
                <div className="weather-temp">{sensors.temperature.toFixed(0)}°C</div>
                <div>
                  <strong>Partly cloudy</strong>
                  <span>Humidity {sensors.humidity.toFixed(0)}%</span>
                </div>
              </div>

              <div className="environment-stats">
                <div><span>Air quality</span><strong>{Math.round(sensors.airQuality)} μg/m³</strong></div>
                <div><span>Water level</span><strong>{sensors.waterLevel.toFixed(0)}%</strong></div>
                <div><span>Bridge vibration</span><strong>{sensors.bridgeVibration.toFixed(2)} mm/s</strong></div>
              </div>
            </div>
            <div className="panel risk-panel">
  <div className="panel-title-row">
    <div>
      <span className="eyebrow">RISK INTELLIGENCE</span>
      <h2>Threat assessment</h2>
    </div>
    <ShieldAlert size={18} className="muted-icon" />
  </div>

  <div className="risk-overview">
    <div className="risk-score">
      <strong>{risk.overallScore.toFixed(1)}</strong>
      <span>Risk score</span>
    </div>

    <div className={`risk-badge ${risk.overallRisk.toLowerCase()}`}>
      {risk.overallRisk}
    </div>
  </div>

  <div className="risk-list">
    <div className="risk-item">
      <div>
        <span>Flood</span>
        <strong>{risk.flood}%</strong>
      </div>
      <div className="progress">
        <span style={{ width: `${risk.flood}%` }} />
      </div>
    </div>

    <div className="risk-item">
      <div>
        <span>Earthquake</span>
        <strong>{risk.earthquake}%</strong>
      </div>
      <div className="progress">
        <span style={{ width: `${risk.earthquake}%` }} />
      </div>
    </div>

    <div className="risk-item">
      <div>
        <span>Fire</span>
        <strong>{risk.fire}%</strong>
      </div>
      <div className="progress">
        <span style={{ width: `${risk.fire}%` }} />
      </div>
    </div>

    <div className="risk-item">
      <div>
        <span>Infrastructure</span>
        <strong>{risk.infrastructure}%</strong>
      </div>
      <div className="progress">
        <span style={{ width: `${risk.infrastructure}%` }} />
      </div>
    </div>
  </div>
</div>
          </section>

          <section className="timeline-panel">
            <div>
              <span className="eyebrow">4D DIGITAL TWIN</span>
              <strong>Historical → Current → Forecast</strong>
            </div>
            <button className="timeline-control"><ChevronLeft size={15} /></button>
            <input
              type="range"
              min="0"
              max="100"
              value={timeValue}
              onChange={(e) => setTimeValue(e.target.value)}
            />
            <button className="timeline-control"><ChevronRight size={15} /></button>
            <div className="timeline-date">
              08 AUG 2026 <span>14:{String(Math.round(timeValue / 2)).padStart(2, "0")}</span>
            </div>
          </section>

{activePage === "Infrastructure" && (
  <InfrastructurePage infrastructure={infrastructure} />
)}

{activePage === "Sensors" && (
  <SensorsPage
    sensors={sensors}
    connected={connected}
  />
)}
{activePage === "Alerts" && (
  <AlertsPage
    alerts={alerts}
    infrastructure={infrastructure}
    onAssetSelect={setSelectedAsset}
  />
)}
{activePage === "Analytics" && (
  <AnalyticsPage
    sensors={sensors}
    health={health}
    risk={risk}
    infrastructure={infrastructure}
    chartData={chartData}
  />
)}
{activePage === "Reports" && (
  <ReportsPage
    sensors={sensors}
    health={health}
    risk={risk}
    alerts={alerts}
    infrastructure={infrastructure}
  />
)}
{activePage === "Layers" && (
  <LayersPage
    layers={layers}
    setLayers={setLayers}
  />
)}
{activePage === "Settings" && (
  <SettingsPage connected={connected} />
)}

{activePage !== "Overview" &&
activePage !== "Sensors" &&
activePage !== "Alerts" &&
activePage !== "Analytics" &&
activePage !== "Reports" &&
activePage !== "Layers" &&
activePage !== "Settings" && (
  <div className="page-placeholder">
    <Menu size={18} />
    <h2>{activePage} module</h2>
    <p>
      The navigation is wired. This module is the next expansion point
      for the TwinVerse MVP.
    </p>
  </div>
)}
        </main>
      </div>
    </div>
  );
}

function MetricCard({ icon, label, value, unit, status, chart }) {
  return (
    <div className="metric-card">
      <div className="metric-head">
        <div className="metric-label">
          <span className="metric-icon">{icon}</span>
          {label}
        </div>
        <span className={`metric-status ${status.toLowerCase()}`}>{status}</span>
      </div>

      <div className="metric-value">
        {value} <small>{unit}</small>
      </div>

      <div className="mini-chart">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chart}>
            <XAxis dataKey="time" hide />
            <YAxis hide domain={["auto", "auto"]} />
            <Tooltip
              contentStyle={{
                background: "#0a1118",
                border: "1px solid #1f3444",
                borderRadius: 8,
                color: "#fff",
              }}
            />
            <Line type="monotone" dataKey="value" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default App;
