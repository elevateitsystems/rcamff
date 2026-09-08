"use client";

import { useId, useState } from "react";

interface PasswordFieldProps {
  id?: string;
  name: string;
  label?: string;
  autoComplete: string;
  placeholder?: string;
  minLength?: number;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  variant?: "default" | "auth-panel";
}

export function PasswordField({
  id,
  name,
  label,
  autoComplete,
  placeholder,
  minLength,
  value,
  onChange,
  variant = "default",
}: PasswordFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const [visible, setVisible] = useState(false);

  return (
    <div>
      {label && (
        <label
          htmlFor={inputId}
          className={`block text-xs text-white/80 ${
            variant === "auth-panel"
              ? "mb-2 font-bold"
              : "mb-1.5 font-semibold uppercase tracking-wider"
          }`}
        >
          {label}
        </label>
      )}
      <div className="relative">
        <input
          id={inputId}
          name={name}
          type={visible ? "text" : "password"}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          placeholder={placeholder}
          required
          minLength={minLength}
          className={`w-full rounded-xl pl-4 pr-16 text-white outline-none transition-colors ${
            variant === "auth-panel"
              ? "h-12 border border-white/15 bg-[#101d2a] text-sm placeholder-white/30 hover:border-white/25 focus:border-brand-400 focus:ring-2 focus:ring-brand-500/10"
              : "border border-white/10 bg-background py-2.5 text-xs placeholder-white/40 focus:border-teal-400"
          }`}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-white/40 transition-colors hover:text-white"
        >
          {visible ? "Hide" : "Show"}
        </button>
      </div>
    </div>
  );
}
