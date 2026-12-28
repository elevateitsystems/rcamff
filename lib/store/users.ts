"use client";

import { invalidate, setQueryData, getQueryData, useQuery } from "@/lib/api/query";
import { adminApi } from "@/lib/api/services";
import type { CreditedCase, FacultyView, MemberView } from "@/lib/api/types";
import type { Designation } from "@/lib/faculty";

// Admin member management. Sign-in accounts (students and admins) and faculty (contributors,
// reviewers and advisors credited on cases, who cannot sign in) are separate on the backend.

export type Member = MemberView;
export type Faculty = FacultyView;

const MEMBERS_KEY = "admin/members";
const FACULTY_KEY = "admin/faculty";

export function useMembers() {
  return useQuery<Member[]>(MEMBERS_KEY, adminApi.members);
}

export async function setMemberStatus(id: string, status: Member["status"]) {
  const member = await adminApi.setMemberStatus(id, status);
  setQueryData<Member[]>(MEMBERS_KEY, (current) => (current ?? []).map((item) => (item.id === id ? member : item)));
  invalidate("admin/dashboard");
  return member;
}

/** Adds an admin (super admin only). They receive an email link to choose a password. */
export async function createAdmin(name: string, email: string) {
  const member = await adminApi.createAdmin(name, email);
  setQueryData<Member[]>(MEMBERS_KEY, (current) => [member, ...(current ?? [])]);
  invalidate("admin/dashboard");
  return member;
}

/** Super admin only: a new setup link for an admin who has no password yet (`canSignIn: false`). */
export const resendSetupLink = (id: string) => adminApi.resendSetupLink(id);

/** Every faculty member, active and inactive. */
export function useFaculty() {
  return useQuery<Faculty[]>(FACULTY_KEY, () => adminApi.faculty());
}

export interface FacultyInput {
  name?: string;
  email?: string | null;
  credentials?: string;
  designation?: Designation | null;
  founding?: boolean;
  active?: boolean;
}

function storeFaculty(member: Faculty) {
  const current = getQueryData<Faculty[]>(FACULTY_KEY);
  setQueryData<Faculty[]>(FACULTY_KEY, current?.some((item) => item.id === member.id) ? current.map((item) => (item.id === member.id ? member : item)) : [member, ...(current ?? [])]);
  invalidate("admin/dashboard");
  // Case attribution shown to students changes with the faculty record.
  invalidate((key) => key.startsWith("content/case"));
}

export async function createFaculty(input: FacultyInput & { name: string }) {
  const member = await adminApi.createFaculty(input);
  storeFaculty(member);
  return member;
}

export async function updateFaculty(id: string, input: FacultyInput) {
  const member = await adminApi.updateFaculty(id, input);
  storeFaculty(member);
  return member;
}

export async function deleteFaculty(id: string) {
  await adminApi.deleteFaculty(id);
  setQueryData<Faculty[]>(FACULTY_KEY, (current) => (current ?? []).filter((item) => item.id !== id));
  invalidate("admin/dashboard");
}

export function useFacultyCredits(id: string | null) {
  return useQuery<CreditedCase[]>(id ? `admin/faculty-credits/${id}` : null, () => adminApi.facultyCredits(id!));
}
