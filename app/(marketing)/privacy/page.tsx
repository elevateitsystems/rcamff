import { PhasePage } from "@/app/components/PhasePage";

export default function PrivacyPage() {
  return (
    <PhasePage eyebrow="Legal" title="Privacy Policy" description="How WriteXrayReports handles account and learning data.">
      <div className="space-y-6 text-sm leading-7 text-white/70">
        <section><h2 className="font-bold text-white">Information we collect</h2><p>We process the account details, learning activity and reports needed to provide the platform and track your progress.</p></section>
        <section><h2 className="font-bold text-white">How information is used</h2><p>Your information is used to operate the service, provide feedback, improve learning resources and support your account.</p></section>
        <section><h2 className="font-bold text-white">Your choices</h2><p>You can update your profile and preferences or contact support about access, correction or deletion requests.</p></section>
      </div>
    </PhasePage>
  );
}
