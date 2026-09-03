"use client";

import { useId, useState } from "react";

interface PasswordFieldProps {
  name: string;
  label?: string;
  autoComplete: string;
  placeholder?: string;
  minLength?: number;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function PasswordField({
  name,
  label,
  autoComplete,
  placeholder,
  minLength,
  value,
  onChange,
}: PasswordFieldProps) {
  const id = useId();
  const [visible, setVisible] = useState(false);

  return (
    <div>
      {label && (
        <label
          htmlFor={id}
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/80"
        >
          {label}
        </label>
      )}
      <div className="relative">
        <input
          id={id}
          name={name}
          type={visible ? "text" : "password"}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          placeholder={placeholder}
          required
          minLength={minLength}
          className="w-full rounded-xl border border-white/10 bg-background py-2.5 pl-4 pr-16 text-xs text-white placeholder-white/40 outline-none transition-colors focus:border-teal-400"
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
