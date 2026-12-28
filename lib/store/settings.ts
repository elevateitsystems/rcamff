"use client";

import { useHasSession } from "@/lib/auth/store";
import { setQueryData, useQuery } from "@/lib/api/query";
import { meApi } from "@/lib/api/services";
import type { BodyRegion } from "@/lib/demo-data";
import type { ReportMode } from "@/lib/feedback/engine";

export interface UserSettings {
  defaultMode: ReportMode;
  coachGuidance: boolean;
  dailyGoal: number;
  practiceReminders: boolean;
  feedbackReady: boolean;
  newCases: boolean;
  weeklySummary: boolean;
  reducedMotion: boolean;
  /** Profile → Preferences */
  studyGoal: string;
  learningObjectives: string[];
  focusRegions: BodyRegion[];
  examDate: string;
}

export const defaultSettings: UserSettings = {
  defaultMode: "coach",
  coachGuidance: true,
  dailyGoal: 2,
  practiceReminders: true,
  feedbackReady: true,
  newCases: true,
  weeklySummary: false,
  reducedMotion: false,
  studyGoal: "",
  learningObjectives: [],
  focusRegions: [],
  examDate: "",
};

const KEY = "me/settings";

export function useSettingsQuery() {
  const hasSession = useHasSession();
  return useQuery<UserSettings>(hasSession ? KEY : null, meApi.settings);
}

/** The member's settings (GET /me/settings returns the defaults until they are first saved). */
export function useSettings(userId?: string): UserSettings {
  void userId;
  const data = useSettingsQuery().data;
  return data ? { ...defaultSettings, ...data } : defaultSettings;
}

export async function saveSettings(settings: UserSettings) {
  const saved = await meApi.saveSettings(settings);
  setQueryData<UserSettings>(KEY, saved ?? settings);
  return saved;
}
