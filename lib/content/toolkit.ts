export type ToolkitCategory = "Axial" | "Upper Limb" | "Lower Limb" | "Paediatric" | "Special Examinations" | "Fracture";

export const toolkitCategories: ToolkitCategory[] = ["Axial", "Upper Limb", "Lower Limb", "Paediatric", "Special Examinations", "Fracture"];

/**
 * Reporting Toolkit = a library of the client's completed PDF checklists (GET /toolkit). Nothing is generated
 * here: a checklist is downloadable once its `pdfStatus` is "ready" (GET /toolkit/{id}/download).
 */
export const TOOLKIT_PDF_FOLDER = "/toolkit";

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
