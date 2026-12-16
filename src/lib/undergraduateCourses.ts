export type Course = {
  code: string;
  title: string;
  units: number;
  prerequisites?: string[];
  elective?: boolean;
};

export type Level = { level: number; firstSemester: Course[]; secondSemester: Course[] };

export const undergraduateLevels: Level[] = [
  {
    level: 100,
    firstSemester: [
      { code: "GST 111", title: "Communication in English", units: 2 },
      { code: "COS 111", title: "Introduction to Computing Sciences", units: 3 },
      { code: "MTH 111", title: "General Mathematics I", units: 2 },
      { code: "BIO 111", title: "General Biology I", units: 2 },
      { code: "BIO 117", title: "General Biology Practical I", units: 1 },
      { code: "CHM 111", title: "General Chemistry I", units: 2 },
      { code: "CHM 117", title: "General Chemistry Practical I", units: 1 },
      { code: "PHY 111", title: "General Physics I", units: 2 },
      { code: "PHY 117", title: "General Physics Practical I", units: 1 },
    ],
    secondSemester: [
      { code: "GST 121", title: "Nigerian Peoples and Culture", units: 2 },
      { code: "MTH 121", title: "General Mathematics II", units: 2 },
      { code: "BIO 121", title: "General Biology II", units: 2 },
      { code: "BIO 128", title: "General Biology Practical II", units: 1 },
      { code: "CHM 121", title: "General Chemistry II", units: 2 },
      { code: "CHM 128", title: "General Chemistry Practical II", units: 1 },
      { code: "PHY 121", title: "General Physics II", units: 3 },
      { code: "PHY 122", title: "General Physics Practical II", units: 1 },
      { code: "UNIUYO CHM 123", title: "Green Chemistry and Toxicology", units: 2 },
    ],
  },
  {
    level: 200,
    firstSemester: [
      { code: "GST 211", title: "Entrepreneurial Studies I", units: 2 },
      { code: "CHM 211", title: "Inorganic Chemistry II", units: 2, prerequisites: ["CHM 111", "CHM 121"] },
      { code: "CHM 212", title: "Physical Chemistry II", units: 2, prerequisites: ["CHM 111"] },
      { code: "CHM 213", title: "Organic Chemistry II", units: 2, prerequisites: ["CHM 121"] },
      { code: "CHM 214", title: "Physical Chemistry II Laboratory", units: 1 },
      { code: "CHM 216", title: "Inorganic Chemistry II Lab", units: 1 },
      { code: "CHM 217", title: "Organic Chemistry II Lab", units: 1 },
      { code: "CHM 218", title: "Polymer Chemistry I", units: 2 },
      { code: "MTH 211", title: "Mathematical Methods I", units: 3, prerequisites: ["MTH 111", "MTH 121"] },
      { code: "PHY 211", title: "Elementary Modern Physics", units: 3, prerequisites: ["PHY 111", "PHY 121"] },
      { code: "PHY 214", title: "Experimental/Lab. Physics I", units: 1 },
    ],
    secondSemester: [
      { code: "GST 221", title: "Entrepreneurial Studies II", units: 2 },
      { code: "CHM 221", title: "Analytical Chemistry I", units: 2, prerequisites: ["CHM 111", "CHM 121"] },
      { code: "CHM 223", title: "Analytical Chemistry I Lab", units: 1, prerequisites: ["CHM 121"] },
      { code: "CHM 224", title: "Inorganic Raw Materials/Resource Inventory", units: 1, prerequisites: ["MTH 211", "CHM 121"] },
      { code: "CHM 227", title: "Biomolecules and the Chemistry of Life", units: 3, prerequisites: ["CHM 121"] },
      { code: "MTH 224", title: "Linear Algebra", units: 3, prerequisites: ["MTH 111", "MTH 121"] },
      { code: "PHY 222", title: "Electric Circuits and Electronics", units: 3, prerequisites: ["PHY 121"] },
      { code: "STA 122", title: "Statistics for Physical and Applied Sciences", units: 3 },
    ],
  },
  {
    level: 300,
    firstSemester: [
      { code: "CHM 311", title: "Inorganic Chemistry III", units: 3, prerequisites: ["CHM 211"] },
      { code: "CHM 313", title: "Bonding, Atomic/Molecular Structure and Symmetry", units: 3, prerequisites: ["CHM 211", "CHM 212", "MTH 224"] },
      { code: "CHM 314", title: "Petrochemistry", units: 2 },
      { code: "CHM 316", title: "Organic Chemistry III", units: 3, prerequisites: ["CHM 213"] },
      { code: "CHM 317", title: "Environmental Chemistry", units: 2 },
      { code: "CHM 318", title: "Applied Spectroscopy", units: 2 },
      { code: "CHM 319", title: "Physical Chemistry III", units: 2 },
      { code: "CHM 330", title: "Applied Surface and Colloid Chemistry", units: 1 },
      { code: "FLF 110", title: "Introduction to French I", units: 3, elective: true },
      { code: "MGT 316", title: "Principles of Management", units: 3, elective: true },
    ],
    secondSemester: [
      { code: "CHM 321", title: "Students' Industrial Work Experience Scheme (SIWES)", units: 6 },
    ],
  },
  {
    level: 400,
    firstSemester: [
      { code: "CHM 410", title: "Carbohydrates and Natural Products Chemistry I", units: 2, prerequisites: ["CHM 222"] },
      { code: "CHM 412", title: "Reaction Kinetics", units: 2, prerequisites: ["CHM 312"] },
      { code: "CHM 413", title: "Analytical Chemistry II", units: 2, prerequisites: ["CHM 221"] },
      { code: "CHM 414", title: "Electrochemistry", units: 2, prerequisites: ["CHM 212", "CHM 312"] },
      { code: "CHM 415", title: "Instrumental Methods of Analysis", units: 2 },
      { code: "CHM 416", title: "Heterocyclic Chemistry", units: 2, prerequisites: ["CHM 316"] },
      { code: "CHM 417", title: "Research Methods", units: 2 },
      { code: "CHM 432", title: "Chemistry of Lanthanides and Actinides", units: 1, prerequisites: ["CHM 311", "CHM 312"] },
      { code: "CHM 433", title: "Polymer Chemistry and Technology", units: 3, prerequisites: ["CHM 215"] },
      { code: "CHM 434", title: "Industrial Chemical Technology", units: 3, prerequisites: ["CHM 224"], elective: true },
      { code: "CHM 434", title: "Industrial Chemical Processes", units: 3, prerequisites: ["CHM 311"], elective: true },
      { code: "CHM 431", title: "Photochemistry and Pericyclic Reactions", units: 1, prerequisites: ["CHM 316"], elective: true },
      { code: "BCH 415", title: "Pharmacological Biochemistry", units: 2, elective: true },
    ],
    secondSemester: [
      { code: "CHM 420", title: "Research Project", units: 6 },
      { code: "CHM 421", title: "Seminar", units: 2 },
      { code: "CHM 422", title: "Organic Synthesis", units: 2, prerequisites: ["CHM 316"] },
      { code: "CHM 423", title: "Coordination Chemistry", units: 2, prerequisites: ["CHM 311"] },
      { code: "CHM 424", title: "Natural Products Chemistry II", units: 2, prerequisites: ["CHM 316", "CHM 410"] },
      { code: "CHM 425", title: "Statistical Thermodynamics", units: 2, prerequisites: ["CHM 312"] },
      { code: "CHM 426", title: "Organometallic Chemistry", units: 2, prerequisites: ["CHM 311"] },
      { code: "CHM 427", title: "Wood and Paper Chemistry", units: 2, elective: true },
      { code: "CHM 429", title: "Nuclear and Radiochemistry", units: 2, prerequisites: ["CHM 311"], elective: true },
      { code: "CHM 440", title: "Colour Chemistry and Technology", units: 3, elective: true },
      { code: "BCH 422", title: "Industrial Biochemistry", units: 3, elective: true },
    ],
  },
];
