
import { GeoJSON } from "react-leaflet";
import type { PathOptions } from "leaflet";
type PolygonProps = {
  data: any;
  type: "a" | "b" | "c";
};

const paneMap = {
  a: "pane-a",
  b: "pane-b",
  c: "pane-c",
};

const styleMap: Record<string, PathOptions> = {
  a: { color: "red", fillOpacity: 0.5 },
  b: { color: "blue", fillOpacity: 0.5 },
  c: { color: "green", fillOpacity: 0.5 },
};

export function PolygonLayer({ data, type }: PolygonProps) {
  return (
    <GeoJSON
      data={data}
      pane={paneMap[type]}
      style={styleMap[type]}
      onEachFeature={(feature:any, layer:any) => {
        layer.bindPopup(`Polygon type: ${type}`);
      }}
    />
  );
}




