import { demoAdminProfile, demoStudentProfile, type StudentProfile } from "./demo-data";

export const DEMO_USER_COOKIE = "writexray_demo_role";

export function getMockUserFromRole(role: string | undefined): StudentProfile | null {
  if (role === "admin") {
    return demoAdminProfile;
  }
  if (role === "student" || role === "chiro" || role === "podiatry") {
    const profile = { ...demoStudentProfile };
    if (role === "chiro") {
      profile.profession = "Chiropractic";
      profile.name = "Alex Rivera";
      profile.email = "chiro@writexray.edu.au";
      profile.institution = "RMIT University (Melbourne)";
    } else if (role === "podiatry") {
      profile.profession = "Podiatry";
      profile.name = "Jordan Lee";
      profile.email = "podiatry@writexray.edu.au";
      profile.institution = "Queensland University of Technology (QUT)";
    }
    return profile;
  }
  return null;
}

export const DEMO_ACCOUNTS = [
  {
    role: "student",
    label: "🎓 Student (Radiography)",
    email: "student@writexray.edu.au",
    password: "demo123student",
    profession: "Radiography",
    uni: "University of Sydney (USYD)",
  },
  {
    role: "chiro",
    label: "🦴 Student (Chiropractic)",
    email: "chiro@writexray.edu.au",
    password: "demo123chiro",
    profession: "Chiropractic",
    uni: "RMIT University (Melbourne)",
  },
  {
    role: "podiatry",
    label: "⚡ Student (Podiatry)",
    email: "podiatry@writexray.edu.au",
    password: "demo123podiatry",
    profession: "Podiatry",
    uni: "QUT (Brisbane)",
  },
  {
    role: "admin",
    label: "🛡️ Educator / Admin",
    email: "admin@writexray.edu.au",
    password: "demo123admin",
    profession: "Radiography / Academic",
    uni: "Monash University / WriteXrayReports",
  },
];
