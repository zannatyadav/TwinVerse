import { useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Clock3,
  MapPin,
  ShieldAlert,
  Siren,
  X,
} from "lucide-react";

function AlertsPage({ alerts = [], infrastructure = [], onAssetSelect }) {
  const [filter, setFilter] = useState("all");
  const [acknowledged, setAcknowledged] = useState([]);

  const counts = useMemo(
    () => ({
      critical: alerts.filter((a) => a.severity === "critical").length,
      warning: alerts.filter((a) => a.severity === "warning").length,
      info: alerts.filter((a) => a.severity === "info").length,
    }),
    [alerts]
  );

  const filteredAlerts =
    filter === "all"
      ? alerts
      : alerts.filter((alert) => alert.severity === filter);

  const findAsset = (alert) => {
    return infrastructure.find(
      (asset) =>
        asset.name === alert.location ||
        alert.message?.includes(asset.id)
    );
  };

  const acknowledge = (id) => {
    setAcknowledged((prev) =>
      prev.includes(id) ? prev : [...prev, id]
    );
  };

  return (
    <div className="alerts-page">
      <div className="alerts-header">
        <div>
          <span className="eyebrow">COMMAND CENTER</span>
          <h2>Alert & Incident Management</h2>
          <p>
            Monitor infrastructure incidents and respond to live alerts.
          </p>
        </div>

        <div className="alert-live-status">
          <span className="live-dot online" />
          LIVE MONITORING
        </div>
      </div>

      <div className="alert-stat-grid">
        <button
          className={`alert-stat critical ${
            filter === "critical" ? "selected" : ""
          }`}
          onClick={() => setFilter("critical")}
        >
          <ShieldAlert size={22} />
          <div>
            <strong>{counts.critical}</strong>
            <span>Critical</span>
          </div>
        </button>

        <button
          className={`alert-stat warning ${
            filter === "warning" ? "selected" : ""
          }`}
          onClick={() => setFilter("warning")}
        >
          <AlertTriangle size={22} />
          <div>
            <strong>{counts.warning}</strong>
            <span>Warning</span>
          </div>
        </button>

        <button
          className={`alert-stat info ${
            filter === "info" ? "selected" : ""
          }`}
          onClick={() => setFilter("info")}
        >
          <Siren size={22} />
          <div>
            <strong>{counts.info}</strong>
            <span>Information</span>
          </div>
        </button>

        <button
          className={`alert-stat total ${
            filter === "all" ? "selected" : ""
          }`}
          onClick={() => setFilter("all")}
        >
          <Clock3 size={22} />
          <div>
            <strong>{alerts.length}</strong>
            <span>All Alerts</span>
          </div>
        </button>
      </div>

      <div className="alerts-toolbar">
        <div>
          Showing{" "}
          <strong>{filteredAlerts.length}</strong>{" "}
          {filter === "all" ? "active alerts" : `${filter} alerts`}
        </div>

        {filter !== "all" && (
          <button
            className="clear-filter"
            onClick={() => setFilter("all")}
          >
            <X size={14} />
            Clear filter
          </button>
        )}
      </div>

      <div className="incident-list">
        {filteredAlerts.length === 0 ? (
          <div className="no-alerts">
            <CheckCircle2 size={32} />
            <h3>No active alerts</h3>
            <p>All monitored systems are currently stable.</p>
          </div>
        ) : (
          filteredAlerts.map((alert) => {
            const asset = findAsset(alert);
            const isAcknowledged = acknowledged.includes(alert.id);

            return (
              <div
                className={`incident-card ${alert.severity} ${
                  isAcknowledged ? "acknowledged" : ""
                }`}
                key={alert.id}
              >
                <div className="incident-icon">
                  <AlertTriangle size={20} />
                </div>

                <div className="incident-content">
                  <div className="incident-top">
                    <span className={`severity-label ${alert.severity}`}>
                      {alert.severity.toUpperCase()}
                    </span>

                    {isAcknowledged && (
                      <span className="acknowledged-label">
                        <CheckCircle2 size={13} />
                        ACKNOWLEDGED
                      </span>
                    )}
                  </div>

                  <h3>{alert.title}</h3>

                  <p>{alert.message}</p>

                  <div className="incident-location">
                    <MapPin size={14} />
                    {alert.location}
                  </div>
                </div>

                <div className="incident-actions">
                  {asset && (
                    <button
                      className="secondary-btn"
                      onClick={() => onAssetSelect?.(asset)}
                    >
                      View Asset
                    </button>
                  )}

                  {!isAcknowledged && (
                    <button
                      className="primary-btn"
                      onClick={() => acknowledge(alert.id)}
                    >
                      <CheckCircle2 size={15} />
                      Acknowledge
                    </button>
                  )}

                  {isAcknowledged && (
                    <span className="acknowledged-time">
                      Response recorded
                    </span>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default AlertsPage;