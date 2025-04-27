"use client";

import type React from "react";

import { useState } from "react";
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
  UserCog,
  Megaphone,
  FileText,
  BarChart,
  Settings,
  ChevronDown,
  AlertTriangle,
} from "lucide-react";
import { Logo } from "./logo";

type NavItem = {
  title: string;
  href: string;
  icon: React.ElementType;
  submenu?: NavItem[];
};

const navItems: NavItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: BarChart2,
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
    submenu: [
      {
        title: "All Bookings",
        href: "/bookings",
        icon: ClipboardList,
      },
      {
        title: "Create Booking",
        href: "/bookings/create",
        icon: ClipboardList,
      },
    ],
  },
  {
    title: "Queue Management",
    href: "/queue",
    icon: Users,
  },
  {
    title: "Incidents & Complaints",
    href: "/incidents",
    icon: AlertTriangle,
  },
  {
    title: "Driver Management",
    href: "/drivers",
    icon: UserCog,
    submenu: [
      {
        title: "All Drivers",
        href: "/drivers",
        icon: UserCog,
      },
      {
        title: "Add Driver",
        href: "/drivers/add",
        icon: UserCog,
      },
    ],
  },
  {
    title: "Manage Passengers",
    href: "/passengers",
    icon: Users,
  },
  {
    title: "Manage Vehicles",
    href: "/vehicles",
    icon: Car,
  },
  {
    title: "Manage Locations",
    href: "/locations",
    icon: MapPin,
  },
  {
    title: "Manage Zones",
    href: "/zones",
    icon: Map,
  },
  {
    title: "Manage Shuttles",
    href: "/shuttles",
    icon: Bus,
    submenu: [
      {
        title: "All Shuttles",
        href: "/shuttles",
        icon: Bus,
      },
      {
        title: "Add Shuttle",
        href: "/shuttles/add",
        icon: Bus,
      },
    ],
  },
  {
    title: "User Management",
    href: "/users",
    icon: UserCog,
    submenu: [
      {
        title: "All Users",
        href: "/users",
        icon: UserCog,
      },
      {
        title: "Add User",
        href: "/users/add",
        icon: UserCog,
      },
    ],
  },
  {
    title: "Broadcast Management",
    href: "/broadcast",
    icon: Megaphone,
    submenu: [
      {
        title: "All Broadcasts",
        href: "/broadcast",
        icon: Megaphone,
      },
      {
        title: "Create Broadcast",
        href: "/broadcast/create",
        icon: Megaphone,
      },
    ],
  },
  {
    title: "Content Management",
    href: "/content",
    icon: FileText,
    submenu: [
      {
        title: "All Content",
        href: "/content",
        icon: FileText,
      },
      {
        title: "Add Content",
        href: "/content/add",
        icon: FileText,
      },
    ],
  },
  {
    title: "Reports",
    href: "/reports",
    icon: BarChart,
    submenu: [
      {
        title: "Overview",
        href: "/reports",
        icon: BarChart,
      },
      {
        title: "Driver Reports",
        href: "/reports/drivers",
        icon: BarChart,
      },
      {
        title: "Vehicle Reports",
        href: "/reports/vehicles",
        icon: BarChart,
      },
    ],
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
    submenu: [
      {
        title: "General",
        href: "/settings",
        icon: Settings,
      },
      {
        title: "Notifications",
        href: "/settings/notifications",
        icon: Settings,
      },
      {
        title: "Security",
        href: "/settings/security",
        icon: Settings,
      },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});
  // const { logout } = useAuth()

  const toggleSubmenu = (title: string) => {
    setOpenMenus((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  function cn(...classes: string[]) {
    return classes.filter(Boolean).join(" ");
  }

  return (
    <div className="w-64 h-screen bg-white border-r border-gray-200 flex flex-col">
      <div className="p-4 border-b">
        <Logo />
      </div>
      <div className="flex-1 overflow-y-auto py-2">
        <nav className="px-2 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const hasSubmenu = item.submenu && item.submenu.length > 0;
            const isOpen = openMenus[item.title];

            return (
              <div key={item.title}>
                {hasSubmenu ? (
                  <button
                    onClick={() => toggleSubmenu(item.title)}
                    className={cn(
                      "flex items-center w-full px-3 py-2 text-sm font-medium rounded-md group cursor-pointer",
                      isActive
                        ? "bg-[#f0f7d4] text-[#8eb50b]"
                        : "text-gray-700 hover:bg-[#f0f7d4] hover:text-[#8eb50b]"
                    )}
                  >
                    <item.icon className="mr-3 h-5 w-5 flex-shrink-0" />
                    <span className="flex-1 text-left">{item.title}</span>
                    <ChevronDown
                      className={cn(
                        "ml-3 h-4 w-4 transition-transform",
                        isOpen ? "transform rotate-180" : ""
                      )}
                    />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center px-3 py-2 text-sm font-medium rounded-md cursor-pointer",
                      isActive
                        ? "bg-[#f0f7d4] text-[#8eb50b]"
                        : "text-gray-700 hover:bg-[#f0f7d4] hover:text-[#8eb50b]"
                    )}
                  >
                    <item.icon className="mr-3 h-5 w-5 flex-shrink-0" />
                    {item.title}
                  </Link>
                )}

                {hasSubmenu && isOpen && (
                  <div className="ml-8 mt-1 space-y-1">
                    {item.submenu?.map((subItem) => {
                      const isSubActive = pathname === subItem.href;
                      return (
                        <Link
                          key={subItem.title}
                          href={subItem.href}
                          className={cn(
                            "flex items-center px-3 py-2 text-sm font-medium rounded-md cursor-pointer",
                            isSubActive
                              ? "bg-[#f0f7d4] text-[#8eb50b]"
                              : "text-gray-600 hover:bg-[#f0f7d4] hover:text-[#8eb50b]"
                          )}
                        >
                          {subItem.title}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
