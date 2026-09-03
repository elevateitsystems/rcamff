import Link from "next/link";
import { AuthCard } from "../components/AuthCard";
import { SignupForm } from "./components/SignupForm";

export default function SignupPage() {
  return (
    <AuthCard
      title="Create your account"
      subtitle="Start getting AI feedback on your radiographic reports."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-brand-400 hover:text-brand-300">
            Log in
          </Link>
        </>
      }
    >
      <SignupForm />
    </AuthCard>
  );
}
