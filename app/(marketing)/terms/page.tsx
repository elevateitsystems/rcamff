import { PhasePage } from "@/app/components/PhasePage";

export default function TermsPage() {
  return (
    <PhasePage eyebrow="Legal" title="Terms of Use" description="The terms that apply when you use WriteXrayReports.">
      <div className="space-y-6 text-sm leading-7 text-white/70">
        <section><h2 className="font-bold text-white">Educational use</h2><p>WriteXrayReports is an educational platform. It is not a clinical reporting service and must not be used as a substitute for qualified professional judgement.</p></section>
        <section><h2 className="font-bold text-white">Your account</h2><p>You are responsible for keeping your login details secure and for activity completed through your account.</p></section>
        <section><h2 className="font-bold text-white">Acceptable use</h2><p>Do not upload identifiable patient information or use the service for unlawful, unsafe or abusive activity.</p></section>
      </div>
    </PhasePage>
  );
}
