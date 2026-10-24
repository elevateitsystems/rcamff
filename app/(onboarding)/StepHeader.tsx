export function StepHeader({ step, title, description }: { step: 1 | 2 | 3; title: string; description: string }) {
  const steps = ["About you", "Choose access", "Confirm"];
  return (
    <header className="mx-auto max-w-2xl text-center">
      <ol className="flex items-center justify-center gap-2 text-[11px] font-semibold text-white/45" aria-label="Onboarding progress">
        {steps.map((label, index) => (
          <li key={label} className="flex items-center gap-2">
            <span className={`grid h-6 w-6 place-items-center rounded-full border text-[11px] ${index + 1 === step ? "border-brand-400 bg-brand-500 text-background" : index + 1 < step ? "border-brand-400 text-brand-400" : "border-white/20"}`} aria-current={index + 1 === step ? "step" : undefined}>{index + 1}</span>
            <span className={index + 1 === step ? "text-white" : ""}>{label}</span>
            {index < steps.length - 1 && <span className="h-px w-6 bg-white/15" />}
          </li>
        ))}
      </ol>
      <h1 className="mt-8 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
      <p className="mt-3 text-sm leading-6 text-white/65">{description}</p>
    </header>
  );
}
