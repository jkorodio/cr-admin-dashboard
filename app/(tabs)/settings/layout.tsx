"use client";

import type React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart, Users, FileText, Shield } from "lucide-react";

type SettingsTab = {
  id: string;
  title: string;
  icon: React.ElementType;
  href: string;
};

const settingsTabs: SettingsTab[] = [
  {
    id: "reports",
    title: "Reports",
    icon: BarChart,
    href: "/settings/reports",
  },
  {
    id: "user-management",
    title: "User Management",
    icon: Users,
    href: "/settings/user-management",
  },
  {
    id: "content-management",
    title: "Content Management",
    icon: FileText,
    href: "/settings/content-management",
  },
  {
    id: "privilege-access",
    title: "Privilege Access",
    icon: Shield,
    href: "/settings/privilege-access",
  },
];

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="p-6">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold">Settings</h2>
        </div>

        {/* Settings Tabs */}
        <div className="border-b border-gray-200">
          <div className="flex overflow-x-auto hide-scrollbar">
            {settingsTabs.map((tab) => {
              const isActive =
                pathname === tab.href || pathname.startsWith(`${tab.href}/`);
              return (
                <Link
                  key={tab.id}
                  href={tab.href}
                  className={`flex items-center px-4 py-3 text-sm font-medium whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "text-[#8eb50b] border-b-2 border-[#8eb50b]"
                      : "text-gray-700 hover:text-[#8eb50b] hover:border-b-2 hover:border-[#8eb50b]"
                  }`}
                >
                  <tab.icon className="mr-2 h-4 w-4" />
                  {tab.title}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Content Area */}
        {children}
      </div>
    </div>
  );
}
