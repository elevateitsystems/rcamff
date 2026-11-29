"use client";

import { useMemo } from "react";
import type { Designation } from "@/lib/faculty";
import type { PlanId } from "@/lib/plans";
import { createId, readValue, useStoredValue, writeValue } from "./local";

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  role: "student" | "admin" | "educator";
  plan: PlanId;
  status: "active" | "suspended";
  joinedAt: string;
  lastActiveAt: string;
  /** Post-nominals shown on academic attributions, e.g. "BMedSc (Hons), DACBR". */
  credentials?: string;
  /** Academic designation assigned by an admin. */
  designation?: Designation;
  /** Shown as "Founding …" on attributions. */
  founding?: boolean;
}

const USERS_KEY = "wxr:users";

// Faculty demo members credited on cases (contributors, reviewers and advisors).
export const facultySeed: UserRecord[] = [
  { id: "fac-samantha-reyes", name: "Dr. Samantha Reyes", email: "s.reyes@writexrayreports.com", role: "educator", plan: "annual", status: "active", joinedAt: "2024-11-04T00:00:00.000Z", lastActiveAt: "2026-11-20T00:00:00.000Z", credentials: "BMedSc (Hons), DACBR", designation: "gold-standard-contributor", founding: true },
  { id: "fac-michael-carter", name: "Dr. Michael Carter", email: "m.carter@writexrayreports.com", role: "educator", plan: "annual", status: "active", joinedAt: "2024-11-04T00:00:00.000Z", lastActiveAt: "2026-11-18T00:00:00.000Z", credentials: "FRANZCR", designation: "senior-clinical-reviewer" },
  { id: "fac-priya-nair", name: "Dr. Priya Nair", email: "p.nair@writexrayreports.com", role: "educator", plan: "annual", status: "active", joinedAt: "2025-02-17T00:00:00.000Z", lastActiveAt: "2026-11-12T00:00:00.000Z", credentials: "BChiro, MChiro, DACBR", designation: "gold-standard-contributor" },
  { id: "fac-james-oconnell", name: "Dr. James O'Connell", email: "j.oconnell@writexrayreports.com", role: "educator", plan: "annual", status: "active", joinedAt: "2025-03-02T00:00:00.000Z", lastActiveAt: "2026-11-09T00:00:00.000Z", credentials: "MBBS, FRANZCR", designation: "senior-clinical-reviewer" },
  { id: "fac-daniel-kim", name: "Dr. Daniel Kim", email: "d.kim@writexrayreports.com", role: "educator", plan: "annual", status: "active", joinedAt: "2025-04-22T00:00:00.000Z", lastActiveAt: "2026-11-15T00:00:00.000Z", credentials: "DC, DACBR", designation: "gold-standard-contributor" },
  { id: "fac-thomas-walsh", name: "Dr. Thomas Walsh", email: "t.walsh@writexrayreports.com", role: "educator", plan: "annual", status: "active", joinedAt: "2025-05-08T00:00:00.000Z", lastActiveAt: "2026-11-05T00:00:00.000Z", credentials: "MBChB, FRCR", designation: "senior-clinical-reviewer" },
  { id: "fac-helen-brooks", name: "Assoc. Prof. Helen Brooks", email: "h.brooks@writexrayreports.com", role: "educator", plan: "annual", status: "active", joinedAt: "2024-11-04T00:00:00.000Z", lastActiveAt: "2026-11-02T00:00:00.000Z", credentials: "PhD, MMedRad", designation: "educational-advisor", founding: true },
  { id: "fac-olivia-grant", name: "Dr. Olivia Grant", email: "o.grant@writexrayreports.com", role: "educator", plan: "annual", status: "active", joinedAt: "2025-07-14T00:00:00.000Z", lastActiveAt: "2026-10-28T00:00:00.000Z", credentials: "BAppSc (MRS), PhD", designation: "educational-advisor" },
  { id: "fac-rebecca-tan", name: "Dr. Rebecca Tan", email: "r.tan@writexrayreports.com", role: "educator", plan: "annual", status: "active", joinedAt: "2025-09-30T00:00:00.000Z", lastActiveAt: "2026-10-24T00:00:00.000Z", credentials: "BChiro, MSc (Clin Rad)" },
];

// Built-in demo accounts. Members who sign in on this device are added automatically.
const seedUsers: UserRecord[] = [
  { id: "demo-student-writexray-edu-au", name: "Sarah Jenkins", email: "student@writexray.edu.au", role: "student", plan: "semester", status: "active", joinedAt: "2025-05-12T00:00:00.000Z", lastActiveAt: "2026-10-20T00:00:00.000Z" },
  { id: "demo-chiro-writexray-edu-au", name: "Alex Rivera", email: "chiro@writexray.edu.au", role: "student", plan: "semester", status: "active", joinedAt: "2025-08-03T00:00:00.000Z", lastActiveAt: "2026-10-18T00:00:00.000Z" },
  { id: "demo-podiatry-writexray-edu-au", name: "Jordan Lee", email: "podiatry@writexray.edu.au", role: "student", plan: "semester", status: "active", joinedAt: "2025-09-21T00:00:00.000Z", lastActiveAt: "2026-10-11T00:00:00.000Z" },
  { id: "demo-admin-writexray-edu-au", name: "Dr. Marcus Vance", email: "admin@writexray.edu.au", role: "admin", plan: "annual", status: "active", joinedAt: "2025-01-10T00:00:00.000Z", lastActiveAt: "2026-10-22T00:00:00.000Z" },
  ...facultySeed,
];

/** Registries saved before faculty members existed get the faculty seed appended. */
function withFaculty(users: UserRecord[]) {
  const missing = facultySeed.filter((seed) => !users.some((user) => user.id === seed.id));
  return missing.length ? [...users, ...missing] : users;
}

export function useUsers() {
  const stored = useStoredValue(USERS_KEY, seedUsers);
  return useMemo(() => withFaculty(stored), [stored]);
}

export function readUsers() {
  return withFaculty(readValue(USERS_KEY, seedUsers));
}

export function saveUsers(users: UserRecord[]) {
  writeValue(USERS_KEY, users);
}

/** Members who can be credited on cases (everyone except students). */
export function facultyMembers(users: UserRecord[]) {
  return users.filter((user) => user.role !== "student");
}

export type MemberInput = Pick<UserRecord, "name" | "email" | "role" | "credentials" | "designation" | "founding">;

export function createMember(input: MemberInput) {
  const users = readUsers();
  const now = new Date().toISOString();
  const member: UserRecord = { ...input, id: createId("mbr"), plan: "free", status: "active", joinedAt: now, lastActiveAt: now };
  saveUsers([member, ...users]);
  return member;
}

export function updateMember(id: string, changes: Partial<MemberInput>) {
  saveUsers(readUsers().map((user) => (user.id === id ? { ...user, ...changes } : user)));
}

/** Records the signed-in member in the registry (name, plan and last activity). */
export function registerActivity(user: Pick<UserRecord, "id" | "name" | "email" | "role" | "plan">) {
  const users = readUsers();
  const now = new Date().toISOString();
  const existing = users.find((entry) => entry.id === user.id || entry.email === user.email);
  if (existing) {
    // Only rewrite storage when something visible changed, to avoid needless re-renders.
    const stale = Date.now() - Date.parse(existing.lastActiveAt) > 60 * 60 * 1000;
    if (!stale && existing.name === user.name && existing.plan === user.plan) return existing;
    const updated = { ...existing, ...user, lastActiveAt: now };
    saveUsers(users.map((entry) => (entry === existing ? updated : entry)));
    return updated;
  }
  const created: UserRecord = { ...user, status: "active", joinedAt: now, lastActiveAt: now };
  saveUsers([created, ...users]);
  return created;
}

export function findUser(users: UserRecord[], id: string, email: string) {
  return users.find((entry) => entry.id === id || entry.email === email);
}
