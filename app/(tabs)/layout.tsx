"use client";

import type React from "react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "../../components/header";
import { NavMenu } from "../../components/nav-menu";
import { useAuth } from "../../lib/auth";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const { isAuthenticated: checkAuth } = useAuth();

  useEffect(() => {
    // Check if user is logged in
    const isLoggedIn = checkAuth();

    if (!isLoggedIn) {
      // Redirect to login if not logged in
      router.replace("/login");
    } else {
      setIsAuthenticated(true);
      setIsLoading(false);
    }
  }, [router, checkAuth]);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="h-12 w-12 border-4 border-[#8eb50b] border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Don't render anything while redirecting
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <Header />
      <NavMenu />
      <div className="flex-1 overflow-auto">{children}</div>
    </div>
  );
}
