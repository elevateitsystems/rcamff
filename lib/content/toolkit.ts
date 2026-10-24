export type ToolkitCategory = "Axial" | "Upper Limb" | "Lower Limb" | "Paediatric" | "Special";

export interface ChecklistSection {
  heading: string;
  items: string[];
}

export interface ToolkitResource {
  id: string;
  title: string;
  region: string;
  category: ToolkitCategory;
  copy: string;
  image: string;
  /** Downloadable file, when a final client-approved checklist has been supplied. */
  pdf?: string;
  /** In-page AABCS checklist (sample content pending the client-approved versions). */
  checklist: ChecklistSection[];
  tips: string[];
  status?: "published" | "draft";
}

export const toolkitCategories: ToolkitCategory[] = ["Axial", "Upper Limb", "Lower Limb", "Paediatric", "Special"];

export const toolkitResources: ToolkitResource[] = [
  {
    id: "chest-checklist", title: "Chest Reporting Checklist", region: "Chest", category: "Axial", image: "/assets/chest_xray.png",
    copy: "A quick-reference guide to systematically report chest radiographs.",
    checklist: [
      { heading: "Adequacy", items: ["Projection: PA or AP, erect or supine", "Inspiration: 6 anterior / 10 posterior ribs", "Rotation: clavicular heads equidistant from spinous processes", "Exposure: vertebrae just visible behind the heart"] },
      { heading: "Alignment", items: ["Trachea central", "Mediastinal contour and position", "Signs of volume loss or shift"] },
      { heading: "Bones", items: ["Ribs — trace each one", "Clavicles, scapulae and humeri", "Visible thoracic spine"] },
      { heading: "Cartilage / Joints", items: ["Costophrenic angles", "Visible shoulder and acromioclavicular joints"] },
      { heading: "Soft Tissues", items: ["Lungs zone by zone — compare left and right", "Heart borders and hemidiaphragms (silhouette sign)", "Heart size (CTR on PA)", "Hila, pleura, below the diaphragm"] },
      { heading: "Clinical Impression", items: ["Localise any abnormality", "Answer the clinical question", "Recommend follow-up only when it changes management"] },
    ],
    tips: ["Check the review areas: apices, behind the heart, below the diaphragm.", "Never apply the CTR threshold to an AP film."],
  },
  {
    id: "elbow-checklist", title: "Elbow Reporting Checklist", region: "Elbow", category: "Upper Limb", image: "/assets/chest_xray1.png",
    copy: "A systematic approach to elbow radiographs, including fat pads and alignment lines.",
    checklist: [
      { heading: "Adequacy", items: ["AP and true lateral (elbow flexed ~90°)", "Condyles superimposed on the lateral", "Exposure adequate for the fat pads"] },
      { heading: "Alignment", items: ["Anterior humeral line through the middle third of the capitellum", "Radiocapitellar line through the capitellum on every view"] },
      { heading: "Bones", items: ["Distal humerus and epicondyles", "Radial head and neck", "Olecranon and coronoid process"] },
      { heading: "Cartilage / Joints", items: ["Ulnohumeral and radiocapitellar joint spaces", "Articular congruity"] },
      { heading: "Soft Tissues", items: ["Anterior fat pad — normal or elevated?", "Posterior fat pad — visible?", "Supinator fat line and swelling"] },
      { heading: "Clinical Impression", items: ["Answer the trauma question", "Comment on soft-tissue signs of occult injury"] },
    ],
    tips: ["A visible posterior fat pad after trauma warrants a careful search for fracture."],
  },
  {
    id: "hand-wrist-checklist", title: "Hand & Wrist Reporting Checklist", region: "Wrist", category: "Upper Limb", image: "/assets/xray_white.png",
    copy: "A structured approach to hand and wrist radiographic assessment.",
    checklist: [
      { heading: "Adequacy", items: ["PA and true lateral (± oblique / scaphoid views)", "Positioning and exposure"] },
      { heading: "Alignment", items: ["Radial inclination and volar tilt", "Carpal arcs (Gilula)", "Scapholunate interval"] },
      { heading: "Bones", items: ["Distal radius and ulna, including both styloids", "Every carpal bone — especially the scaphoid", "Metacarpals and phalanges"] },
      { heading: "Cartilage / Joints", items: ["Radiocarpal and distal radioulnar joints", "Intercarpal and carpometacarpal spaces"] },
      { heading: "Soft Tissues", items: ["Pronator quadratus fat plane", "Scaphoid fat stripe", "Swelling and foreign bodies"] },
      { heading: "Clinical Impression", items: ["Location, pattern, articular involvement and displacement", "Associated injuries"] },
    ],
    tips: ["After finding a distal radius fracture, deliberately check the ulnar styloid and carpus."],
  },
  {
    id: "knee-checklist", title: "Knee Reporting Checklist", region: "Knee", category: "Lower Limb", image: "/assets/xray_black.png",
    copy: "A consistent checklist for systematic knee radiograph reporting.",
    checklist: [
      { heading: "Adequacy", items: ["Weight-bearing status", "AP, lateral (± skyline / horizontal-beam lateral)", "Rotation and exposure"] },
      { heading: "Alignment", items: ["Varus / valgus", "Patellar position and height", "Tibiofemoral subluxation"] },
      { heading: "Bones", items: ["Femoral condyles and tibial plateau", "Patella and fibular head", "Bone density"] },
      { heading: "Cartilage / Joints", items: ["Medial, lateral and patellofemoral compartments separately", "Osteophytes and subchondral sclerosis"] },
      { heading: "Soft Tissues", items: ["Suprapatellar effusion", "Fat-fluid level on horizontal-beam views", "Calcification"] },
      { heading: "Clinical Impression", items: ["Summarise by compartment or injury", "State whether an acute abnormality is present"] },
    ],
    tips: ["A lipohaemarthrosis implies an intra-articular fracture even if none is visible."],
  },
  {
    id: "ankle-checklist", title: "Ankle Reporting Checklist", region: "Ankle", category: "Lower Limb", image: "/assets/xray_white.png",
    copy: "Assess the mortise, malleoli and talar dome in a consistent order.",
    checklist: [
      { heading: "Adequacy", items: ["AP, mortise and lateral", "Mortise shows the joint space all around the talus"] },
      { heading: "Alignment", items: ["Talus centred under the tibial plafond", "Medial clear space", "Tibiofibular overlap"] },
      { heading: "Bones", items: ["Medial, lateral and posterior malleoli", "Talar dome", "Base of fifth metatarsal and calcaneus"] },
      { heading: "Cartilage / Joints", items: ["Uniform tibiotalar joint space", "Talar dome articular surface"] },
      { heading: "Soft Tissues", items: ["Site of swelling", "Anterior effusion on the lateral"] },
      { heading: "Clinical Impression", items: ["Injury and mortise congruity", "Stability considerations"] },
    ],
    tips: ["When you find a fibular fracture, always check the medial side of the ankle."],
  },
  {
    id: "shoulder-checklist", title: "Shoulder Reporting Checklist", region: "Shoulder", category: "Upper Limb", image: "/assets/xray_black.png",
    copy: "A practical checklist for systematic shoulder radiograph interpretation.",
    checklist: [
      { heading: "Adequacy", items: ["Two orthogonal projections (AP + Y or axial)", "Positioning limitations", "Exposure"] },
      { heading: "Alignment", items: ["Humeral head relative to the glenoid on each view", "Acromioclavicular joint", "Acromiohumeral interval"] },
      { heading: "Bones", items: ["Humeral head contour", "Glenoid rim", "Clavicle, acromion, coracoid and scapula"] },
      { heading: "Cartilage / Joints", items: ["Glenohumeral congruity", "AC joint space"] },
      { heading: "Soft Tissues", items: ["Swelling", "Calcific tendinopathy", "Visible lung apex"] },
      { heading: "Clinical Impression", items: ["Alignment plus any associated bony injury", "Post-reduction imaging when relevant"] },
    ],
    tips: ["A single AP can miss a posterior dislocation — insist on a second projection."],
  },
];
