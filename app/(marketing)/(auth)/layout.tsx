import { GuestOnly } from "@/app/components/RouteGuards";

// Login, sign-up and forgot-password are for signed-out visitors only.
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <GuestOnly>{children}</GuestOnly>;
}
