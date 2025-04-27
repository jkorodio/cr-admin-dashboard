"use client";

import { useState, useRef, useEffect } from "react";
import { Bell, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useAuth } from "../lib/auth";

// Define the Event type
type Event = {
  id: string;
  name: string;
};

export function Header() {
  const [isEventDropdownOpen, setIsEventDropdownOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const { logout } = useAuth();

  // Add state for the selected event
  const [selectedEvent, setSelectedEvent] = useState<Event>({
    id: "australian-open",
    name: "Australian Open",
  });

  const events: Event[] = [
    { id: "united-cup-sydney", name: "United Cup - Sydney" },
    { id: "united-cup-perth", name: "United Cup - Perth" },
    { id: "brisbane-international", name: "Brisbane International" },
    { id: "adelaide-international", name: "Adelaide International" },
    { id: "hobart-international", name: "Hobart International" },
    { id: "australian-open", name: "Australian Open" },
  ];

  // Function to handle event selection
  const handleEventSelect = (event: Event) => {
    setSelectedEvent(event);
    setIsEventDropdownOpen(false);
  };

  const userDropdownRef = useRef<HTMLDivElement>(null);
  const eventDropdownRef = useRef<HTMLDivElement>(null);

  // Handle clicking outside of dropdowns
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      // Close user dropdown if clicking outside
      if (
        userDropdownRef.current &&
        !userDropdownRef.current.contains(event.target as Node)
      ) {
        setIsUserDropdownOpen(false);
      }

      // Close event dropdown if clicking outside
      if (
        eventDropdownRef.current &&
        !eventDropdownRef.current.contains(event.target as Node)
      ) {
        setIsEventDropdownOpen(false);
      }
    }

    // Add event listener when dropdowns are open
    if (isUserDropdownOpen || isEventDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    // Cleanup
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isUserDropdownOpen, isEventDropdownOpen]);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="flex items-center justify-between h-16 px-4 md:px-6">
        {/* Mobile menu button */}
        <button className="p-2 text-gray-500 md:hidden cursor-pointer">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6"
          >
            <line x1="4" x2="20" y1="12" y2="12" />
            <line x1="4" x2="20" y1="6" y2="6" />
            <line x1="4" x2="20" y1="18" y2="18" />
          </svg>
        </button>

        {/* Event Selector */}
        <div className="relative" ref={eventDropdownRef}>
          <button
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium bg-blue-50 rounded-md hover:bg-blue-100 cursor-pointer"
            onClick={() => setIsEventDropdownOpen(!isEventDropdownOpen)}
          >
            <div className="flex items-center">
              <div className="w-6 h-6 mr-2 overflow-hidden rounded-sm bg-blue-600 relative">
                {/* Use a static blue square with text as fallback */}
                <div className="absolute inset-0 bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
                  {selectedEvent.name.charAt(0)}
                </div>
              </div>
              <span>{selectedEvent.name}</span>
            </div>
            <ChevronDown className="w-4 h-4" />
          </button>

          {isEventDropdownOpen && (
            <div className="absolute left-0 mt-2 w-56 bg-white border border-gray-200 rounded-md shadow-lg z-50">
              <div className="py-1">
                {events.map((event) => (
                  <button
                    key={event.id}
                    className={`flex items-center w-full px-4 py-2 text-sm text-left cursor-pointer ${
                      event.id === selectedEvent.id
                        ? "bg-blue-50 text-blue-600"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                    onClick={() => handleEventSelect(event)}
                  >
                    <div className="w-6 h-6 mr-2 overflow-hidden rounded-sm bg-blue-600 relative">
                      {/* Use a static blue square with text as fallback */}
                      <div className="absolute inset-0 bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
                        {event.name.charAt(0)}
                      </div>
                    </div>
                    {event.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right side - notifications and user */}
        <div className="flex items-center gap-4">
          <button className="p-2 text-gray-500 hover:text-gray-700 relative cursor-pointer">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          <div className="relative" ref={userDropdownRef}>
            <button
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden relative">
                  {/* Use a static avatar fallback */}
                  <div className="absolute inset-0 bg-gray-300 flex items-center justify-center text-gray-600 text-sm font-bold">
                    TA
                  </div>
                </div>
                <div className="hidden md:block text-left">
                  <div className="text-sm font-medium">
                    Tennis Australia Admin
                  </div>
                  <div className="text-xs text-gray-500">Administrator</div>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-500" />
              </div>
            </button>

            {isUserDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-50">
                <div className="py-1">
                  <Link
                    href="/profile"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                  >
                    Your Profile
                  </Link>
                  <Link
                    href="/settings"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                  >
                    Settings
                  </Link>
                  <button
                    className="block w-full px-4 py-2 text-sm text-left text-gray-700 hover:bg-gray-100 cursor-pointer"
                    onClick={() => {
                      // Handle logout
                      logout();
                      setIsUserDropdownOpen(false);
                    }}
                  >
                    Sign out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
