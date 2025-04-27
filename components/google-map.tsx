"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import {
  GoogleMap,
  useJsApiLoader,
  Marker,
  InfoWindow,
} from "@react-google-maps/api";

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
  disableDefaultUI: true,
  zoomControl: false,
  streetViewControl: false,
  mapTypeControl: false,
  fullscreenControl: false,
};

type Vehicle = {
  id: string;
  code: string;
  driver: string;
  model: string;
  status: "available" | "busy" | "idle";
  location: {
    lat: number;
    lng: number;
  };
  lastUpdate: string;
};

type GoogleMapProps = {
  apiKey: string;
  vehicles: Vehicle[];
  selectedVehicle: Vehicle | null;
  onVehicleSelect: (vehicle: Vehicle) => void;
  filter: "all" | "available" | "busy" | "idle";
};

// Define proper types for Google Maps
declare global {
  interface Window {
    google: typeof google;
  }
}

export default function GoogleMapComponent({
  apiKey,
  vehicles,
  selectedVehicle,
  onVehicleSelect,
}: // We're not using filter directly, but keeping it in props for consistency
GoogleMapProps) {
  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: apiKey || "",
    // Add these options to help with debugging and error handling
    libraries: [],
    language: "en",
    region: "AU",
  });

  const [loadError, setLoadError] = useState<string | null>(null);

  // Handle map load error
  useEffect(() => {
    const handleMapError = () => {
      if (window.google === undefined) {
        setLoadError("Failed to load Google Maps API");
      }
    };

    if (isLoaded) {
      // Check if the API loaded correctly
      if (window.google === undefined) {
        handleMapError();
      }
    }
  }, [isLoaded]);

  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [infoWindowVehicle, setInfoWindowVehicle] = useState<Vehicle | null>(
    null
  );
  const [zoom, setZoom] = useState(10); // Default zoom level
  const mapRef = useRef<google.maps.Map | null>(null);

  const onLoad = useCallback(function callback(map: google.maps.Map) {
    mapRef.current = map;
    setMap(map);
  }, []);

  const onUnmount = useCallback(function callback() {
    mapRef.current = null;
    setMap(null);
  }, []);

  // Update map when selected vehicle changes
  useEffect(() => {
    if (map && selectedVehicle) {
      map.panTo({
        lat: selectedVehicle.location.lat,
        lng: selectedVehicle.location.lng,
      });
      setInfoWindowVehicle(selectedVehicle);
    }
  }, [map, selectedVehicle]);

  const handleZoomIn = () => {
    if (mapRef.current) {
      const currentZoom = mapRef.current.getZoom() || zoom;
      mapRef.current.setZoom(currentZoom + 1);
      setZoom(currentZoom + 1);
    }
  };

  const handleZoomOut = () => {
    if (mapRef.current) {
      const currentZoom = mapRef.current.getZoom() || zoom;
      mapRef.current.setZoom(currentZoom - 1);
      setZoom(currentZoom - 1);
    }
  };

  // Fixed marker icon function with proper typing
  const getMarkerIcon = (status: string): google.maps.Symbol | undefined => {
    if (!isLoaded || typeof window.google === "undefined") {
      return undefined;
    }

    let color: string;
    switch (status) {
      case "available":
        color = "#10B981"; // green-500
        break;
      case "busy":
        color = "#EF4444"; // red-500
        break;
      case "idle":
        color = "#6B7280"; // gray-500
        break;
      default:
        color = "#3B82F6"; // blue-500
    }

    return {
      path: window.google.maps.SymbolPath.CIRCLE,
      fillColor: color,
      fillOpacity: 1,
      strokeColor: "#FFFFFF",
      strokeWeight: 2,
      scale: 8,
    };
  };

  if (!isLoaded || loadError) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-100">
        <div className="text-center">
          {loadError ? (
            <div className="p-4 bg-red-50 border border-red-200 rounded-md">
              <p className="text-red-600">{loadError}</p>
              <p className="mt-2 text-sm text-gray-600">
                Please check your Google Maps API key and make sure it&apos;s
                properly configured.
              </p>
            </div>
          ) : (
            <>
              <div className="h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="mt-2 text-gray-600">Loading map...</p>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={MELBOURNE_CENTER}
        zoom={zoom}
        onLoad={onLoad}
        onUnmount={onUnmount}
        options={mapOptions}
      >
        {/* Vehicle markers */}
        {vehicles.map((vehicle) => (
          <Marker
            key={vehicle.id}
            position={{
              lat: vehicle.location.lat,
              lng: vehicle.location.lng,
            }}
            onClick={() => {
              onVehicleSelect(vehicle);
              setInfoWindowVehicle(vehicle);
            }}
            icon={getMarkerIcon(vehicle.status)}
            zIndex={selectedVehicle?.id === vehicle.id ? 1000 : undefined}
          />
        ))}

        {/* Info window for selected vehicle */}
        {infoWindowVehicle && (
          <InfoWindow
            position={{
              lat: infoWindowVehicle.location.lat,
              lng: infoWindowVehicle.location.lng,
            }}
            onCloseClick={() => setInfoWindowVehicle(null)}
          >
            <div className="p-1">
              <div className="font-medium text-sm">
                {infoWindowVehicle.code}
              </div>
              <div className="text-xs text-gray-500">
                {infoWindowVehicle.driver}
              </div>
              <div className="text-xs mt-1 capitalize">
                Status:{" "}
                <span className="font-medium">{infoWindowVehicle.status}</span>
              </div>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>

      {/* Map controls */}
      <div className="absolute bottom-4 right-4 flex flex-col gap-2">
        <button
          className="w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-gray-100"
          onClick={handleZoomIn}
        >
          <span className="text-lg font-bold">+</span>
        </button>
        <button
          className="w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-gray-100"
          onClick={handleZoomOut}
        >
          <span className="text-lg font-bold">-</span>
        </button>
      </div>

      {/* Legend */}
      <div className="absolute top-4 right-4 bg-white p-3 rounded-md shadow-md">
        <div className="text-sm font-medium mb-2">Vehicle Status</div>
        <div className="space-y-2">
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
            <span className="text-xs">Available</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
            <span className="text-xs">Busy</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-gray-500 mr-2"></div>
            <span className="text-xs">Idle</span>
          </div>
        </div>
      </div>
    </div>
  );
}
