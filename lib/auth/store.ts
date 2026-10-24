"use client";

import { useMemo } from "react";
import type { AccountType, ProfileFields, SessionUser } from "@/lib/session";
import { createId, readValue, removeValue, useHydrated, useStoredValue, writeValue } from "@/lib/store/local";

// Demo-only authentication for Phase 1. Accounts and the session live in this browser's
// localStorage. There is no backend, database or token: this is NOT a security boundary.
// Passwords are kept only as a salted SHA-256 hash so plain text is never stored.

interface Account extends SessionUser {
  salt: string;
  passwordHash: string;
  createdAt: string;
}

interface Session {
  userId: string;
}

export type AuthResult = { ok: true; user: SessionUser } | { ok: false; error: string };

const ACCOUNTS_KEY = "wxr:auth:accounts";
const SESSION_KEY = "wxr:auth:session";
const NO_SESSION: Session | null = null;

const base = { accountType: "student" as AccountType, experience: "", goal: "", onboarded: true };

// Built-in demo accounts (always available). Passwords: demo123student / demo123admin.
const seedAccounts: Account[] = [
  { ...base, id: "demo-student-writexray-edu-au", name: "Sarah Jenkins", email: "student@writexray.edu.au", role: "student", profession: "Radiography", institution: "University of Sydney (USYD)", studyYear: "3rd Year (B.Rad.Sci)", plan: "semester", planStartedAt: "2026-07-16", salt: "seed", passwordHash: "c0edcb4195508d20f7423047f953e241b051b3b495e4dc648b4519c4f2657144", createdAt: "2025-05-12T00:00:00.000Z" },
  { ...base, id: "demo-admin-writexray-edu-au", name: "Dr. Marcus Vance", email: "admin@writexray.edu.au", role: "admin", accountType: "educator", profession: "Radiography", institution: "Monash University", studyYear: "Academic Coordinator", plan: "annual", planStartedAt: "2026-07-16", salt: "seed", passwordHash: "6a667187f480d3c30b595fda8819aa69bf93b8cbaa42ce189c3a764455ac7e5d", createdAt: "2025-01-10T00:00:00.000Z" },
];

async function hashPassword(salt: string, password: string) {
  const input = `${salt}:${password}`;
  if (typeof crypto !== "undefined" && crypto.subtle) {
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
    return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  }
  // Insecure-context fallback (e.g. plain http on a LAN address): a simple non-cryptographic hash.
  let hash = 5381;
  for (let index = 0; index < input.length; index += 1) hash = ((hash << 5) + hash + input.charCodeAt(index)) | 0;
  return `fallback-${(hash >>> 0).toString(16)}`;
}

const normaliseEmail = (email: string) => email.trim().toLowerCase();

function readAccounts(): Account[] {
  const stored = readValue<Account[] | null>(ACCOUNTS_KEY, null);
  if (!stored) return seedAccounts;
  // Built-in accounts are always present; stored copies (with later profile edits) take precedence.
  return [...stored, ...seedAccounts.filter((seed) => !stored.some((account) => account.id === seed.id))];
}

function saveAccounts(accounts: Account[]) {
  writeValue(ACCOUNTS_KEY, accounts);
}

function publicUser(account: Account): SessionUser {
  const { salt, passwordHash, createdAt, ...user } = account;
  void salt; void passwordHash; void createdAt;
  // There is no onboarding step: every account is ready to use as soon as it exists.
  return { ...user, onboarded: true };
}

export interface AuthState {
  /** The signed-in user, or null when signed out. */
  user: SessionUser | null;
  /** False during server rendering and until localStorage has been read in the browser. */
  ready: boolean;
}

export function useAuthState(): AuthState {
  const ready = useHydrated();
  const session = useStoredValue<Session | null>(SESSION_KEY, NO_SESSION);
  const accounts = useStoredValue<Account[] | null>(ACCOUNTS_KEY, null);
  const user = useMemo(() => {
    if (!session) return null;
    const account = (accounts ? [...accounts, ...seedAccounts.filter((seed) => !accounts.some((item) => item.id === seed.id))] : seedAccounts).find((item) => item.id === session.userId);
    return account ? publicUser(account) : null;
  }, [accounts, session]);
  return { user, ready };
}

export async function login(emailInput: string, password: string): Promise<AuthResult> {
  const email = normaliseEmail(emailInput);
  if (!email || !password) return { ok: false, error: "Please enter your email and password." };
  const account = readAccounts().find((item) => item.email === email);
  if (!account || (await hashPassword(account.salt, password)) !== account.passwordHash) return { ok: false, error: "Incorrect email or password." };
  writeValue<Session>(SESSION_KEY, { userId: account.id });
  return { ok: true, user: publicUser(account) };
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  accountType: AccountType;
  profession: string;
  institution: string;
  studyYear: string;
}

export async function register(input: RegisterInput): Promise<AuthResult> {
  const email = normaliseEmail(input.email);
  if (readAccounts().some((item) => item.email === email)) return { ok: false, error: "An account with this email already exists. Try logging in." };
  const salt = createId("salt");
  const account: Account = {
    id: createId("usr"), name: input.name.trim(), email, role: "student", accountType: input.accountType, profession: input.profession, institution: input.institution,
    studyYear: input.studyYear, experience: "", goal: "", onboarded: true, plan: "free", planStartedAt: null,
    salt, passwordHash: await hashPassword(salt, input.password), createdAt: new Date().toISOString(),
  };
  saveAccounts([...readAccounts(), account]);
  return { ok: true, user: publicUser(account) };
}

export function logout() {
  removeValue(SESSION_KEY);
}

/** Updates the signed-in user's profile or plan. */
export function updateUser(userId: string, changes: ProfileFields) {
  const accounts = readAccounts();
  if (!accounts.some((account) => account.id === userId)) return;
  saveAccounts(accounts.map((account) => (account.id === userId ? { ...account, ...changes } : account)));
}

/** Demo password reset: sets a new password for an existing account (no email is sent). */
export async function resetPassword(emailInput: string, password: string): Promise<AuthResult> {
  const email = normaliseEmail(emailInput);
  const accounts = readAccounts();
  const account = accounts.find((item) => item.email === email);
  if (!account) return { ok: false, error: "No account was found for that email address." };
  const salt = createId("salt");
  const updated = { ...account, salt, passwordHash: await hashPassword(salt, password) };
  saveAccounts(accounts.map((item) => (item.id === account.id ? updated : item)));
  return { ok: true, user: publicUser(updated) };
}

export function accountExists(emailInput: string) {
  return readAccounts().some((item) => item.email === normaliseEmail(emailInput));
}
