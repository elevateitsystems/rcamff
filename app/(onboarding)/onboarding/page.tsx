import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/session";
import { StepHeader } from "../StepHeader";
import { OnboardingForm } from "./OnboardingForm";

export const metadata: Metadata = { title: "Welcome | WriteXrayReports" };

export default async function OnboardingPage() {
  const user = await getCurrentUser();
  return (
    <>
      <StepHeader step={1} title={`Welcome${user ? `, ${user.name.split(" ")[0]}` : ""}. Let's get you started.`} description="Three quick questions so your dashboard can recommend the right cases and resources." />
      <OnboardingForm defaults={{ profession: user?.profession, experience: user?.experience, goal: user?.goal }} />
    </>
  );
}
