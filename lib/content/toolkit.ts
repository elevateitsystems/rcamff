export type ToolkitCategory = "Axial" | "Upper Limb" | "Lower Limb" | "Paediatric" | "Special Examinations" | "Fracture";

export const toolkitCategories: ToolkitCategory[] = ["Axial", "Upper Limb", "Lower Limb", "Paediatric", "Special Examinations", "Fracture"];

/**
 * Reporting Toolkit = a library of the client's completed PDF checklists. Nothing is generated here.
 *
 * Connecting the real files later:
 *  1. Put each supplied PDF in /public/toolkit using the file name in its `pdf` path (or change the
 *     path / use a full URL, e.g. a Google Drive link or the future API's file URL).
 *  2. Set that checklist's `pdfStatus` to "ready".
 * The PDFs themselves must never be edited or re-created by the app.
 */
export const TOOLKIT_PDF_FOLDER = "/toolkit";
const pdfPath = (id: string) => `${TOOLKIT_PDF_FOLDER}/${id}.pdf`;

export interface ToolkitResource {
  id: string;
  title: string;
  category: ToolkitCategory;
  /** Where the client's PDF lives (path in /public or a full URL). */
  pdf: string;
  /** "placeholder" until the client's real PDF has been added. */
  pdfStatus: "placeholder" | "ready";
  /** Optional preview image of the PDF's first page. */
  thumbnail?: string;
  status?: "published" | "draft";
}

export const toolkitResources: ToolkitResource[] = [
  { id: "chest-reporting-checklist", title: "Chest Reporting Checklist", category: "Axial", pdf: pdfPath("chest-reporting-checklist"), pdfStatus: "placeholder" },
  { id: "cervical-spine-reporting-checklist", title: "Cervical Spine Reporting Checklist", category: "Axial", pdf: pdfPath("cervical-spine-reporting-checklist"), pdfStatus: "placeholder" },
  { id: "thoracic-spine-reporting-checklist", title: "Thoracic Spine Reporting Checklist", category: "Axial", pdf: pdfPath("thoracic-spine-reporting-checklist"), pdfStatus: "placeholder" },
  { id: "lumbar-spine-reporting-checklist", title: "Lumbar Spine Reporting Checklist", category: "Axial", pdf: pdfPath("lumbar-spine-reporting-checklist"), pdfStatus: "placeholder" },
  { id: "sacrum-and-coccyx-reporting-checklist", title: "Sacrum & Coccyx Reporting Checklist", category: "Axial", pdf: pdfPath("sacrum-and-coccyx-reporting-checklist"), pdfStatus: "placeholder" },
  { id: "pelvis-reporting-checklist", title: "Pelvis Reporting Checklist", category: "Axial", pdf: pdfPath("pelvis-reporting-checklist"), pdfStatus: "placeholder" },
  { id: "shoulder-reporting-checklist", title: "Shoulder Reporting Checklist", category: "Upper Limb", pdf: pdfPath("shoulder-reporting-checklist"), pdfStatus: "placeholder" },
  { id: "clavicle-reporting-checklist", title: "Clavicle Reporting Checklist", category: "Upper Limb", pdf: pdfPath("clavicle-reporting-checklist"), pdfStatus: "placeholder" },
  { id: "ac-joint-reporting-checklist", title: "AC Joint Reporting Checklist", category: "Upper Limb", pdf: pdfPath("ac-joint-reporting-checklist"), pdfStatus: "placeholder" },
  { id: "scapula-reporting-checklist", title: "Scapula Reporting Checklist", category: "Upper Limb", pdf: pdfPath("scapula-reporting-checklist"), pdfStatus: "placeholder" },
  { id: "humerus-reporting-checklist", title: "Humerus Reporting Checklist", category: "Upper Limb", pdf: pdfPath("humerus-reporting-checklist"), pdfStatus: "placeholder" },
  { id: "elbow-reporting-checklist", title: "Elbow Reporting Checklist", category: "Upper Limb", pdf: pdfPath("elbow-reporting-checklist"), pdfStatus: "placeholder" },
  { id: "forearm-reporting-checklist", title: "Forearm Reporting Checklist", category: "Upper Limb", pdf: pdfPath("forearm-reporting-checklist"), pdfStatus: "placeholder" },
  { id: "wrist-reporting-checklist", title: "Wrist Reporting Checklist", category: "Upper Limb", pdf: pdfPath("wrist-reporting-checklist"), pdfStatus: "placeholder" },
  { id: "hand-reporting-checklist", title: "Hand Reporting Checklist", category: "Upper Limb", pdf: pdfPath("hand-reporting-checklist"), pdfStatus: "placeholder" },
  { id: "hip-reporting-checklist", title: "Hip Reporting Checklist", category: "Lower Limb", pdf: pdfPath("hip-reporting-checklist"), pdfStatus: "placeholder" },
  { id: "femur-reporting-checklist", title: "Femur Reporting Checklist", category: "Lower Limb", pdf: pdfPath("femur-reporting-checklist"), pdfStatus: "placeholder" },
  { id: "knee-reporting-checklist", title: "Knee Reporting Checklist", category: "Lower Limb", pdf: pdfPath("knee-reporting-checklist"), pdfStatus: "placeholder" },
  { id: "tibia-and-fibula-reporting-checklist", title: "Tibia & Fibula Reporting Checklist", category: "Lower Limb", pdf: pdfPath("tibia-and-fibula-reporting-checklist"), pdfStatus: "placeholder" },
  { id: "ankle-reporting-checklist", title: "Ankle Reporting Checklist", category: "Lower Limb", pdf: pdfPath("ankle-reporting-checklist"), pdfStatus: "placeholder" },
  { id: "foot-reporting-checklist", title: "Foot Reporting Checklist", category: "Lower Limb", pdf: pdfPath("foot-reporting-checklist"), pdfStatus: "placeholder" },
  { id: "paediatric-hip-reporting-checklist", title: "Paediatric Hip Reporting Checklist", category: "Paediatric", pdf: pdfPath("paediatric-hip-reporting-checklist"), pdfStatus: "placeholder" },
  { id: "paediatric-elbow-reporting-checklist", title: "Paediatric Elbow Reporting Checklist", category: "Paediatric", pdf: pdfPath("paediatric-elbow-reporting-checklist"), pdfStatus: "placeholder" },
  { id: "paediatric-knee-reporting-checklist", title: "Paediatric Knee Reporting Checklist", category: "Paediatric", pdf: pdfPath("paediatric-knee-reporting-checklist"), pdfStatus: "placeholder" },
  { id: "paediatric-foot-reporting-checklist", title: "Paediatric Foot Reporting Checklist", category: "Paediatric", pdf: pdfPath("paediatric-foot-reporting-checklist"), pdfStatus: "placeholder" },
  { id: "paediatric-growth-plate-reporting-checklist", title: "Paediatric Growth Plate Reporting Checklist", category: "Paediatric", pdf: pdfPath("paediatric-growth-plate-reporting-checklist"), pdfStatus: "placeholder" },
  { id: "scoliosis-reporting-checklist", title: "Scoliosis Reporting Checklist", category: "Special Examinations", pdf: pdfPath("scoliosis-reporting-checklist"), pdfStatus: "placeholder" },
  { id: "leg-length-reporting-checklist", title: "Leg Length Reporting Checklist", category: "Special Examinations", pdf: pdfPath("leg-length-reporting-checklist"), pdfStatus: "placeholder" },
  { id: "bone-age-reporting-checklist", title: "Bone Age Reporting Checklist", category: "Special Examinations", pdf: pdfPath("bone-age-reporting-checklist"), pdfStatus: "placeholder" },
  { id: "long-bone-survey-reporting-checklist", title: "Long Bone Survey Reporting Checklist", category: "Special Examinations", pdf: pdfPath("long-bone-survey-reporting-checklist"), pdfStatus: "placeholder" },
  { id: "trauma-series-reporting-checklist", title: "Trauma Series Reporting Checklist", category: "Special Examinations", pdf: pdfPath("trauma-series-reporting-checklist"), pdfStatus: "placeholder" },
  { id: "fracture-reporting-checklist", title: "Fracture Reporting Checklist", category: "Fracture", pdf: pdfPath("fracture-reporting-checklist"), pdfStatus: "placeholder" },
];
