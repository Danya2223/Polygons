
import { useEffect } from "react";
import { useMap } from "react-leaflet";

export function CreatePanes() {
  const map = useMap();

  useEffect(() => {
    if (!map.getPane("pane-a")) {
      map.createPane("pane-a");
      map.getPane("pane-a")!.style.zIndex = "400";
    }

    if (!map.getPane("pane-b")) {
      map.createPane("pane-b");
      map.getPane("pane-b")!.style.zIndex = "300";
    }

    if (!map.getPane("pane-c")) {
      map.createPane("pane-c");
      map.getPane("pane-c")!.style.zIndex = "200";
    }
  }, [map]);

  return null;
}