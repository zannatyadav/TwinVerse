import { useEffect, useState } from "react";
import {
  Activity,
  Droplets,
  Gauge,
  Thermometer,
  Waves,
  Wind,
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

function SensorsPage({ sensors, connected }) {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    if (!sensors) return;

    const point = {
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }),
      temperature: sensors.temperature,
      humidity: sensors.humidity,
      airQuality: sensors.airQuality,
      powerLoad: sensors.powerLoad,
      riverFlow: sensors.riverFlow,
      bridgeVibration: sensors.bridgeVibration,
      waterLevel: sensors.waterLevel,
    };

    setHistory((prev) => [...prev.slice(-19), point]);
  }, [sensors]);

  if (!sensors) {
    return (
      <div className="sensors-page">
        <div className="page-loading">
          <Activity size={22} />
          <h2>Loading sensor telemetry...</h2>
        </div>
      </div>
    );
  }

  const sensorCards = [
    {
      key: "temperature",
      label: "Temperature",
      value: sensors.temperature.toFixed(1),
      unit: "°C",
      icon: Thermometer,
      status: "Normal",
      description: "Ambient temperature",
    },
    {
      key: "humidity",
      label: "Humidity",
      value: sensors.humidity.toFixed(1),
      unit: "%",
      icon: Droplets,
      status: sensors.humidity > 80 ? "Elevated" : "Normal",
      description: "Relative humidity",
    },
    {
      key: "airQuality",
      label: "Air Quality",
      value: Math.round(sensors.airQuality).toLocaleString(),
      unit: "μg/m³",
      icon: Wind,
      status: sensors.airQuality > 500 ? "Critical" : sensors.airQuality > 300 ? "Elevated" : "Normal",
      description: "Air quality index",
    },
    {
      key: "powerLoad",
      label: "Power Load",
      value: sensors.powerLoad.toFixed(1),
      unit: "MW",
      icon: Zap,
      status: sensors.powerLoad > 50 ? "Critical" : sensors.powerLoad > 45 ? "Elevated" : "Normal",
      description: "Grid power demand",
    },
    {
      key: "riverFlow",
      label: "River Flow",
      value: Math.round(sensors.riverFlow).toLocaleString(),
      unit: "m³/s",
      icon: Waves,
      status: sensors.riverFlow > 1650 ? "Critical" : sensors.riverFlow > 1500 ? "Elevated" : "Normal",
      description: "River discharge",
    },
    {
      key: "waterLevel",
      label: "Water Level",
      value: sensors.waterLevel.toFixed(1),
      unit: "%",
      icon: Gauge,
      status: sensors.waterLevel >= 80 ? "Critical" : sensors.waterLevel >= 70 ? "Elevated" : "Normal",
      description: "River water level",
    },
    {
      key: "bridgeVibration",
      label: "Bridge Vibration",
      value: sensors.bridgeVibration.toFixed(2),
      unit: "mm/s",
      icon: Activity,
      status:
        sensors.bridgeVibration >= 5
          ? "Critical"
          : sensors.bridgeVibration >= 3
          ? "Elevated"
          : "Normal",
      description: "B-101 structural vibration",
    },
  ];

  return (
    <div className="sensors-page">

      {/* PAGE HEADER */}
      <div className="module-header">
        <div>
          <div className="eyebrow">LIVE SENSOR NETWORK</div>
          <h1>Sensor Monitoring</h1>
          <p>
            Real-time telemetry from the TwinVerse infrastructure monitoring
            network.
          </p>
        </div>

        <div className={`connection-status ${connected ? "connected" : "offline"}`}>
          <span className="connection-dot" />
          {connected ? "LIVE DATA STREAM" : "OFFLINE"}
        </div>
      </div>

      {/* SENSOR SUMMARY */}
      <div className="sensor-summary">
        <div>
          <span>Total Sensors</span>
          <strong>7</strong>
        </div>

        <div>
          <span>Data Stream</span>
          <strong>{connected ? "Active" : "Offline"}</strong>
        </div>

        <div>
          <span>Update Interval</span>
          <strong>2 sec</strong>
        </div>

        <div>
          <span>Monitoring Region</span>
          <strong>Rewari</strong>
        </div>
      </div>

      {/* SENSOR CARDS */}
      <div className="sensor-grid">
        {sensorCards.map((sensor) => {
          const Icon = sensor.icon;

          return (
            <div className="sensor-card" key={sensor.key}>

              <div className="sensor-card-header">
                <div className="sensor-icon">
                  <Icon size={19} />
                </div>

                <span
                  className={`sensor-status ${sensor.status
                    .toLowerCase()
                    .replace(" ", "-")}`}
                >
                  {sensor.status}
                </span>
              </div>

              <div className="sensor-label">
                {sensor.label}
              </div>

              <div className="sensor-value">
                {sensor.value}
                <small>{sensor.unit}</small>
              </div>

              <div className="sensor-description">
                {sensor.description}
              </div>

            </div>
          );
        })}
      </div>

      {/* LIVE CHARTS */}
      <div className="sensor-charts">

        {/* TEMPERATURE */}
        <div className="panel sensor-chart-panel">
          <div className="panel-title-row">
            <div>
              <span className="eyebrow">TELEMETRY</span>
              <h2>Temperature History</h2>
            </div>

            <Thermometer size={18} className="muted-icon" />
          </div>

          <div className="large-chart">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={history}>
                <XAxis dataKey="time" hide />
                <YAxis hide />
                <Tooltip
                  contentStyle={{
                    background: "#0a1118",
                    border: "1px solid #1f3444",
                    borderRadius: 8,
                    color: "#fff",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="temperature"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-current-value">
            Current: <strong>{sensors.temperature.toFixed(1)} °C</strong>
          </div>
        </div>

        {/* POWER */}
        <div className="panel sensor-chart-panel">
          <div className="panel-title-row">
            <div>
              <span className="eyebrow">TELEMETRY</span>
              <h2>Power Load History</h2>
            </div>

            <Zap size={18} className="muted-icon" />
          </div>

          <div className="large-chart">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={history}>
                <XAxis dataKey="time" hide />
                <YAxis hide />
                <Tooltip
                  contentStyle={{
                    background: "#0a1118",
                    border: "1px solid #1f3444",
                    borderRadius: 8,
                    color: "#fff",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="powerLoad"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-current-value">
            Current: <strong>{sensors.powerLoad.toFixed(1)} MW</strong>
          </div>
        </div>

        {/* WATER LEVEL */}
        <div className="panel sensor-chart-panel">
          <div className="panel-title-row">
            <div>
              <span className="eyebrow">TELEMETRY</span>
              <h2>Water Level History</h2>
            </div>

            <Waves size={18} className="muted-icon" />
          </div>

          <div className="large-chart">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={history}>
                <XAxis dataKey="time" hide />
                <YAxis hide />
                <Tooltip
                  contentStyle={{
                    background: "#0a1118",
                    border: "1px solid #1f3444",
                    borderRadius: 8,
                    color: "#fff",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="waterLevel"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-current-value">
            Current: <strong>{sensors.waterLevel.toFixed(1)}%</strong>
          </div>
        </div>

        {/* BRIDGE VIBRATION */}
        <div className="panel sensor-chart-panel">
          <div className="panel-title-row">
            <div>
              <span className="eyebrow">STRUCTURAL MONITORING</span>
              <h2>Bridge Vibration</h2>
            </div>

            <Activity size={18} className="muted-icon" />
          </div>

          <div className="large-chart">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={history}>
                <XAxis dataKey="time" hide />
                <YAxis hide />
                <Tooltip
                  contentStyle={{
                    background: "#0a1118",
                    border: "1px solid #1f3444",
                    borderRadius: 8,
                    color: "#fff",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="bridgeVibration"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-current-value">
            Current:{" "}
            <strong>
              {sensors.bridgeVibration.toFixed(2)} mm/s
            </strong>
          </div>
        </div>

      </div>

    </div>
  );
}

export default SensorsPage;