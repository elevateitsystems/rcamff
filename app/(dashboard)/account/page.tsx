import { redirect } from "next/navigation";

// Account details live on the Profile page (Phase 1 sitemap).
export default function AccountPage() {
  redirect("/profile");
}
