export interface CaseItem {
  id: string;
  title: string;
  subtitle: string;
  modality: "X-Ray" | "CT" | "MRI";
  region: "Chest" | "Spine" | "Upper Extremity" | "Lower Extremity" | "Abdomen & Pelvis";
  pathology: string;
  difficulty: "Beginner" | "Intermediate" | "OSCE Exam Mode";
  targetProfessions: Array<"Radiography" | "Chiropractic" | "Podiatry" | "Medical">;
  imageUrl: string;
  secondaryImageUrl?: string;
  viewsAvailable: string[];
  patient: {
    age: number;
    gender: "Male" | "Female";
    examDate: string;
    clinicalHistory: string;
    indication: string;
    referrer: string;
  };
  goldStandard: {
    clinicalDetails: string;
    technique: string;
    findings: string;
    impression: string;
    author: string;
  };
  markingCriteria: Array<{
    criterion: string;
    maxPoints: number;
    category: "Technique" | "Anatomy" | "Pathology" | "Structure & Terminology";
    keyPoints: string[];
  }>;
  acceptedTerminology: string[];
  whyItMatters: {
    missedFinding: string;
    clinicalImpact: string;
    remediationTip: string;
  };
  averageCompletionMinutes: number;
  featured?: boolean;
}

export const demoCases: CaseItem[] = [
  {
    id: "chest-case-01",
    title: "Chest – Case 01: Right Middle Lobe Consolidation",
    subtitle: "Acute shortness of breath & fever",
    modality: "X-Ray",
    region: "Chest",
    pathology: "Pneumonia / Consolidation",
    difficulty: "Intermediate",
    targetProfessions: ["Radiography", "Medical"],
    imageUrl: "/assets/chest_xray.png",
    viewsAvailable: ["PA View", "Lateral View"],
    patient: {
      age: 58,
      gender: "Male",
      examDate: "02 Sep 2026",
      clinicalHistory: "58-year-old male presenting with a 4-day history of productive cough, fever (38.6°C), and right-sided pleuritic chest pain. Non-smoker.",
      indication: "Rule out pneumonia / consolidation.",
      referrer: "Dr. A. Taylor (Emergency Department, Royal Prince Alfred Hospital, Sydney)",
    },
    goldStandard: {
      clinicalDetails: "58M with fever, productive cough, and right pleuritic chest pain. Evaluate for parenchymal opacity.",
      technique: "Posteroanterior (PA) and lateral chest radiographs. Well-inspired, erect, non-rotated radiograph with good exposure.",
      findings: "Focal area of increased opacity in the right mid-zone with subtle air bronchograms, obscuring the right heart border (positive silhouette sign). The left lung field is clear. The cardiothoracic ratio is normal (<0.50). Hila are of normal size and position. Pleural spaces are clear with no pleural effusion or pneumothorax. Trachea is central. Osseous structures and soft tissues are unremarkable.",
      impression: "Right middle lobe consolidation, highly consistent with acute bacterial lobar pneumonia. No evidence of effusion or pneumothorax. Correlate with clinical findings and inflammatory markers.",
      author: "Dr. Elizabeth Vance, FRANZCR (Senior Thoracic Radiologist)",
    },
    markingCriteria: [
      {
        criterion: "Identification of Right Middle Lobe Opacity & Air Bronchograms",
        maxPoints: 35,
        category: "Pathology",
        keyPoints: ["Right mid-zone consolidation", "Air bronchograms present", "Obscuration of right cardiac border"],
      },
      {
        criterion: "Correct Silhouette Sign Interpretation",
        maxPoints: 20,
        category: "Anatomy",
        keyPoints: ["Identified right heart border obscuration indicating middle lobe localization"],
      },
      {
        criterion: "Evaluation of Negative Findings (Effusion, Pneumothorax, CTR)",
        maxPoints: 25,
        category: "Technique",
        keyPoints: ["Normal cardiothoracic ratio noted", "Costophrenic angles sharp", "No pneumothorax"],
      },
      {
        criterion: "Radiographic Terminology & Structured Impression",
        maxPoints: 20,
        category: "Structure & Terminology",
        keyPoints: ["Used 'focal opacity/consolidation' rather than 'shadow'", "Clinical correlation suggested"],
      },
    ],
    acceptedTerminology: [
      "Focal opacity",
      "Air bronchograms",
      "Silhouette sign",
      "Right middle lobe consolidation",
      "Costophrenic angle",
      "Cardiothoracic ratio",
    ],
    whyItMatters: {
      missedFinding: "Failing to recognize the silhouette sign of the right cardiac border.",
      clinicalImpact: "Misclassifying middle lobe pneumonia as lower lobe involvement changes anatomical localization and delays targeted therapy and monitoring.",
      remediationTip: "Remember: loss of the right cardiac border contour pinpoints pathology to the right middle lobe, whereas loss of the right hemidiaphragm pinpoints the right lower lobe.",
    },
    averageCompletionMinutes: 12,
    featured: true,
  },
  {
    id: "spine-case-02",
    title: "Cervical Spine – Case 02: Degenerative Spondylosis",
    subtitle: "Neck stiffness & unilateral arm pain",
    modality: "X-Ray",
    region: "Spine",
    pathology: "Degenerative Spondylosis / Foraminal Stenosis",
    difficulty: "Beginner",
    targetProfessions: ["Chiropractic", "Radiography", "Medical"],
    imageUrl: "/assets/xray_black.png",
    viewsAvailable: ["AP View", "Lateral View", "Oblique View"],
    patient: {
      age: 46,
      gender: "Female",
      examDate: "28 Aug 2026",
      clinicalHistory: "46-year-old female complaining of chronic cervical stiffness radiating down the C6 dermatome of the right arm for 3 months. Worse with neck extension.",
      indication: "Evaluate cervical spine alignment and intervertebral disc spaces.",
      referrer: "Dr. S. Miller (Chiropractic Clinic, Melbourne)",
    },
    goldStandard: {
      clinicalDetails: "46F with neck stiffness and right C6 radiculopathy. Assess cervical lordosis and foraminal alignment.",
      technique: "3-view Cervical Spine series (AP, Lateral, and Right/Left Oblique radiographs). Adequate visualization down to T1.",
      findings: "Loss of normal cervical lordosis with mild anterior antalgic posture. Loss of intervertebral disc height at C5/C6 and C6/C7 with anterior and posterior osteophyte formation. Neural foraminal narrowing observed at right C5/C6 on oblique view. Atlanto-dental interval (ADI) measures 2.0 mm (within normal limits). Facet joints show mild degenerative hypertrophy. Retropharyngeal soft tissues normal.",
      impression: "Cervical spondylosis most prominent at C5-C7 with right C5/C6 neural foraminal encroachment. No fracture or malalignment.",
      author: "Dr. Richard Thorne, DC, DACBR (Chiropractic Radiologist)",
    },
    markingCriteria: [
      {
        criterion: "Assessment of Cervical Alignment & Lordosis",
        maxPoints: 25,
        category: "Anatomy",
        keyPoints: ["Loss of physiological cervical lordosis noted"],
      },
      {
        criterion: "Identification of Disc Space Narrowing & Osteophytes at C5-C7",
        maxPoints: 35,
        category: "Pathology",
        keyPoints: ["C5/C6 disc space loss", "Anterior and posterior osteophytes"],
      },
      {
        criterion: "Neural Foraminal Stenosis Evaluation",
        maxPoints: 20,
        category: "Pathology",
        keyPoints: ["Right oblique foraminal stenosis recognized"],
      },
      {
        criterion: "Soft Tissue & ADI Safety Measurements",
        maxPoints: 20,
        category: "Technique",
        keyPoints: ["Normal ADI (<3mm)", "Soft tissue space within normal limits"],
      },
    ],
    acceptedTerminology: [
      "Cervical lordosis",
      "Osteophytosis",
      "Intervertebral disc space narrowing",
      "Neural foraminal stenosis",
      "Atlanto-dental interval",
    ],
    whyItMatters: {
      missedFinding: "Overlooking posterior osteophyte formation at C5/C6.",
      clinicalImpact: "Posterior osteophytes can cause spinal cord or nerve root compression, making force-heavy cervical manipulation contraindicated without neuro-examination.",
      remediationTip: "Always trace the posterior vertebral body line (George's Line) carefully to detect canal-encroaching posterior marginal spurring.",
    },
    averageCompletionMinutes: 15,
    featured: true,
  },
  {
    id: "wrist-case-03",
    title: "Wrist – Case 03: Distal Radius Colles' Fracture",
    subtitle: "FOOSH injury with wrist deformation",
    modality: "X-Ray",
    region: "Upper Extremity",
    pathology: "Fracture / Trauma",
    difficulty: "OSCE Exam Mode",
    targetProfessions: ["Radiography", "Podiatry", "Medical"],
    imageUrl: "/assets/xray_white.png",
    viewsAvailable: ["PA View", "Lateral View"],
    patient: {
      age: 64,
      gender: "Female",
      examDate: "01 Sep 2026",
      clinicalHistory: "64-year-old female presented to urgent care following a Fall On Outstretched Hand (FOOSH) while walking in the park. Severe pain, swelling, and dinner-fork deformity.",
      indication: "Assess right wrist for acute cortical fracture or displacement.",
      referrer: "Dr. K. Patel (Emergency Registrar, Brisbane General Hospital)",
    },
    goldStandard: {
      clinicalDetails: "64F post FOOSH with distal wrist pain and deformity. Rule out distal radius fracture.",
      technique: "Standard PA and Lateral radiographs of the right wrist.",
      findings: "Transverse fracture through the extra-articular distal radial metaphysis approximately 1.5 cm proximal to the radiocarpal joint. Dorsal angulation and dorsal displacement of the distal fracture fragment (Colles' type). Associated avulsion fracture of the ulnar styloid process. Radial inclination is reduced to 10 degrees (normal 20-25). Carpals are anatomically aligned. No scapholunate widening.",
      impression: "Acute dorsally displaced extra-articular distal radius fracture (Colles' fracture) with associated ulnar styloid avulsion. Orthopedic consultation advised for closed reduction.",
      author: "Dr. Chloe Jenkins, MBBS, FRANZCR",
    },
    markingCriteria: [
      {
        criterion: "Fracture Localization & Classification",
        maxPoints: 35,
        category: "Pathology",
        keyPoints: ["Extra-articular distal radius metaphysis", "Colles' type recognized"],
      },
      {
        criterion: "Description of Displacement & Angulation Direction",
        maxPoints: 25,
        category: "Pathology",
        keyPoints: ["Dorsal angulation specified", "Dorsal displacement identified"],
      },
      {
        criterion: "Detection of Associated Ulnar Styloid Avulsion",
        maxPoints: 20,
        category: "Anatomy",
        keyPoints: ["Ulnar styloid process fracture noted"],
      },
      {
        criterion: "Systematic Wrist Terminology & Alignment Checks",
        maxPoints: 20,
        category: "Structure & Terminology",
        keyPoints: ["Radial inclination referenced", "No scapholunate dissociation"],
      },
    ],
    acceptedTerminology: [
      "Extra-articular fracture",
      "Distal radial metaphysis",
      "Dorsal displacement",
      "Colles fracture",
      "Ulnar styloid avulsion",
      "Radial inclination",
    ],
    whyItMatters: {
      missedFinding: "Misidentifying dorsal displacement as volar (Smith's fracture).",
      clinicalImpact: "Volar displaced distal radius fractures require entirely different reduction mechanics and are frequently unstable, requiring operative fixation.",
      remediationTip: "Check the lateral view: look at which side of the radial shaft the distal fragment is tilted toward. Dorsal tilt = Colles; Volar tilt = Smith's.",
    },
    averageCompletionMinutes: 10,
    featured: true,
  },
  {
    id: "foot-case-04",
    title: "Foot – Case 04: 5th Metatarsal Base Fracture (Jones vs Avulsion)",
    subtitle: "Inversion ankle injury with lateral foot pain",
    modality: "X-Ray",
    region: "Lower Extremity",
    pathology: "Fracture / Trauma",
    difficulty: "Intermediate",
    targetProfessions: ["Podiatry", "Radiography", "Chiropractic"],
    imageUrl: "/assets/xray_black.png",
    viewsAvailable: ["AP View", "Oblique View", "Lateral View"],
    patient: {
      age: 29,
      gender: "Male",
      examDate: "30 Aug 2026",
      clinicalHistory: "29-year-old male amateur soccer player inverted his left foot during a match. Immediate point tenderness over the proximal 5th metatarsal and unable to weight bear.",
      indication: "Evaluate left foot for 5th metatarsal base fracture.",
      referrer: "Dr. M. Chen (Podiatric Surgeon, Adelaide)",
    },
    goldStandard: {
      clinicalDetails: "29M with inversion injury left foot. Assess 5th metatarsal tuberosity and metaphyseal-diaphyseal junction.",
      technique: "Left Foot 3-view series (AP, Oblique, Lateral).",
      findings: "Nondisplaced transverse lucency at the metaphyseal-diaphyseal junction of the proximal fifth metatarsal (Zone 2), extending into the intermetatarsal joint. No cortical step-off at the apophysis (normal longitudinal orientation). Lisfranc joint articulation is intact with normal alignment between 1st/2nd metatarsals and cuneiforms. Soft tissue swelling adjacent to the lateral border.",
      impression: "Acute Jones fracture (Zone 2 proximal 5th metatarsal fracture). High risk of non-union; non-weight-bearing management recommended.",
      author: "Dr. Harrison Ford, DPM, FACPS (Podiatric Radiographic Specialist)",
    },
    markingCriteria: [
      {
        criterion: "Specific Anatomical Zone Identification (Zone 1 vs Zone 2)",
        maxPoints: 35,
        category: "Anatomy",
        keyPoints: ["Identified Zone 2 / metaphyseal-diaphyseal junction"],
      },
      {
        criterion: "Distinction Between Pseudo-Jones (Avulsion) and True Jones Fracture",
        maxPoints: 25,
        category: "Pathology",
        keyPoints: ["Correctly classified as Jones fracture due to articular extension"],
      },
      {
        criterion: "Lisfranc Joint Alignment Verification",
        maxPoints: 20,
        category: "Technique",
        keyPoints: ["Confirmed tarsometatarsal alignment intact"],
      },
      {
        criterion: "Clinical Prognostic Communication",
        maxPoints: 20,
        category: "Structure & Terminology",
        keyPoints: ["High non-union risk mentioned", "Weight-bearing guidance suggested"],
      },
    ],
    acceptedTerminology: [
      "Jones fracture",
      "Metaphyseal-diaphyseal junction",
      "Tuberosity avulsion",
      "Lisfranc joint alignment",
      "Apophysis",
    ],
    whyItMatters: {
      missedFinding: "Confusing a Zone 2 Jones fracture with a simple Zone 1 tuberosity avulsion fracture.",
      clinicalImpact: "Zone 1 avulsions heal well with a walking boot, whereas Zone 2 Jones fractures have poor vascularity and frequently lead to non-union if loaded early.",
      remediationTip: "Trace the fracture line: Tuberosity avulsions stay proximal to the 4th-5th intermetatarsal articulation; Jones fractures enter the intermetatarsal joint space.",
    },
    averageCompletionMinutes: 12,
  },
];

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  role: "student" | "admin";
  profession: "Radiography" | "Chiropractic" | "Podiatry" | "Medical";
  institution: string;
  studyYear: string;
  avatarUrl?: string;
  casesCompleted: number;
  averageScore: number;
  streakDays: number;
  examReadinessScore: number;
  competencyRadar: {
    anatomy: number;
    pathology: number;
    terminology: number;
    structure: number;
    secondaryFindings: number;
  };
}

export const demoStudentProfile: StudentProfile = {
  id: "student-101",
  name: "Sarah Jenkins",
  email: "student@writexray.edu.au",
  role: "student",
  profession: "Radiography",
  institution: "University of Sydney (USYD)",
  studyYear: "3rd Year (B.Rad.Sci)",
  casesCompleted: 18,
  averageScore: 84,
  streakDays: 5,
  examReadinessScore: 88,
  competencyRadar: {
    anatomy: 88,
    pathology: 78,
    terminology: 85,
    structure: 92,
    secondaryFindings: 72,
  },
};

export const demoAdminProfile: StudentProfile = {
  id: "admin-901",
  name: "Dr. Marcus Vance",
  email: "admin@writexray.edu.au",
  role: "admin",
  profession: "Radiography",
  institution: "Monash University / WriteXrayReports Examiner Board",
  studyYear: "Academic Coordinator",
  casesCompleted: 142,
  averageScore: 96,
  streakDays: 42,
  examReadinessScore: 100,
  competencyRadar: {
    anatomy: 98,
    pathology: 96,
    terminology: 98,
    structure: 99,
    secondaryFindings: 94,
  },
};

export interface StudentReportSubmission {
  id: string;
  caseId: string;
  caseTitle: string;
  dateSubmitted: string;
  score: number;
  mode: "Coach" | "Examiner";
  status: "Completed" | "In Progress" | "Draft";
  mark: "High Distinction" | "Distinction" | "Credit" | null;
  timeSubmitted: string;
  region: string;
  viewsLabel: string;
  views: string[];
  favourite: boolean;
  feedbackReceived: boolean;
  submittedText: {
    clinicalDetails: string;
    technique: string;
    findings: string;
    impression: string;
  };
  feedback: {
    overallGrade: string;
    strengths: string[];
    weaknesses: string[];
    missedFindings: string[];
    whyItMatters: string;
    suggestedTerminology: Array<{ original: string; suggested: string }>;
    markingBreakdown: Array<{ criterion: string; score: number; maxScore: number }>;
  };
}

export const demoReportHistory: StudentReportSubmission[] = [
  {
    id: "rep-001",
    caseId: "chest-case-01",
    caseTitle: "Chest – Case 01: Right Middle Lobe Consolidation",
    dateSubmitted: "02 Sep 2026",
    score: 86,
    mode: "Coach",
    status: "Completed",
    mark: "High Distinction",
    timeSubmitted: "11:15 am",
    region: "Chest",
    viewsLabel: "PA & Lateral (2 Views)",
    views: ["PA View", "Lateral View"],
    favourite: true,
    feedbackReceived: true,
    submittedText: {
      clinicalDetails: "58-year-old male presenting with shortness of breath, fever and right sided pleuritic chest pain.",
      technique: "PA and lateral chest radiograph. Adequate inspiration.",
      findings: "There is an area of increased density in the right lung. It covers the middle zone and blurs out the right border of the heart. Air bronchograms are seen inside the opacity. Left lung is clear. Heart size is within normal limits. No pleural effusion or pneumothorax.",
      impression: "Right middle lobe pneumonia. Recommend clinical correlation and follow up radiograph after treatment.",
    },
    feedback: {
      overallGrade: "Grade A — High Pass (OSCE Exam Ready)",
      strengths: [
        "Accurately identified air bronchograms within the focal opacity.",
        "Recognized the right cardiac border obscuration (silhouette sign).",
        "Clear systematic structure with appropriate negative reporting.",
      ],
      weaknesses: [
        "Used generic term 'density' instead of accepted radiographic term 'focal parenchymal opacity'.",
      ],
      missedFindings: [
        "Minor elevation of the right hemidiaphragm secondary to volume loss.",
      ],
      whyItMatters:
        "Subtle volume loss can indicate early bronchial occlusion or atelectasis. Noting diaphragmatic position ensures full evaluation of pulmonary mechanics.",
      suggestedTerminology: [
        { original: "increased density", suggested: "focal parenchymal opacity / consolidation" },
        { original: "blurs out heart", suggested: "obscures right cardiac margin (positive silhouette sign)" },
      ],
      markingBreakdown: [
        { criterion: "Identification of Right Middle Lobe Opacity", score: 32, maxScore: 35 },
        { criterion: "Silhouette Sign Interpretation", score: 18, maxScore: 20 },
        { criterion: "Evaluation of Negative Findings", score: 22, maxScore: 25 },
        { criterion: "Radiographic Terminology & Structure", score: 14, maxScore: 20 },
      ],
    },
  },
  {
    id: "rep-002",
    caseId: "wrist-case-03",
    caseTitle: "Wrist – Case 03: Distal Radius Colles' Fracture",
    dateSubmitted: "29 Aug 2026",
    score: 74,
    mode: "Examiner",
    status: "Completed",
    mark: "Distinction",
    timeSubmitted: "4:28 pm",
    region: "Wrist",
    viewsLabel: "AP & Lateral (2 Views)",
    views: ["AP View", "Lateral View"],
    favourite: false,
    feedbackReceived: true,
    submittedText: {
      clinicalDetails: "64-year-old female post FOOSH fall with severe right wrist pain.",
      technique: "AP and Lateral right wrist X-rays.",
      findings: "Fracture line seen near the end of the radius bone. Distal piece is displaced dorsally. Soft tissue swelling present around wrist.",
      impression: "Distal radius fracture, likely Colles fracture. Suggest orthopedic review.",
    },
    feedback: {
      overallGrade: "Grade B — Pass (Requires Refinement)",
      strengths: [
        "Correctly recognized dorsal direction of fracture displacement.",
        "Correct anatomical identification of distal radius.",
      ],
      weaknesses: [
        "Omitted extra-articular vs intra-articular classification.",
        "Did not evaluate or report the ulnar styloid process.",
      ],
      missedFindings: [
        "Avulsion fracture of the ulnar styloid process.",
        "Loss of normal radial inclination angle.",
      ],
      whyItMatters:
        "An unaddressed ulnar styloid fracture or triangular fibrocartilage complex (TFCC) disruption can cause chronic radio-ulnar instability even after distal radius healing.",
      suggestedTerminology: [
        { original: "near the end of radius bone", suggested: "distal radial metaphysis" },
        { original: "distal piece", suggested: "distal fracture fragment" },
      ],
      markingBreakdown: [
        { criterion: "Fracture Localization & Classification", score: 28, maxScore: 35 },
        { criterion: "Displacement & Angulation Direction", score: 22, maxScore: 25 },
        { criterion: "Detection of Ulnar Styloid Avulsion", score: 8, maxScore: 20 },
        { criterion: "Systematic Terminology", score: 16, maxScore: 20 },
      ],
    },
  },
];

