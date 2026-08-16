import {
  Activity,
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  Download,
  FileText,
  Gauge,
  ShieldAlert,
} from "lucide-react";

function ReportsPage({
  sensors,
  health,
  risk,
  alerts,
  infrastructure = [],
}) {
  const criticalCount = alerts.filter(
    (alert) => alert.severity === "critical"
  ).length;

  const warningCount = alerts.filter(
    (alert) => alert.severity === "warning"
  ).length;

  const generatedAt = new Date().toLocaleString();

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="reports-page">
      <div className="reports-header">
        <div>
          <span className="eyebrow">DIGITAL TWIN REPORTING</span>
          <h2>Infrastructure Reports</h2>
          <p>
            Generate a current operational summary of the TwinVerse monitoring
            system.
          </p>
        </div>

        <button className="primary-btn" onClick={handlePrint}>
          <Download size={15} />
          Export / Print Report
        </button>
      </div>

      <div className="report-meta">
        <div>
          <span>REPORT TYPE</span>
          <strong>Infrastructure Monitoring Report</strong>
        </div>

        <div>
          <span>LOCATION</span>
          <strong>City of Rewari • Haryana</strong>
        </div>

        <div>
          <span>GENERATED</span>
          <strong>{generatedAt}</strong>
        </div>

        <div>
          <span>DATA STATUS</span>
          <strong className="report-live">
            <span className="live-dot online" />
            LIVE
          </strong>
        </div>
      </div>

      <section className="report-summary-grid">
        <div className="report-summary-card">
          <Gauge size={20} />
          <div>
            <span>Overall Health</span>
            <strong>{health.overall}%</strong>
          </div>
        </div>

        <div className="report-summary-card">
          <ShieldAlert size={20} />
          <div>
            <span>Overall Risk</span>
            <strong>{risk.overallRisk}</strong>
          </div>
        </div>

        <div className="report-summary-card">
          <Activity size={20} />
          <div>
            <span>Assets Monitored</span>
            <strong>{infrastructure.length}</strong>
          </div>
        </div>

        <div className="report-summary-card">
          <AlertTriangle size={20} />
          <div>
            <span>Active Alerts</span>
            <strong>{alerts.length}</strong>
          </div>
        </div>
      </section>

      <div className="reports-grid">
        <section className="report-panel">
          <div className="report-panel-header">
            <div>
              <span className="eyebrow">SYSTEM HEALTH</span>
              <h3>Infrastructure Condition</h3>
            </div>
            <Gauge size={18} />
          </div>

          <div className="report-health-list">
            {[
              ["Roads", health.roads],
              ["Bridges", health.bridges],
              ["Buildings", health.buildings],
              ["Power", health.power],
              ["Water", health.water],
            ].map(([label, value]) => (
              <div className="report-health-item" key={label}>
                <div>
                  <span>{label}</span>
                  <strong>{value}%</strong>
                </div>

                <div className="report-progress">
                  <span style={{ width: `${value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="report-panel">
          <div className="report-panel-header">
            <div>
              <span className="eyebrow">RISK ASSESSMENT</span>
              <h3>Threat Profile</h3>
            </div>
            <ShieldAlert size={18} />
          </div>

          <div className="report-risk-overall">
            <span>Overall Risk</span>
            <strong className={risk.overallRisk.toLowerCase()}>
              {risk.overallRisk}
            </strong>
          </div>

          <div className="report-risk-list">
            {[
              ["Flood", risk.flood],
              ["Earthquake", risk.earthquake],
              ["Fire", risk.fire],
              ["Infrastructure", risk.infrastructure],
            ].map(([label, value]) => (
              <div className="report-risk-item" key={label}>
                <div>
                  <span>{label}</span>
                  <strong>{value}%</strong>
                </div>

                <div className="report-progress">
                  <span style={{ width: `${value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="report-panel">
        <div className="report-panel-header">
          <div>
            <span className="eyebrow">LIVE TELEMETRY</span>
            <h3>Sensor Snapshot</h3>
          </div>
          <Activity size={18} />
        </div>

        <div className="report-sensor-grid">
          <div>
            <span>Temperature</span>
            <strong>{sensors.temperature.toFixed(1)}°C</strong>
          </div>

          <div>
            <span>Humidity</span>
            <strong>{sensors.humidity.toFixed(1)}%</strong>
          </div>

          <div>
            <span>Air Quality</span>
            <strong>{Math.round(sensors.airQuality)} μg/m³</strong>
          </div>

          <div>
            <span>Power Load</span>
            <strong>{sensors.powerLoad.toFixed(1)} MW</strong>
          </div>

          <div>
            <span>River Flow</span>
            <strong>{Math.round(sensors.riverFlow)} m³/s</strong>
          </div>

          <div>
            <span>Water Level</span>
            <strong>{sensors.waterLevel.toFixed(1)}%</strong>
          </div>

          <div>
            <span>Bridge Vibration</span>
            <strong>{sensors.bridgeVibration.toFixed(2)} mm/s</strong>
          </div>
        </div>
      </section>

      <section className="report-panel">
        <div className="report-panel-header">
          <div>
            <span className="eyebrow">INCIDENT MONITORING</span>
            <h3>Alert Summary</h3>
          </div>
          <BarChart3 size={18} />
        </div>

        <div className="report-alert-summary">
          <div>
            <AlertTriangle size={17} />
            <span>Critical</span>
            <strong>{criticalCount}</strong>
          </div>

          <div>
            <AlertTriangle size={17} />
            <span>Warnings</span>
            <strong>{warningCount}</strong>
          </div>

          <div>
            <CheckCircle2 size={17} />
            <span>Monitored</span>
            <strong>{alerts.length}</strong>
          </div>
        </div>

        {alerts.length > 0 && (
          <div className="report-alert-table">
            {alerts.map((alert) => (
              <div className="report-alert-row" key={alert.id}>
                <div>
                  <strong>{alert.title}</strong>
                  <span>{alert.message}</span>
                </div>

                <span className={`report-severity ${alert.severity}`}>
                  {alert.severity}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="report-panel">
        <div className="report-panel-header">
          <div>
            <span className="eyebrow">ASSET REGISTER</span>
            <h3>Infrastructure Assets</h3>
          </div>
          <FileText size={18} />
        </div>

        <div className="report-assets-table">
          <div className="report-assets-heading">
            <span>ID</span>
            <span>Asset</span>
            <span>Type</span>
            <span>Health</span>
            <span>Risk</span>
            <span>Status</span>
          </div>

          {infrastructure.map((asset) => (
            <div className="report-assets-row" key={asset.id}>
              <span>{asset.id}</span>
              <strong>{asset.name}</strong>
              <span>{asset.type}</span>
              <strong>{asset.health}%</strong>
              <span className={`report-risk-tag ${asset.risk.toLowerCase()}`}>
                {asset.risk}
              </span>
              <span>{asset.status}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="report-footer">
        <span>TwinVerse MVP v1.0</span>
        <span>National Critical Infrastructure Digital Twin Platform</span>
        <span>Generated {generatedAt}</span>
      </div>
    </div>
  );
}

export default ReportsPage;