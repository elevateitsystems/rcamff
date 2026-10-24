import { redirect } from "next/navigation";

// Legal content now lives on the Terms of Use and Privacy Policy pages (Phase 1 sitemap).
export default function LegalPage() {
  redirect("/terms");
}
