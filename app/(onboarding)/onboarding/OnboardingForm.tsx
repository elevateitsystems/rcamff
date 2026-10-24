"use client";

import { useActionState } from "react";
import { ArrowRight } from "lucide-react";
import { completeOnboarding, type AuthActionState } from "@/lib/actions/auth";
import { FormMessage } from "@/app/(marketing)/(auth)/components/FormMessage";
import { AuthSubmitButton } from "@/app/(marketing)/(auth)/components/AuthSubmitButton";

const questions = [
  { name: "profession", label: "What are you studying or practising?", options: ["Radiography / Medical Imaging", "Chiropractic", "Podiatry", "Medical", "Other health profession"] },
  { name: "experience", label: "How much reporting experience do you have?", options: ["New to reporting", "Some practice (1st–2nd year)", "Confident (3rd year / final year)", "Qualified practitioner"] },
  { name: "goal", label: "What is your main goal right now?", options: ["Build reporting confidence", "Prepare for placement", "Prepare for exams / OSCEs", "General practice"] },
] as const;

const initialState: AuthActionState = {};

export function OnboardingForm({ defaults }: { defaults: Partial<Record<(typeof questions)[number]["name"], string>> }) {
  const [state, formAction] = useActionState(completeOnboarding, initialState);
  return (
    <form action={formAction} className="mx-auto mt-10 max-w-2xl space-y-6">
      {state?.error && <FormMessage type="error">{state.error}</FormMessage>}
      {questions.map((question) => {
        const fallback = defaults[question.name];
        const matched = question.options.find((option) => fallback && option.toLowerCase().startsWith(fallback.toLowerCase().split(" ")[0]));
        return (
          <fieldset key={question.name} className="rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6">
            <legend className="sr-only">{question.label}</legend>
            <p className="text-sm font-bold">{question.label}</p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {question.options.map((option) => (
                <label key={option} className="flex cursor-pointer items-center gap-3 rounded-xl border border-border-subtle bg-background px-4 py-3 text-sm text-white/80 transition hover:border-brand-400 has-[:checked]:border-brand-400 has-[:checked]:bg-brand-400/10 has-[:checked]:text-white">
                  <input type="radio" name={question.name} value={option} defaultChecked={option === matched} required className="accent-teal-400" />
                  {option}
                </label>
              ))}
            </div>
          </fieldset>
        );
      })}
      <div className="flex justify-end">
        <div className="w-full sm:w-auto"><AuthSubmitButton pendingLabel="Saving…" className="h-12 px-8 text-sm">Continue to access options <ArrowRight className="h-4 w-4" /></AuthSubmitButton></div>
      </div>
    </form>
  );
}
