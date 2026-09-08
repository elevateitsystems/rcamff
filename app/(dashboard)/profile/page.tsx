import { PhasePage, PageCard } from "@/app/components/PhasePage";
import { demoStudentProfile } from "@/lib/demo-data";

export default function ProfilePage() {
  const profile = demoStudentProfile;
  return (
    <PhasePage eyebrow="Account · Profile" title={profile.name} description="Review the personal and academic details connected to your learning account." userQuestion="Are my personal and account details correct?" primaryAction={{ label: "Edit account details", href: "/account" }}>
      <div className="grid gap-4 sm:grid-cols-2">
        <PageCard title="Email" description={profile.email} />
        <PageCard title="Profession" description={profile.profession} />
        <PageCard title="Institution" description={profile.institution} />
        <PageCard title="Practice goal" description="Become exam-ready in radiographic reporting." />
      </div>
    </PhasePage>
  );
}
