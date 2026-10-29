import { redirect } from "next/navigation";

// The admin dashboard now lives at /admin/dashboard.
export default function AdminIndexRedirect() {
  redirect("/admin/dashboard");
}
