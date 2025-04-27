"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart2, Map, Activity } from "lucide-react";

export function DashboardTabs() {
  const pathname = usePathname();

  const tabs = [
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: BarChart2,
      current: pathname === "/dashboard",
    },
    {
      name: "Map",
      href: "/dashboard/map",
      icon: Map,
      current: pathname === "/dashboard/map",
    },
    {
      name: "Heat Map",
      href: "/dashboard/heat-map",
      icon: Activity,
      current: pathname === "/dashboard/heat-map",
    },
  ];

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="px-4 md:px-6">
        <nav className="-mb-px flex space-x-6" aria-label="Tabs">
          {tabs.map((tab) => (
            <Link
              key={tab.name}
              href={tab.href}
              className={`
                flex items-center py-4 px-1 border-b-2 text-sm font-medium
                ${
                  tab.current
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }
              `}
              aria-current={tab.current ? "page" : undefined}
            >
              <tab.icon className="mr-2 h-5 w-5" />
              {tab.name}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
