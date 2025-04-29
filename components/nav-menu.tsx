"use client";

import type React from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart2,
  Calendar,
  ClipboardList,
  Users,
  Car,
  MapPin,
  Map,
  Bus,
  Megaphone,
  AlertTriangle,
  Settings,
} from "lucide-react";

type NavItem = {
  title: string;
  href: string;
  icon: React.ElementType;
};

const navItems: NavItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: BarChart2,
  },
  {
    title: "Map",
    href: "/map",
    icon: Map,
  },
  {
    title: "Events",
    href: "/events",
    icon: Calendar,
  },
  {
    title: "Bookings",
    href: "/bookings",
    icon: ClipboardList,
  },
  {
    title: "Queue",
    href: "/queue",
    icon: Users,
  },
  {
    title: "Drivers",
    href: "/drivers",
    icon: Users,
  },
  {
    title: "Passengers",
    href: "/passengers",
    icon: Users,
  },
  {
    title: "Vehicles",
    href: "/vehicles",
    icon: Car,
  },
  {
    title: "Locations",
    href: "/locations",
    icon: MapPin,
  },
  {
    title: "Zones",
    href: "/zones",
    icon: Map,
  },
  {
    title: "Shuttles",
    href: "/shuttles",
    icon: Bus,
  },
  {
    title: "Alert Message",
    href: "/alert",
    icon: Megaphone,
  },
  {
    title: "Incidents",
    href: "/incidents",
    icon: AlertTriangle,
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

export function NavMenu() {
  const pathname = usePathname();

  return (
    <div className="bg-[#f0f7d4] border-b border-gray-200">
      <div className="max-w-full px-4 mx-auto">
        <div className="flex items-center h-12 overflow-x-auto hide-scrollbar">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.title}
                href={item.href}
                className={`flex items-center px-3 py-2 text-sm font-medium whitespace-nowrap cursor-pointer mr-1 ${
                  isActive
                    ? "text-[#8eb50b] border-b-2 border-[#8eb50b]"
                    : "text-gray-700 hover:text-[#8eb50b] hover:border-b-2 hover:border-[#8eb50b]"
                }`}
              >
                <item.icon className="mr-1 h-4 w-4 flex-shrink-0" />
                {item.title}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
