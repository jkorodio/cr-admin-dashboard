"use client";

import { redirect } from "next/navigation";

export default function SettingsPage() {
  // Redirect to the reports page by default
  redirect("/settings/reports");
}
