"use client";

import { useState, useEffect } from "react";
import HeatMapComponent from "../../../components/heat-map";

// Define journey data type
type JourneyPoint = {
  location: {
    lat: number;
    lng: number;
  };
  weight?: number;
};

export default function HeatMapPage() {
  // Access the Google Maps API key from environment variables
  const googleMapsApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "";

  const [journeyData, setJourneyData] = useState<JourneyPoint[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [timeRange, setTimeRange] = useState("week"); // day, week, month

  // Generate mock journey data
  useEffect(() => {
    setIsLoading(true);

    // Simulate API call delay
    setTimeout(() => {
      // Generate random journey points around Melbourne
      const mockJourneyData: JourneyPoint[] = [];

      // Melbourne center
      const center = { lat: -37.8136, lng: 144.9631 };

      // Generate different amounts of data based on time range
      const pointCount =
        timeRange === "day" ? 50 : timeRange === "week" ? 200 : 500;

      for (let i = 0; i < pointCount; i++) {
        // Create clusters of data with varying weights
        const cluster = Math.floor(Math.random() * 5);
        let lat, lng, weight;

        switch (cluster) {
          case 0: // CBD cluster (high density)
            lat = center.lat + (Math.random() - 0.5) * 0.05;
            lng = center.lng + (Math.random() - 0.5) * 0.05;
            weight = Math.random() * 10 + 5; // 5-15
            break;
          case 1: // North cluster (medium density)
            lat = center.lat - Math.random() * 0.1 - 0.05;
            lng = center.lng + (Math.random() - 0.5) * 0.15;
            weight = Math.random() * 5 + 3; // 3-8
            break;
          case 2: // East cluster (medium-low density)
            lat = center.lat + (Math.random() - 0.5) * 0.15;
            lng = center.lng + Math.random() * 0.1 + 0.05;
            weight = Math.random() * 3 + 2; // 2-5
            break;
          case 3: // South cluster (low density)
            lat = center.lat + Math.random() * 0.1 + 0.05;
            lng = center.lng + (Math.random() - 0.5) * 0.15;
            weight = Math.random() * 2 + 1; // 1-3
            break;
          default: // Random points (very low density)
            lat = center.lat + (Math.random() - 0.5) * 0.3;
            lng = center.lng + (Math.random() - 0.5) * 0.3;
            weight = Math.random() * 1 + 0.5; // 0.5-1.5
        }

        mockJourneyData.push({
          location: { lat, lng },
          weight,
        });
      }

      setJourneyData(mockJourneyData);
      setIsLoading(false);
    }, 1000);
  }, [timeRange]);

  return (
    <div className="p-6">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <h2 className="text-xl font-semibold">Journey Request Heat Map</h2>

          {/* Time range selector */}
          <div className="flex rounded-md shadow-sm">
            <button
              className={`px-4 py-2 text-sm font-medium cursor-pointer ${
                timeRange === "day"
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              } border border-gray-300 rounded-l-md`}
              onClick={() => setTimeRange("day")}
            >
              Day
            </button>
            <button
              className={`px-4 py-2 text-sm font-medium cursor-pointer ${
                timeRange === "week"
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              } border-t border-b border-gray-300`}
              onClick={() => setTimeRange("week")}
            >
              Week
            </button>
            <button
              className={`px-4 py-2 text-sm font-medium cursor-pointer ${
                timeRange === "month"
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              } border border-gray-300 rounded-r-md`}
              onClick={() => setTimeRange("month")}
            >
              Month
            </button>
          </div>
        </div>

        <div className="h-[calc(100vh-16rem)]">
          {isLoading ? (
            <div className="w-full h-full flex items-center justify-center bg-gray-100">
              <div className="text-center">
                <div className="h-12 w-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
                <p className="mt-4 text-gray-600">Loading journey data...</p>
              </div>
            </div>
          ) : (
            <HeatMapComponent
              apiKey={googleMapsApiKey}
              journeyData={journeyData}
            />
          )}
        </div>

        <div className="p-4 border-t border-gray-200 bg-gray-50">
          <div className="text-sm text-gray-600">
            <p>
              <span className="font-medium">Heat Map:</span> Visualizing the
              density of journey requests across Melbourne.
            </p>
            <p className="mt-1">
              <span className="font-medium">Data Range:</span>{" "}
              {timeRange === "day"
                ? "Last 24 hours"
                : timeRange === "week"
                ? "Last 7 days"
                : "Last 30 days"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
