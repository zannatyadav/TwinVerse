import { useEffect, useRef } from "react";
import {
  Viewer,
  Entity,
  PointGraphics,
  LabelGraphics,
  PolygonGraphics,
  PolylineGraphics,
} from "resium";
import * as Cesium from "cesium";

function colorForRisk(risk) {
  if (risk === "High") return Cesium.Color.RED;
  if (risk === "Medium") return Cesium.Color.ORANGE;
  return Cesium.Color.LIME;
}

export default function MapView({
  infrastructure,
  layers,
  floodMode,
  onAssetSelect,
}) {
  const viewerRef = useRef(null);

  // Cesium Ion token
  useEffect(() => {
    const token = import.meta.env.VITE_CESIUM_ION_TOKEN;

    if (token) {
      Cesium.Ion.defaultAccessToken = token;
    }
  }, []);

  // Set initial camera ONCE after Cesium Viewer loads
  useEffect(() => {
    const timer = setTimeout(() => {
      const viewer = viewerRef.current?.cesiumElement;

      if (!viewer) return;

      viewer.camera.flyTo({
        destination: Cesium.Cartesian3.fromDegrees(
          76.6205,
          28.198,
          9000
        ),
        orientation: {
          heading: Cesium.Math.toRadians(0),
          pitch: Cesium.Math.toRadians(-55),
          roll: 0,
        },
        duration: 1.5,
      });
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  // Enable normal Cesium camera navigation
  useEffect(() => {
    const timer = setTimeout(() => {
      const viewer = viewerRef.current?.cesiumElement;

      if (!viewer) return;

      const controller = viewer.scene.screenSpaceCameraController;

      controller.enableZoom = true;
      controller.enableRotate = true;
      controller.enableTranslate = true;
      controller.enableTilt = true;
      controller.enableLook = true;

      // Allow useful zoom range
      controller.minimumZoomDistance = 50;
      controller.maximumZoomDistance = 1000000;
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const roadSegments = [
    [
      [76.600, 28.190],
      [76.642, 28.190],
    ],
    [
      [76.600, 28.205],
      [76.642, 28.205],
    ],
    [
      [76.612, 28.180],
      [76.612, 28.220],
    ],
    [
      [76.630, 28.180],
      [76.630, 28.220],
    ],
  ];

  const sensors = [
    [76.618, 28.201, "T-01"],
    [76.624, 28.197, "V-02"],
    [76.629, 28.204, "W-03"],
    [76.614, 28.194, "AQ-04"],
  ];

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Viewer
        full
        ref={viewerRef}
        animation={false}
        timeline={false}
        baseLayerPicker={false}
        geocoder={false}
        homeButton={false}
        sceneModePicker={false}
        navigationHelpButton={false}
        fullscreenButton={false}
        scene3DOnly={true}
        requestRenderMode={false}
        maximumRenderTimeChange={Infinity}
      >

        {/* =========================
            ROADS
        ========================= */}
        {layers.roads &&
          roadSegments.map((segment, index) => (
            <Entity key={`road-${index}`}>
              <PolylineGraphics
                positions={Cesium.Cartesian3.fromDegreesArray(
                  segment.flat()
                )}
                width={5}
                material={Cesium.Color.CYAN.withAlpha(0.55)}
              />
            </Entity>
          ))}

        {/* =========================
            BUILDINGS
        ========================= */}
        {layers.buildings &&
          infrastructure
            .filter(
              (asset) =>
                asset.type === "Building" ||
                asset.type === "Hospital"
            )
            .map((asset, index) => {
              const height = 80 + index * 55;

              return (
                <Entity
                  key={`building-${asset.id}`}
                  position={Cesium.Cartesian3.fromDegrees(
                    asset.lon,
                    asset.lat,
                    height / 2
                  )}
                  name={asset.name}
                  onClick={() => onAssetSelect(asset)}
                >
                  <PointGraphics
                    pixelSize={12}
                    color={colorForRisk(asset.risk)}
                    outlineColor={Cesium.Color.WHITE}
                    outlineWidth={1}
                  />

                  <LabelGraphics
                    text={`${asset.name} • ${asset.health}%`}
                    font="12px sans-serif"
                    fillColor={Cesium.Color.WHITE}
                    pixelOffset={new Cesium.Cartesian2(0, -22)}
                  />
                </Entity>
              );
            })}

        {/* =========================
            BRIDGES
        ========================= */}
        {layers.bridges &&
          infrastructure
            .filter((asset) => asset.type === "Bridge")
            .map((asset) => (
              <Entity
                key={`bridge-${asset.id}`}
                position={Cesium.Cartesian3.fromDegrees(
                  asset.lon,
                  asset.lat,
                  60
                )}
                name={asset.name}
                onClick={() => onAssetSelect(asset)}
              >
                <PointGraphics
                  pixelSize={18}
                  color={Cesium.Color.ORANGE}
                  outlineColor={Cesium.Color.WHITE}
                  outlineWidth={2}
                />

                <LabelGraphics
                  text={`${asset.name} • ${asset.health}%`}
                  font="12px sans-serif"
                  fillColor={Cesium.Color.ORANGE}
                  pixelOffset={new Cesium.Cartesian2(0, -24)}
                />
              </Entity>
            ))}

        {/* =========================
            POWER
        ========================= */}
        {layers.power &&
          infrastructure
            .filter((asset) => asset.type === "Power")
            .map((asset) => (
              <Entity
                key={`power-${asset.id}`}
                position={Cesium.Cartesian3.fromDegrees(
                  asset.lon,
                  asset.lat,
                  50
                )}
                name={asset.name}
                onClick={() => onAssetSelect(asset)}
              >
                <PointGraphics
                  pixelSize={16}
                  color={Cesium.Color.YELLOW}
                  outlineColor={Cesium.Color.WHITE}
                  outlineWidth={2}
                />

                <LabelGraphics
                  text={`${asset.name} • ${asset.health}%`}
                  font="12px sans-serif"
                  fillColor={Cesium.Color.YELLOW}
                  pixelOffset={new Cesium.Cartesian2(0, -23)}
                />
              </Entity>
            ))}

        {/* =========================
            WATER
        ========================= */}
        {layers.water &&
          infrastructure
            .filter((asset) => asset.type === "Water")
            .map((asset) => (
              <Entity
                key={`water-${asset.id}`}
                position={Cesium.Cartesian3.fromDegrees(
                  asset.lon,
                  asset.lat,
                  50
                )}
                name={asset.name}
                onClick={() => onAssetSelect(asset)}
              >
                <PointGraphics
                  pixelSize={16}
                  color={Cesium.Color.DODGERBLUE}
                  outlineColor={Cesium.Color.WHITE}
                  outlineWidth={2}
                />

                <LabelGraphics
                  text={`${asset.name} • ${asset.health}%`}
                  font="12px sans-serif"
                  fillColor={Cesium.Color.DODGERBLUE}
                  pixelOffset={new Cesium.Cartesian2(0, -23)}
                />
              </Entity>
            ))}

        {/* =========================
            SENSORS
        ========================= */}
        {layers.sensors &&
          sensors.map(([lon, lat, name]) => (
            <Entity
              key={name}
              position={Cesium.Cartesian3.fromDegrees(
                lon,
                lat,
                40
              )}
              name={`Sensor ${name}`}
            >
              <PointGraphics
                pixelSize={8}
                color={Cesium.Color.AQUA}
                outlineColor={Cesium.Color.WHITE}
                outlineWidth={1}
              />

              <LabelGraphics
                text={name}
                font="10px sans-serif"
                fillColor={Cesium.Color.AQUA}
                pixelOffset={new Cesium.Cartesian2(0, -16)}
              />
            </Entity>
          ))}

        {/* =========================
            FLOOD ZONE
        ========================= */}
        {(layers.flood || floodMode) && (
          <Entity>
            <PolygonGraphics
              hierarchy={Cesium.Cartesian3.fromDegreesArray([
                76.600,
                28.180,
                76.645,
                28.180,
                76.645,
                28.215,
                76.600,
                28.215,
              ])}
              material={Cesium.Color.BLUE.withAlpha(0.25)}
              height={5}
              extrudedHeight={12}
            />
          </Entity>
        )}

      </Viewer>
    </div>
  );
}