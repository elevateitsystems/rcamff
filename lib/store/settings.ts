"use client";

import type { BodyRegion } from "@/lib/demo-data";
import type { ReportMode } from "@/lib/feedback/engine";
import { useStoredValue, writeValue } from "./local";
import { userPrefix } from "./reports";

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

const settingsKey = (userId: string) => `${userPrefix(userId)}settings`;

export function useSettings(userId: string): UserSettings {
  const stored = useStoredValue<Partial<UserSettings>>(settingsKey(userId), defaultSettings);
  return stored === defaultSettings ? defaultSettings : { ...defaultSettings, ...stored };
}

export function saveSettings(userId: string, settings: UserSettings) {
  writeValue(settingsKey(userId), settings);
}
