import { redirect } from "next/navigation";

export default function Home() {
  // Server component na automatic na mag-redirect sa login page
  redirect("/dashboard");
}
