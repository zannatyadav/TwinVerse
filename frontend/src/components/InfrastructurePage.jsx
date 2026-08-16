import { useMemo, useState } from "react";
import {
  Building2,
  Search,
  MapPin,
  ShieldAlert,
  Activity,
  X,
} from "lucide-react";

function InfrastructurePage({ infrastructure = [] }) {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const filteredInfrastructure = useMemo(() => {
    const query = search.toLowerCase().trim();

    if (!query) return infrastructure;

    return infrastructure.filter(
      (asset) =>
        asset.id?.toLowerCase().includes(query) ||
        asset.name?.toLowerCase().includes(query) ||
        asset.type?.toLowerCase().includes(query) ||
        asset.risk?.toLowerCase().includes(query) ||
        asset.status?.toLowerCase().includes(query)
    );
  }, [infrastructure, search]);

  const total = infrastructure.length;

  const operational = infrastructure.filter(
    (asset) => asset.status === "Operational"
  ).length;

  const warning = infrastructure.filter(
    (asset) => asset.status === "Warning"
  ).length;

  const critical = infrastructure.filter(
    (asset) => asset.status === "Critical"
  ).length;

  return (
    <div className="infrastructure-page">
      {/* Header */}
      <div className="module-header">
        <div>
          <span className="eyebrow">ASSET MANAGEMENT</span>
          <h2>Infrastructure Management</h2>
          <p>
            Monitor and inspect national critical infrastructure assets.
          </p>
        </div>

        <div className="module-icon">
          <Building2 size={24} />
        </div>
      </div>

      {/* Summary Cards */}
      <div className="infra-summary">
        <div className="infra-stat">
          <span>Total Assets</span>
          <strong>{total}</strong>
          <small>Monitored infrastructure</small>
        </div>

        <div className="infra-stat">
          <span>Operational</span>
          <strong>{operational}</strong>
          <small>Assets functioning normally</small>
        </div>

        <div className="infra-stat warning">
          <span>Warning</span>
          <strong>{warning}</strong>
          <small>Require monitoring</small>
        </div>

        <div className="infra-stat critical">
          <span>Critical</span>
          <strong>{critical}</strong>
          <small>Immediate attention</small>
        </div>
      </div>

      {/* Search */}
      <div className="infra-toolbar">
        <div className="search-box">
          <Search size={17} />
          <input
            type="text"
            placeholder="Search infrastructure..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {search && (
            <button onClick={() => setSearch("")}>
              <X size={15} />
            </button>
          )}
        </div>

        <div className="result-count">
          {filteredInfrastructure.length} asset
          {filteredInfrastructure.length !== 1 ? "s" : ""}
        </div>
      </div>

      {/* Infrastructure Table */}
      <div className="infra-table-panel">
        <div className="table-header">
          <div>Asset</div>
          <div>Type</div>
          <div>Status</div>
          <div>Health</div>
          <div>Risk</div>
          <div>Location</div>
        </div>

        {filteredInfrastructure.length === 0 ? (
          <div className="empty-state">
            <Building2 size={30} />
            <h3>No infrastructure found</h3>
            <p>Try a different search term.</p>
          </div>
        ) : (
          filteredInfrastructure.map((asset) => (
            <button
              className="infra-row"
              key={asset.id}
              onClick={() => setSelected(asset)}
            >
              <div className="asset-name">
                <div className="asset-avatar">
                  <Building2 size={17} />
                </div>

                <div>
                  <strong>{asset.name}</strong>
                  <span>{asset.id}</span>
                </div>
              </div>

              <div className="asset-type">
                {asset.type}
              </div>

              <div>
                <span
                  className={`status-badge ${asset.status
                    ?.toLowerCase()
                    .replace(/\s+/g, "-")}`}
                >
                  {asset.status}
                </span>
              </div>

              <div className="health-cell">
                <div className="health-number">
                  <strong>{asset.health}%</strong>
                </div>

                <div className="small-progress">
                  <span
                    style={{
                      width: `${asset.health}%`,
                    }}
                  />
                </div>
              </div>

              <div>
                <span
                  className={`risk-badge ${asset.risk?.toLowerCase()}`}
                >
                  {asset.risk}
                </span>
              </div>

              <div className="location-cell">
                <MapPin size={14} />
                <span>
                  {asset.lat?.toFixed(4)}, {asset.lon?.toFixed(4)}
                </span>
              </div>
            </button>
          ))
        )}
      </div>

      {/* Selected Asset */}
      {selected && (
        <div className="asset-modal-backdrop">
          <div className="asset-modal">
            <button
              className="modal-close"
              onClick={() => setSelected(null)}
            >
              <X size={18} />
            </button>

            <div className="modal-heading">
              <div className="modal-icon">
                <Building2 size={24} />
              </div>

              <div>
                <span className="eyebrow">INFRASTRUCTURE ASSET</span>
                <h2>{selected.name}</h2>
                <span>{selected.id}</span>
              </div>
            </div>

            <div className="modal-status">
              <span
                className={`status-badge ${selected.status
                  ?.toLowerCase()
                  .replace(/\s+/g, "-")}`}
              >
                {selected.status}
              </span>

              <span
                className={`risk-badge ${selected.risk?.toLowerCase()}`}
              >
                {selected.risk} Risk
              </span>
            </div>

            <div className="modal-grid">
              <div>
                <span>Infrastructure Type</span>
                <strong>{selected.type}</strong>
              </div>

              <div>
                <span>Asset Health</span>
                <strong>{selected.health}%</strong>
              </div>

              <div>
                <span>Latitude</span>
                <strong>{selected.lat}</strong>
              </div>

              <div>
                <span>Longitude</span>
                <strong>{selected.lon}</strong>
              </div>
            </div>

            <div className="modal-health">
              <div>
                <span>Current Health</span>
                <strong>{selected.health}%</strong>
              </div>

              <div className="health-bar">
                <span
                  style={{
                    width: `${selected.health}%`,
                  }}
                />
              </div>
            </div>

            <div className="modal-info">
              <ShieldAlert size={17} />
              <div>
                <strong>Digital Twin Status</strong>
                <p>
                  This asset is currently connected to the TwinVerse
                  monitoring system.
                </p>
              </div>
            </div>

            <div className="modal-actions">
              <button
                className="secondary-btn"
                onClick={() => setSelected(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default InfrastructurePage;