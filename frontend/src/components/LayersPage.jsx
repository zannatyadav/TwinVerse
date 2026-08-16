import {
  Building2,
  Car,
  Radio,
  Waves,
  Zap,
  Droplets,
  Map,
  Eye,
  EyeOff,
} from "lucide-react";

const layerConfig = [
  {
    key: "buildings",
    label: "Buildings",
    description: "Building and facility locations",
    icon: Building2,
  },
  {
    key: "roads",
    label: "Roads",
    description: "Road network and transport routes",
    icon: Car,
  },
  {
    key: "bridges",
    label: "Bridges",
    description: "Bridge infrastructure",
    icon: Map,
  },
  {
    key: "sensors",
    label: "Sensors",
    description: "Live IoT sensor locations",
    icon: Radio,
  },
  {
    key: "flood",
    label: "Flood Zone",
    description: "Flood-risk simulation layer",
    icon: Waves,
  },
  {
    key: "power",
    label: "Power",
    description: "Power infrastructure",
    icon: Zap,
  },
  {
    key: "water",
    label: "Water",
    description: "Water infrastructure",
    icon: Droplets,
  },
];

function LayersPage({ layers, setLayers }) {
  const toggleLayer = (key) => {
    setLayers((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
  };

  const enabledCount = Object.values(layers).filter(Boolean).length;

  return (
    <div className="layers-page">
      <div className="layers-header">
        <div>
          <span className="eyebrow">GIS CONTROL CENTER</span>
          <h2>Map Layers</h2>
          <p>
            Control which infrastructure and environmental layers are visible
            on the digital twin map.
          </p>
        </div>

        <div className="layers-status">
          <Map size={16} />
          <span>
            {enabledCount} / {layerConfig.length} active
          </span>
        </div>
      </div>

      <div className="layers-grid">
        {layerConfig.map(({ key, label, description, icon: Icon }) => {
          const enabled = layers[key];

          return (
            <div
              key={key}
              className={`layer-card ${enabled ? "enabled" : "disabled"}`}
            >
              <div className="layer-icon">
                <Icon size={19} />
              </div>

              <div className="layer-info">
                <strong>{label}</strong>
                <span>{description}</span>
              </div>

              <button
                className={`layer-toggle ${enabled ? "active" : ""}`}
                onClick={() => toggleLayer(key)}
                aria-label={`Toggle ${label}`}
              >
                {enabled ? <Eye size={15} /> : <EyeOff size={15} />}

                <span>{enabled ? "ON" : "OFF"}</span>
              </button>
            </div>
          );
        })}
      </div>

      <div className="layers-info-panel">
        <div className="layers-info-icon">
          <Radio size={17} />
        </div>

        <div>
          <strong>Live GIS layer control</strong>
          <p>
            Layer visibility is synchronized with the TwinVerse digital twin
            map. Changes are applied immediately.
          </p>
        </div>
      </div>
    </div>
  );
}

export default LayersPage;