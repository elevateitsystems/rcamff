"use client";

import { useId, useState } from "react";

interface PasswordFieldProps {
  name: string;
  label: string;
  autoComplete: string;
  placeholder?: string;
  minLength?: number;
}

export function PasswordField({
  name,
  label,
  autoComplete,
  placeholder,
  minLength,
}: PasswordFieldProps) {
  const id = useId();
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-medium text-white/80"
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={name}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          placeholder={placeholder}
          required
          minLength={minLength}
          className="w-full rounded-lg border border-border-subtle bg-background py-2.5 pl-4 pr-16 text-sm text-white placeholder-white/40 outline-none transition-colors focus:border-brand-400"
        />
        <button
          type="button"
          onClick={() => setVisible((value) => !value)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-white/40 transition-colors hover:text-white"
        >
          {visible ? "Hide" : "Show"}
        </button>
      </div>
    </div>
  );
}
