import { redirect } from "next/navigation";

// FAQs are part of Contact & Support in the Phase 1 sitemap.
export default function FaqPage() {
  redirect("/support#faq");
}
