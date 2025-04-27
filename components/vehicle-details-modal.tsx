"use client";

import { X, Phone, MapPin, Clock, Car } from "lucide-react";
import { useEffect, useRef } from "react";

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

type VehicleDetailsModalProps = {
  vehicle: Vehicle | null;
  onClose: () => void;
};

export function VehicleDetailsModal({
  vehicle,
  onClose,
}: VehicleDetailsModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  // Close modal when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClose]);

  // Close modal when pressing Escape key
  useEffect(() => {
    function handleEscapeKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleEscapeKey);
    return () => {
      document.removeEventListener("keydown", handleEscapeKey);
    };
  }, [onClose]);

  if (!vehicle) return null;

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

  const getStatusText = (status: string) => {
    switch (status) {
      case "available":
        return "Available";
      case "busy":
        return "Busy";
      case "idle":
        return "Idle";
      default:
        return status;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div
        ref={modalRef}
        className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-full ${getStatusColor(
                vehicle.status
              )} flex items-center justify-center`}
            >
              <Car className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">{vehicle.code}</h3>
              <p className="text-sm text-gray-500">{vehicle.model}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 focus:outline-none cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500 mb-1">Driver</p>
              <p className="font-medium">{vehicle.driver}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Status</p>
              <div className="flex items-center">
                <div
                  className={`w-2 h-2 rounded-full ${getStatusColor(
                    vehicle.status
                  )} mr-2`}
                ></div>
                <span>{getStatusText(vehicle.status)}</span>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <p className="text-sm text-gray-500 mb-1">Last Updated</p>
            <div className="flex items-center">
              <Clock className="h-4 w-4 text-gray-400 mr-2" />
              <span>{vehicle.lastUpdate}</span>
            </div>
          </div>

          <div className="mt-4">
            <p className="text-sm text-gray-500 mb-1">Location</p>
            <div className="flex items-center">
              <MapPin className="h-4 w-4 text-gray-400 mr-2" />
              <span>Melbourne, Australia</span>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t">
            <p className="text-sm text-gray-500 mb-2">Coordinates</p>
            <div className="bg-gray-50 p-2 rounded text-sm font-mono">
              {vehicle.location.lat.toFixed(6)},{" "}
              {vehicle.location.lng.toFixed(6)}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t bg-gray-50">
          <button className="w-full flex items-center justify-center gap-2 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors cursor-pointer">
            <Phone className="h-4 w-4" />
            Contact Driver
          </button>
        </div>
      </div>
    </div>
  );
}
