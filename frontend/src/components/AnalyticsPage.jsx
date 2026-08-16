import { useMemo } from "react";
import {
  Activity,
  BarChart3,
  Droplets,
  Gauge,
  ShieldAlert,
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
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";

function AnalyticsPage({
  sensors,
  health,
  risk,
  infrastructure = [],
  chartData = [],
}) {
  const sensorHistory = useMemo(() => {
    if (chartData.length > 0) {
      return chartData;
    }

    return [
      { time: "10:00", value: sensors.temperature },
      { time: "10:10", value: sensors.temperature - 0.4 },
      { time: "10:20", value: sensors.temperature + 0.2 },
      { time: "10:30", value: sensors.temperature - 0.1 },
      { time: "10:40", value: sensors.temperature + 0.5 },
      { time: "10:50", value: sensors.temperature },
    ];
  }, [chartData, sensors.temperature]);

  const healthData = [
    { name: "Roads", value: health.roads },
    { name: "Bridges", value: health.bridges },
    { name: "Buildings", value: health.buildings },
    { name: "Power", value: health.power },
    { name: "Water", value: health.water },
  ];

  const riskData = [
    { name: "Flood", value: risk.flood },
    { name: "Earthquake", value: risk.earthquake },
    { name: "Fire", value: risk.fire },
    { name: "Infrastructure", value: risk.infrastructure },
  ];

  const averageHealth =
    infrastructure.length > 0
      ? Math.round(
          infrastructure.reduce((sum, asset) => sum + asset.health, 0) /
            infrastructure.length
        )
      : health.overall;

  return (
    <div className="analytics-page">
      <div className="analytics-header">
        <div>
          <span className="eyebrow">DIGITAL TWIN ANALYTICS</span>
          <h2>Infrastructure Analytics</h2>
          <p>
            Analyze live telemetry, infrastructure health and operational risk.
          </p>
        </div>

        <div className="analytics-live">
          <span className="live-dot online" />
          LIVE DATA
        </div>
      </div>

      <div className="analytics-summary">
        <div className="analytics-summary-card">
          <Gauge size={20} />
          <div>
            <span>Overall Health</span>
            <strong>{health.overall}%</strong>
          </div>
        </div>

        <div className="analytics-summary-card">
          <ShieldAlert size={20} />
          <div>
            <span>Risk Level</span>
            <strong>{risk.overallRisk}</strong>
          </div>
        </div>

        <div className="analytics-summary-card">
          <Activity size={20} />
          <div>
            <span>Assets Monitored</span>
            <strong>{infrastructure.length}</strong>
          </div>
        </div>

        <div className="analytics-summary-card">
          <BarChart3 size={20} />
          <div>
            <span>Asset Avg. Health</span>
            <strong>{averageHealth}%</strong>
          </div>
        </div>
      </div>

      <div className="analytics-grid">
        <div className="analytics-panel large">
          <div className="analytics-panel-header">
            <div>
              <span className="eyebrow">REAL-TIME TELEMETRY</span>
              <h3>Temperature Trend</h3>
            </div>
            <Thermometer size={19} />
          </div>

          <div className="analytics-chart">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={sensorHistory}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="value"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="analytics-panel">
          <div className="analytics-panel-header">
            <div>
              <span className="eyebrow">CURRENT TELEMETRY</span>
              <h3>Sensor Snapshot</h3>
            </div>
            <Activity size={19} />
          </div>

          <div className="telemetry-list">
            <div className="telemetry-item">
              <Thermometer size={17} />
              <span>Temperature</span>
              <strong>{sensors.temperature.toFixed(1)}°C</strong>
            </div>

            <div className="telemetry-item">
              <Zap size={17} />
              <span>Power Load</span>
              <strong>{sensors.powerLoad.toFixed(1)} MW</strong>
            </div>

            <div className="telemetry-item">
              <Waves size={17} />
              <span>River Flow</span>
              <strong>{Math.round(sensors.riverFlow)} m³/s</strong>
            </div>

            <div className="telemetry-item">
              <Droplets size={17} />
              <span>Water Level</span>
              <strong>{sensors.waterLevel.toFixed(1)}%</strong>
            </div>

            <div className="telemetry-item">
              <Activity size={17} />
              <span>Bridge Vibration</span>
              <strong>{sensors.bridgeVibration.toFixed(2)} mm/s</strong>
            </div>
          </div>
        </div>

        <div className="analytics-panel">
          <div className="analytics-panel-header">
            <div>
              <span className="eyebrow">INFRASTRUCTURE</span>
              <h3>Health Comparison</h3>
            </div>
            <Gauge size={19} />
          </div>

          <div className="analytics-chart medium">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={healthData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="value" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="analytics-panel">
          <div className="analytics-panel-header">
            <div>
              <span className="eyebrow">RISK ANALYSIS</span>
              <h3>Threat Distribution</h3>
            </div>
            <ShieldAlert size={19} />
          </div>

          <div className="risk-analytics-list">
            {riskData.map((item) => (
              <div className="risk-analytics-item" key={item.name}>
                <div>
                  <span>{item.name}</span>
                  <strong>{item.value}%</strong>
                </div>

                <div className="analytics-progress">
                  <span style={{ width: `${item.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="analytics-panel asset-analysis">
        <div className="analytics-panel-header">
          <div>
            <span className="eyebrow">ASSET ANALYSIS</span>
            <h3>Infrastructure Condition</h3>
          </div>
          <BarChart3 size={19} />
        </div>

        <div className="asset-analysis-grid">
          {infrastructure.map((asset) => (
            <div className="asset-analysis-card" key={asset.id}>
              <div className="asset-analysis-top">
                <div>
                  <strong>{asset.name}</strong>
                  <span>
                    {asset.type} • {asset.id}
                  </span>
                </div>

                <span
                  className={`asset-risk ${asset.risk.toLowerCase()}`}
                >
                  {asset.risk}
                </span>
              </div>

              <div className="asset-health-value">
                <span>Health</span>
                <strong>{asset.health}%</strong>
              </div>

              <div className="analytics-progress">
                <span style={{ width: `${asset.health}%` }} />
              </div>

              <div className="asset-status">
                <span>Status</span>
                <strong>{asset.status}</strong>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AnalyticsPage;