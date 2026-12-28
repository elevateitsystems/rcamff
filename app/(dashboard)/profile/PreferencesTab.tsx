"use client";

import { useState } from "react";
import { Check, Compass, Flag, Save, Target } from "lucide-react";
import { useSessionUser } from "@/app/components/SessionProvider";
import { type BodyRegion } from "@/lib/demo-data";
import { useRegions } from "@/lib/store/regions";
import { saveSettings, useSettings, useSettingsQuery, type UserSettings } from "@/lib/store/settings";
import { Card, CardHead } from "./ProfileCard";

const goals = ["Build reporting confidence", "Prepare for placement", "Prepare for exams / OSCEs", "Maintain professional skills"];
const objectives = ["Report systematically using AABCS", "Use precise radiographic terminology", "Write concise clinical impressions", "Recognise subtle soft-tissue signs", "Improve accuracy under time pressure", "Assess technical adequacy"];

export function PreferencesTab() {
  const regions = useRegions();
  const user = useSessionUser();
  const settingsQuery = useSettingsQuery();
  const stored = useSettings(user.id);
  const [draft, setDraft] = useState<UserSettings | null>(null);
  const [saving, setSaving] = useState(false);
  const settings = draft ?? stored;
  const update = (changes: Partial<UserSettings>) => setDraft({ ...settings, ...changes });
  const toggle = <T extends string>(list: T[], value: T) => (list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);

  const save = async () => {
    if (saving) return;
    setSaving(true);
    try {
      await saveSettings(settings);
      setDraft(null);
    } catch {
      // The failure is reported by the shared notification layer.
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <div className="pf-grid pf-prefs">
        <div className="pf-col">
          <Card>
            <CardHead icon={Flag} title="Study goal" hint="What you're working towards." />
            <div className="pf-chips" style={{ marginTop: 16 }} role="radiogroup" aria-label="Study goal">
              {goals.map((goal) => <button key={goal} type="button" role="radio" aria-checked={settings.studyGoal === goal} onClick={() => update({ studyGoal: goal })} className={`pf-chip ${settings.studyGoal === goal ? "selected" : ""}`}>{settings.studyGoal === goal && <Check size={14} />}{goal}</button>)}
            </div>
            <label className="pf-field"><span>Exam or placement date (optional)</span><input type="date" value={settings.examDate} onChange={(event) => update({ examDate: event.target.value })} className="pf-control" /></label>
          </Card>
        </div>
        <div className="pf-col">
          <Card>
            <CardHead icon={Target} title="Learning objectives" hint="Choose the skills you want to focus on." />
            <div className="pf-chips" style={{ marginTop: 16 }}>
              {objectives.map((objective) => { const on = settings.learningObjectives.includes(objective); return <button key={objective} type="button" aria-pressed={on} onClick={() => update({ learningObjectives: toggle(settings.learningObjectives, objective) })} className={`pf-chip ${on ? "selected" : ""}`}>{on && <Check size={14} />}{objective}</button>; })}
            </div>
          </Card>
        </div>
        <div className="pf-col">
          <Card>
            <CardHead icon={Compass} title="Preferred practice areas" hint="Body regions you want to practise most." />
            <div className="pf-chips" style={{ marginTop: 16 }}>
              {regions.map(({ region }) => { const on = settings.focusRegions.includes(region); return <button key={region} type="button" aria-pressed={on} onClick={() => update({ focusRegions: toggle<BodyRegion>(settings.focusRegions, region) })} className={`pf-chip ${on ? "selected" : ""}`}>{on && <Check size={14} />}{region}</button>; })}
            </div>
            <div className="pf-setting"><span>Daily practice goal</span><div className="pf-chips">{[1, 2, 3].map((count) => <button key={count} type="button" aria-pressed={settings.dailyGoal === count} onClick={() => update({ dailyGoal: count })} className={`pf-chip ${settings.dailyGoal === count ? "selected" : ""}`}>{count} report{count > 1 ? "s" : ""}</button>)}</div></div>
          </Card>
        </div>
      </div>
      <div className="pf-actions" style={{ justifyContent: "flex-end" }}>
        {draft && <button type="button" onClick={() => setDraft(null)} className="pf-btn secondary">Discard changes</button>}
        <button type="button" onClick={save} disabled={!draft || !settingsQuery.data || saving} className="pf-btn primary"><Save size={16} /> {saving ? "Saving…" : "Save preferences"}</button>
      </div>
    </>
  );
}
