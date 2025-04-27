"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { GoogleMap, useJsApiLoader } from "@react-google-maps/api";

// Melbourne coordinates (used as default center)
const MELBOURNE_CENTER = {
  lat: -37.8136,
  lng: 144.9631,
};

// Map container style
const containerStyle = {
  width: "100%",
  height: "100%",
};

// Map options
const mapOptions = {
  disableDefaultUI: false,
  zoomControl: true,
  streetViewControl: false,
  mapTypeControl: true,
  fullscreenControl: true,
  mapTypeId: "satellite",
};

type HeatMapProps = {
  apiKey: string;
  journeyData: Array<{
    location: {
      lat: number;
      lng: number;
    };
    weight?: number;
  }>;
};

export default function HeatMapComponent({
  apiKey,
  journeyData,
}: HeatMapProps) {
  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: apiKey || "",
    libraries: ["visualization"],
  });

  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [heatmap, setHeatmap] =
    useState<google.maps.visualization.HeatmapLayer | null>(null);
  const mapRef = useRef<google.maps.Map | null>(null);

  const onLoad = useCallback(function callback(map: google.maps.Map) {
    mapRef.current = map;
    setMap(map);
  }, []);

  const onUnmount = useCallback(function callback() {
    mapRef.current = null;
    setMap(null);
  }, []);

  // Load heatmap data
  useEffect(() => {
    if (isLoaded && map && journeyData.length > 0 && window.google) {
      // Convert journey data to Google Maps LatLng objects
      const heatmapData = journeyData.map((point) => {
        return {
          location: new window.google.maps.LatLng(
            point.location.lat,
            point.location.lng
          ),
          weight: point.weight || 1,
        };
      });

      // Create heatmap layer
      const heatmapLayer = new window.google.maps.visualization.HeatmapLayer({
        data: heatmapData,
        map: map,
        radius: 20,
        opacity: 0.7,
        gradient: [
          "rgba(0, 255, 0, 0)",
          "rgba(0, 255, 0, 1)",
          "rgba(255, 255, 0, 1)",
          "rgba(255, 0, 0, 1)",
        ],
      });

      setHeatmap(heatmapLayer);

      return () => {
        if (heatmapLayer) {
          heatmapLayer.setMap(null);
        }
      };
    }
  }, [isLoaded, map, journeyData]);

  // Toggle heatmap visibility
  const toggleHeatmap = () => {
    if (heatmap) {
      heatmap.setMap(heatmap.getMap() ? null : map);
    }
  };

  // Change heatmap radius
  const changeRadius = (radius: number) => {
    if (heatmap) {
      heatmap.set("radius", radius);
    }
  };

  // Change heatmap opacity
  const changeOpacity = (opacity: number) => {
    if (heatmap) {
      heatmap.set("opacity", opacity);
    }
  };

  if (!isLoaded) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading heat map...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={MELBOURNE_CENTER}
        zoom={10}
        onLoad={onLoad}
        onUnmount={onUnmount}
        options={mapOptions}
      >
        {/* HeatmapLayer is created programmatically in the useEffect */}
      </GoogleMap>

      {/* Controls */}
      <div className="absolute top-4 left-4 bg-white p-3 rounded-md shadow-md">
        <div className="text-sm font-medium mb-2">Heat Map Controls</div>
        <div className="space-y-3">
          <div>
            <label
              htmlFor="radius"
              className="block text-xs text-gray-600 mb-1"
            >
              Radius: <span id="radius-value">20</span>
            </label>
            <input
              id="radius"
              type="range"
              min="10"
              max="50"
              defaultValue="20"
              className="w-full cursor-pointer"
              onChange={(e) => {
                const value = Number.parseInt(e.target.value);
                document.getElementById("radius-value")!.textContent =
                  value.toString();
                changeRadius(value);
              }}
            />
          </div>
          <div>
            <label
              htmlFor="opacity"
              className="block text-xs text-gray-600 mb-1"
            >
              Opacity: <span id="opacity-value">0.7</span>
            </label>
            <input
              id="opacity"
              type="range"
              min="0"
              max="1"
              step="0.1"
              defaultValue="0.7"
              className="w-full cursor-pointer"
              onChange={(e) => {
                const value = Number.parseFloat(e.target.value);
                document.getElementById("opacity-value")!.textContent =
                  value.toString();
                changeOpacity(value);
              }}
            />
          </div>
          <button
            onClick={toggleHeatmap}
            className="w-full py-1.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm cursor-pointer"
          >
            Toggle Heat Map
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 right-4 bg-white p-3 rounded-md shadow-md">
        <div className="text-sm font-medium mb-2">Journey Density</div>
        <div className="flex items-center space-x-2">
          <div className="w-full h-4 bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 rounded"></div>
        </div>
        <div className="flex justify-between text-xs text-gray-600 mt-1">
          <span>Low</span>
          <span>Medium</span>
          <span>High</span>
        </div>
      </div>
    </div>
  );
}
