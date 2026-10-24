"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AuthSubmitButton } from "../../components/AuthSubmitButton";
import { FormMessage } from "../../components/FormMessage";
import { PasswordField } from "../../components/PasswordField";
import { GraduationCapIcon, StethoscopeIcon, UserPlusIcon, UsersIcon } from "@/app/components/icons";
import { register } from "@/lib/auth/store";

const institutions = ["Auckland University of Technology", "Curtin University", "Monash University", "Queensland University of Technology", "RMIT University", "University College Dublin", "University of Birmingham", "University of Leeds", "University of South Australia", "University of Sydney", "University of Toronto", "Institution not listed"];
const professions = ["Chiropractic", "Dental", "Medical", "Nursing", "Occupational Therapy", "Optometry", "Physiotherapy", "Podiatry", "Radiography / Medical Imaging", "Sonography"];
type AccountType = "student" | "educator" | "healthcare_professional";
const fieldClass = "h-12 w-full rounded-xl border border-white/15 bg-[#101d2a] px-4 text-sm text-white outline-none transition-colors hover:border-white/25 focus:border-brand-400 focus:ring-2 focus:ring-brand-500/10";
const labelClass = "mb-2 block text-xs font-bold text-white/80";

function InstitutionSelector() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const matches = useMemo(() => institutions.filter((institution) => institution.toLowerCase().includes(query.trim().toLowerCase())), [query]);
  const selectInstitution = (institution: string) => {
    setQuery(institution);
    setOpen(false);
  };

  return <div className="relative"><label htmlFor="institution" className={labelClass}>Institution</label><input id="institution" name="institution" type="search" value={query} onFocus={() => setOpen(true)} onChange={(event) => { setQuery(event.target.value); setOpen(true); }} placeholder="Search and select an institution" autoComplete="off" required role="combobox" aria-autocomplete="list" aria-expanded={open} aria-controls="institution-suggestions" className={fieldClass} />{open && <div id="institution-suggestions" role="listbox" className="absolute z-20 mt-1 max-h-52 w-full overflow-y-auto rounded-xl border border-white/15 bg-[#142536] p-1 shadow-xl">{matches.length > 0 ? matches.map((institution) => <button key={institution} type="button" role="option" aria-selected={query === institution} onMouseDown={(event) => event.preventDefault()} onClick={() => selectInstitution(institution)} className="w-full rounded-lg px-3 py-2.5 text-left text-sm text-white/80 transition hover:bg-white/10 hover:text-white">{institution}</button>) : <p className="px-3 py-2.5 text-sm text-white/50">No matching institutions</p>}</div>}</div>;
}

function AccountTypeCard({ type, title, description, selected, onSelect, icon: Icon }: { type: AccountType; title: string; description: string; selected: boolean; onSelect: (type: AccountType) => void; icon: typeof GraduationCapIcon }) {
  return <button type="button" onClick={() => onSelect(type)} aria-pressed={selected} className={`rounded-xl border p-3 text-left transition-colors ${selected ? "border-teal-300 bg-teal-400/10 text-white ring-1 ring-teal-300/50" : "border-white/10 bg-[#101d2a]/50 text-white/70 hover:border-white/25"}`}><Icon className={`h-5 w-5 ${selected ? "text-teal-300" : "text-white/50"}`} /><span className="mt-2 block text-xs font-bold">{title}</span><span className="mt-1 block text-[11px] leading-4 text-white/50">{description}</span></button>;
}

export function SignupForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [accountType, setAccountType] = useState<AccountType | null>(null);
  const accountLabel = accountType === "educator" ? "Educator" : accountType === "healthcare_professional" ? "Healthcare Professional" : "Student";
  // Registering only creates the account; the new member then logs in.
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    const password = String(data.get("password") ?? "");
    const institution = field("institution");
    if (!accountType) return setError("Please select an account type.");
    if (!field("fullName") || !field("email")) return setError("Please fill in all fields.");
    if (password.length < 8) return setError("Password must be at least 8 characters.");
    if (password !== String(data.get("confirmPassword") ?? "")) return setError("Passwords do not match.");
    if (accountType === "student" && (!field("fieldOfStudy") || !institution || !field("yearOfStudy"))) return setError("Please complete your student details.");
    if (accountType === "educator" && (!field("educatorRole") || !institution)) return setError("Please complete your educator details.");
    if (accountType === "healthcare_professional" && !field("profession")) return setError("Please select your profession.");
    if (institution && !institutions.includes(institution)) return setError("Please select an institution from the list.");
    setPending(true);
    setError("");
    const result = await register({
      name: field("fullName"), email: field("email"), password,
      accountType: accountType === "healthcare_professional" ? "professional" : accountType,
      profession: accountType === "student" ? field("fieldOfStudy") : accountType === "educator" ? field("educatorRole") : field("profession"),
      institution: accountType === "healthcare_professional" ? field("workplaceOrganisation") : institution,
      studyYear: accountType === "student" ? field("yearOfStudy") : "",
    });
    if (!result.ok) {
      setError(result.error);
      setPending(false);
      return;
    }
    router.push(`/login?registered=1&email=${encodeURIComponent(result.user.email)}`);
  };

  return <div><form onSubmit={submit} className="flex flex-col gap-5">
    {error && <FormMessage type="error">{error}</FormMessage>}
    <fieldset><legend className={labelClass}>I am a…</legend><input type="hidden" name="accountType" value={accountType ?? ""} /><div className="grid grid-cols-3 gap-2"><AccountTypeCard type="student" title="Student" description="I&apos;m currently studying." selected={accountType === "student"} onSelect={setAccountType} icon={GraduationCapIcon} /><AccountTypeCard type="educator" title="Educator" description="I teach or support students." selected={accountType === "educator"} onSelect={setAccountType} icon={UsersIcon} /><AccountTypeCard type="healthcare_professional" title="Healthcare Professional" description="I&apos;m a qualified clinician." selected={accountType === "healthcare_professional"} onSelect={setAccountType} icon={StethoscopeIcon} /></div>{!accountType && <p className="mt-2 text-xs text-white/45">Select an account type to continue.</p>}</fieldset>
    {accountType && <>
      <div><label htmlFor="fullName" className={labelClass}>Full Name</label><input id="fullName" name="fullName" type="text" autoComplete="name" placeholder="e.g. Sarah Jenkins" required className={fieldClass} /></div>
      <div><label htmlFor="email" className={labelClass}>Email</label><input id="email" name="email" type="email" autoComplete="email" placeholder="e.g. name@example.edu" required className={fieldClass} /></div>
      {accountType === "student" && <><div><label htmlFor="fieldOfStudy" className={labelClass}>Field of Study</label><select id="fieldOfStudy" name="fieldOfStudy" required defaultValue="Chiropractic" className={fieldClass}>{professions.map((profession) => <option key={profession} value={profession}>{profession}</option>)}</select></div><InstitutionSelector /><div><label htmlFor="yearOfStudy" className={labelClass}>Year of Study</label><select id="yearOfStudy" name="yearOfStudy" required defaultValue="" className={fieldClass}><option value="" disabled>Select your year</option>{["1", "2", "3", "4", "5", "Postgraduate", "Other"].map((year) => <option key={year} value={year}>{year === "Other" || year === "Postgraduate" ? year : `Year ${year}`}</option>)}</select></div></>}
      {accountType === "educator" && <><div><label htmlFor="educatorRole" className={labelClass}>Role</label><select id="educatorRole" name="educatorRole" required defaultValue="" className={fieldClass}><option value="" disabled>Select your role</option>{["Lecturer", "Clinical Educator", "Tutor", "Academic", "Other"].map((role) => <option key={role} value={role}>{role}</option>)}</select></div><InstitutionSelector /></>}
      {accountType === "healthcare_professional" && <><div><label htmlFor="profession" className={labelClass}>Profession</label><select id="profession" name="profession" required defaultValue="Chiropractic" className={fieldClass}>{professions.map((profession) => <option key={profession} value={profession}>{profession}</option>)}</select></div><div className="grid gap-4 sm:grid-cols-2"><div><label htmlFor="workplaceOrganisation" className={labelClass}>Workplace/Organisation <span className="font-normal text-white/45">— optional</span></label><input id="workplaceOrganisation" name="workplaceOrganisation" type="text" autoComplete="organization" className={fieldClass} /></div><div><label htmlFor="yearsOfExperience" className={labelClass}>Years of Experience <span className="font-normal text-white/45">— optional</span></label><select id="yearsOfExperience" name="yearsOfExperience" defaultValue="" className={fieldClass}><option value="">Select if applicable</option>{["0–1 years", "1–5 years", "6–10 years", "11–20 years", "20+ years"].map((years) => <option key={years} value={years}>{years}</option>)}</select></div></div></>}
      <PasswordField id="signup-password" name="password" label="Password" autoComplete="new-password" placeholder="At least 8 characters" minLength={8} variant="auth-panel" />
      <PasswordField id="signup-confirm-password" name="confirmPassword" label="Confirm Password" autoComplete="new-password" placeholder="Re-enter your password" minLength={8} variant="auth-panel" />
      <label className="flex items-start gap-3 text-xs leading-5 text-white/70"><input name="educationalDisclaimerAccepted" type="checkbox" required className="mt-0.5 h-4 w-4 shrink-0 accent-teal-400" /><span>I understand that WriteXrayReports is for educational purposes only and is not a diagnostic tool or a substitute for medical advice, qualified clinical judgement or professional supervision.</span></label>
      <label className="flex items-start gap-3 text-xs leading-5 text-white/70"><input name="termsAccepted" type="checkbox" required className="mt-0.5 h-4 w-4 shrink-0 accent-teal-400" /><span>I agree to <a href="/terms" className="font-semibold text-teal-300 hover:text-teal-200">terms of use</a> and <a href="/privacy" className="font-semibold text-teal-300 hover:text-teal-200">Privacy policy</a></span></label>
      <AuthSubmitButton pending={pending} pendingLabel="Creating account…" icon={<UserPlusIcon className="h-4 w-4" />} className="h-12 text-sm font-bold text-slate-950 bg-teal-400 hover:bg-teal-300">Create {accountLabel} Account</AuthSubmitButton>
    </>}
  </form></div>;
}
