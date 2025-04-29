"use client";

import type React from "react";

import { useState, useEffect } from "react";
import {
  Search,
  Filter,
  ChevronDown,
  Car,
  Clock,
  CheckCircle,
  Eye,
} from "lucide-react";
import GoogleMapComponent from "@/components/google-map";
import { VehicleDetailsModal } from "@/components/vehicle-details-modal";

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

// Define the filter type to avoid using 'any'
type FilterStatus = "all" | "available" | "busy" | "idle";

export default function MapPage() {
  // Access the Google Maps API key from environment variables
  const googleMapsApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "";

  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [filteredVehicles, setFilteredVehicles] = useState<Vehicle[]>([]);
  const [filter, setFilter] = useState<FilterStatus>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Mock data for vehicles with Melbourne coordinates
  useEffect(() => {
    const mockVehicles: Vehicle[] = [
      {
        id: "v1",
        code: "VC0001",
        driver: "John Smith",
        model: "Toyota Camry",
        status: "available",
        location: {
          lat: -37.8136,
          lng: 144.9631,
        },
        lastUpdate: "2 mins ago",
      },
      {
        id: "v2",
        code: "VC0002",
        driver: "Sarah Johnson",
        model: "Honda Civic",
        status: "busy",
        location: {
          lat: -37.8236,
          lng: 144.9731,
        },
        lastUpdate: "5 mins ago",
      },
      {
        id: "v3",
        code: "VC0003",
        driver: "Michael Brown",
        model: "Ford Escape",
        status: "idle",
        location: {
          lat: -37.8336,
          lng: 144.9531,
        },
        lastUpdate: "32 mins ago",
      },
      {
        id: "v4",
        code: "VC0004",
        driver: "Emily Davis",
        model: "Hyundai Tucson",
        status: "available",
        location: {
          lat: -37.8436,
          lng: 144.9831,
        },
        lastUpdate: "7 mins ago",
      },
      {
        id: "v5",
        code: "VC0005",
        driver: "David Wilson",
        model: "Kia Sportage",
        status: "busy",
        location: {
          lat: -37.8536,
          lng: 144.9931,
        },
        lastUpdate: "12 mins ago",
      },
    ];

    setVehicles(mockVehicles);
    setFilteredVehicles(mockVehicles);
  }, []);

  // Filter vehicles based on status and search query
  useEffect(() => {
    let result = vehicles;

    if (filter !== "all") {
      result = result.filter((vehicle) => vehicle.status === filter);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (vehicle) =>
          vehicle.code.toLowerCase().includes(query) ||
          vehicle.driver.toLowerCase().includes(query)
      );
    }

    setFilteredVehicles(result);
  }, [vehicles, filter, searchQuery]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Search is already handled by the useEffect
  };

  // Function to set filter with proper typing
  const setFilterStatus = (status: FilterStatus) => {
    setFilter(status);
    setIsFilterOpen(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available":
        return "bg-green-500";
      case "busy":
        return "bg-red-500";
      case "idle":
        return "bg-gray-500";
      default:
        return "bg-blue-500";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "available":
        return <CheckCircle className="h-4 w-4" />;
      case "busy":
        return <Car className="h-4 w-4" />;
      case "idle":
        return <Clock className="h-4 w-4" />;
      default:
        return <Car className="h-4 w-4" />;
    }
  };

  const openVehicleDetails = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setIsModalOpen(true);
  };

  // Show a message if the API key is missing or invalid
  if (!googleMapsApiKey) {
    return (
      <div className="p-6">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4">
            Google Maps API Key Missing
          </h2>
          <p className="text-gray-700 mb-4">
            Please add your Google Maps API key to the{" "}
            <code className="bg-gray-100 px-2 py-1 rounded">.env.local</code>{" "}
            file:
          </p>
          <pre className="bg-gray-100 p-4 rounded overflow-x-auto">
            NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_api_key_here
          </pre>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <h2 className="text-xl font-semibold">Vehicle Tracking Map</h2>

          <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
            {/* Search bar */}
            <form onSubmit={handleSearch} className="relative w-full md:w-64">
              <input
                type="text"
                placeholder="Search vehicle or driver"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            </form>

            {/* Filter dropdown */}
            <div className="relative">
              <button
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md bg-white cursor-pointer"
                onClick={() => setIsFilterOpen(!isFilterOpen)}
              >
                <Filter className="h-4 w-4" />
                <span className="capitalize">
                  {filter === "all" ? "All Vehicles" : filter}
                </span>
                <ChevronDown className="h-4 w-4" />
              </button>

              {isFilterOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                  <div className="py-1">
                    {(
                      ["all", "available", "busy", "idle"] as FilterStatus[]
                    ).map((status) => (
                      <button
                        key={status}
                        className={`flex items-center w-full px-4 py-2 text-sm text-left cursor-pointer ${
                          filter === status
                            ? "bg-blue-50 text-blue-600"
                            : "text-gray-700 hover:bg-gray-100"
                        }`}
                        onClick={() => setFilterStatus(status)}
                      >
                        <div
                          className={`w-3 h-3 rounded-full mr-2 ${getStatusColor(
                            status === "all" ? "blue" : status
                          )}`}
                        ></div>
                        <span className="capitalize">
                          {status === "all" ? "All Vehicles" : status}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row h-[calc(100vh-16rem)]">
          {/* Map area */}
          <div className="w-full md:w-3/4 h-96 md:h-full bg-gray-100 relative overflow-hidden">
            <GoogleMapComponent
              apiKey={googleMapsApiKey?.toString()}
              vehicles={filteredVehicles}
              selectedVehicle={selectedVehicle}
              onVehicleSelect={(vehicle) => {
                setSelectedVehicle(vehicle);
                // Don't open modal when clicking on map markers
              }}
              filter={filter}
            />
          </div>

          {/* Vehicle list */}
          <div className="w-full md:w-1/4 border-t md:border-t-0 md:border-l border-gray-200 overflow-y-auto">
            <div className="p-4 border-b border-gray-200">
              <h3 className="font-medium">
                Vehicles ({filteredVehicles.length})
              </h3>
            </div>

            <div className="divide-y divide-gray-200">
              {filteredVehicles.length > 0 ? (
                filteredVehicles.map((vehicle) => (
                  <div
                    key={vehicle.id}
                    className={`p-4 hover:bg-gray-50 cursor-pointer transition-all border-l-2 ${
                      selectedVehicle?.id === vehicle.id
                        ? "bg-blue-50 border-l-blue-500"
                        : "border-l-transparent"
                    }`}
                    onClick={() => setSelectedVehicle(vehicle)}
                  >
                    <div className="flex flex-col">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="font-medium text-gray-900">
                            {vehicle.code}
                          </div>
                          <div className="text-sm text-gray-700">
                            {vehicle.driver}
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            {vehicle.model}
                          </div>
                        </div>
                        <div
                          className={`px-2.5 py-1 rounded-full text-xs font-medium text-white flex items-center gap-1 ${getStatusColor(
                            vehicle.status
                          )}`}
                        >
                          {getStatusIcon(vehicle.status)}
                          <span className="capitalize">{vehicle.status}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-1">
                        <div className="text-xs text-gray-500">
                          Last updated: {vehicle.lastUpdate}
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation(); // Prevent triggering the parent onClick
                            openVehicleDetails(vehicle);
                          }}
                          className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-blue-600 hover:text-white hover:bg-blue-600 transition-colors rounded-full border border-blue-200 hover:border-blue-600 cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-4 text-center text-gray-500">
                  No vehicles found
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Vehicle Details Modal */}
      {isModalOpen && (
        <VehicleDetailsModal
          vehicle={selectedVehicle}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
}
