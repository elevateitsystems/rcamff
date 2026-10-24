export function StepHeader({ title, description }: { title: string; description: string }) {
  return (
    <header className="mx-auto max-w-2xl text-center">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
      <p className="mt-3 text-sm leading-6 text-white/65">{description}</p>
    </header>
  );
}
