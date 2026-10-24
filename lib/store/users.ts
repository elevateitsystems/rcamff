"use client";

import type { PlanId } from "@/lib/plans";
import { readValue, useStoredValue, writeValue } from "./local";

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  role: "student" | "admin";
  plan: PlanId;
  status: "active" | "suspended";
  joinedAt: string;
  lastActiveAt: string;
}

const USERS_KEY = "wxr:users";

// Built-in demo accounts. Members who sign in on this device are added automatically.
const seedUsers: UserRecord[] = [
  { id: "demo-student-writexray-edu-au", name: "Sarah Jenkins", email: "student@writexray.edu.au", role: "student", plan: "semester", status: "active", joinedAt: "2025-05-12T00:00:00.000Z", lastActiveAt: "2026-10-20T00:00:00.000Z" },
  { id: "demo-chiro-writexray-edu-au", name: "Alex Rivera", email: "chiro@writexray.edu.au", role: "student", plan: "semester", status: "active", joinedAt: "2025-08-03T00:00:00.000Z", lastActiveAt: "2026-10-18T00:00:00.000Z" },
  { id: "demo-podiatry-writexray-edu-au", name: "Jordan Lee", email: "podiatry@writexray.edu.au", role: "student", plan: "semester", status: "active", joinedAt: "2025-09-21T00:00:00.000Z", lastActiveAt: "2026-10-11T00:00:00.000Z" },
  { id: "demo-admin-writexray-edu-au", name: "Dr. Marcus Vance", email: "admin@writexray.edu.au", role: "admin", plan: "annual", status: "active", joinedAt: "2025-01-10T00:00:00.000Z", lastActiveAt: "2026-10-22T00:00:00.000Z" },
];

export function useUsers() {
  return useStoredValue(USERS_KEY, seedUsers);
}

export function saveUsers(users: UserRecord[]) {
  writeValue(USERS_KEY, users);
}

/** Records the signed-in member in the registry (name, plan and last activity). */
export function registerActivity(user: Pick<UserRecord, "id" | "name" | "email" | "role" | "plan">) {
  const users = readValue(USERS_KEY, seedUsers);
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
