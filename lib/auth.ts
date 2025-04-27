"use client";

import { useRouter } from "next/navigation";

// Login function
export async function login(
  username: string,
  password: string
): Promise<boolean> {
  // Sa isang tunay na app, gagawa ka ng API call dito
  // Para sa example, gagamitin natin ang hardcoded credentials

  if (username === "admin" && password === "admin123") {
    // Store login state
    localStorage.setItem("isLoggedIn", "true");

    // Sa tunay na app, gagawa ka ng cookie dito
    document.cookie = "auth_session=true; path=/; max-age=86400";

    return true;
  }

  return false;
}

// Logout function
export function logout() {
  localStorage.removeItem("isLoggedIn");
  document.cookie = "auth_session=; path=/; max-age=0";
}

// Custom hook para sa authentication
export function useAuth() {
  const router = useRouter();

  const isAuthenticated = () => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("isLoggedIn") === "true";
    }
    return false;
  };

  const loginUser = async (username: string, password: string) => {
    const success = await login(username, password);
    if (success) {
      router.push("/dashboard");
    }
    return success;
  };

  const logoutUser = () => {
    logout();
    router.push("/login");
  };

  return {
    isAuthenticated,
    login: loginUser,
    logout: logoutUser,
  };
}
