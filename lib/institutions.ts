// Institutions offered in the student/educator registration flow (alphabetical, "not listed" last).
const listed = [
  "Auckland University of Technology",
  "Australian Chiropractic College (ACC) Adelaide",
  "Australian Chiropractic College (ACC) Melbourne",
  "Central Queensland University (CQU)",
  "Curtin University",
  "Macquarie University",
  "Monash University",
  "Murdoch University",
  "New Zealand College of Chiropractic (NZCC)",
  "Queensland University of Technology",
  "RMIT University",
  "University College Dublin",
  "University of Birmingham",
  "University of Leeds",
  "University of South Australia",
  "University of Sydney",
  "University of Toronto",
  "Victoria University (VU)",
];

export const INSTITUTION_NOT_LISTED = "Institution not listed";

export const institutions = [...listed.sort((a, b) => a.localeCompare(b)), INSTITUTION_NOT_LISTED];
