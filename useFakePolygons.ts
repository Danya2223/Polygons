import { useEffect, useState } from "react";

export function useFakeFetch(delay: number, data: any) {
  const [state, setState] = useState<any>(null);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setState(data);
    }, delay);

    return () => clearTimeout(timeout);
  }, [delay, data]);

  return state;
}

// --------------------
// 🌍 Example GeoJSON (overlapping)
// --------------------
export const polygonA = {
  type: "Feature",
  geometry: {
    type: "Polygon",
    coordinates: [
       [
        [34.78, 32.08],
        [34.79, 32.08],
        [34.79, 32.09],
        [34.78, 32.09],
        [34.78, 32.08],
      ],
    ],
  },
};

export const polygonD = {
  type: "Feature",
  geometry: {
    type: "Polygon",
    coordinates: [
       [
        [34.78, 32.08],
        [34.79, 32.08],
        [34.79, 32.09],
        [34.78, 32.09],
        [34.78, 32.08],
      ],
    ],
  },
};

export const polygonB = {
  type: "Feature",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [34.78, 32.08],
        [34.79, 32.08],
        [34.79, 32.09],
        [34.78, 32.09],
        [34.78, 32.08],
      ],
    ],
  },
};

export const polygonC = {
  type: "Feature",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [34.78, 32.08],
        [34.79, 32.08],
        [34.79, 32.09],
        [34.78, 32.09],
        [34.78, 32.08],
      ],
    ],
  },
};
export const polygonA2 = {
  type: "Feature",
  geometry: {
    type: "Polygon",
    coordinates: [
       [
        [34.775, 32.075],
        [34.78, 32.075],
        [34.78, 32.08],
        [34.775, 32.08],
        [34.775, 32.075],
      ],
    ],
  },
};

export const polygonB2 = {
  type: "Feature",
  geometry: {
    type: "Polygon",
    coordinates: [
        [
        [34.795, 32.095],
        [34.80, 32.095],
        [34.80, 32.10],
        [34.795, 32.10],
        [34.795, 32.095],
      ],
    ],
  },
};

export const polygonC2 = {
  type: "Feature",
  geometry: {
    type: "Polygon",
    coordinates: [
      [
        [34.765, 32.09],
        [34.77, 32.09],
        [34.77, 32.095],
        [34.765, 32.095],
        [34.765, 32.09],
      ],
    ],
  },
};


