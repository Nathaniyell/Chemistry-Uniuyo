import type { Course } from "./undergraduateCourses";

/** Every course once, so a correction here reaches each specialisation that lists it. */
const CATALOGUE: Record<string, { title: string; units: number }> = {
  "CHM 611": { title: "Separation Techniques", units: 3 },
  "CHM 612": { title: "Computational Chemistry", units: 3 },
  "CHM 613": { title: "Spectroscopic Methods in Structure Determination and Chemical Analysis", units: 3 },
  "CHM 614": { title: "Biochemical and Pharmaceutical Methods of Analysis", units: 3 },
  "CHM 615": { title: "Radiochemical Methods of Analysis", units: 2 },
  "CHM 616": { title: "Chemistry of the Biosphere", units: 3 },
  "CHM 617": { title: "Environmental Toxicology and Analysis", units: 2 },
  "CHM 618": { title: "Advanced Industrial Chemistry", units: 3 },
  "CHM 619": { title: "Industrial Inorganic Chemicals", units: 3 },
  "CHM 621": { title: "Thermal and Photochemical Methods of Analysis", units: 3 },
  "CHM 622": { title: "Petroleum Geochemistry and Analysis of Petroleum Products", units: 2 },
  "CHM 623": { title: "Advanced Classical Analysis", units: 3 },
  "CHM 624": { title: "Electroanalytical Methods of Analysis", units: 3 },
  "CHM 625": { title: "Environmental Impact Assessment and Pollution Control", units: 3 },
  "CHM 626": { title: "Chemistry of the Atmosphere", units: 3 },
  "CHM 627": { title: "Chemistry of the Hydrosphere", units: 3 },
  "CHM 628": { title: "Chemistry of Waste and Waste Transformation", units: 2 },
  "CHM 629": { title: "Formulation Chemistry", units: 2 },
  "CHM 631": { title: "Seminar", units: 3 },
  "CHM 633": { title: "Inorganic Reaction Mechanisms", units: 3 },
  "CHM 634": { title: "Non-aqueous Solvents", units: 2 },
  "CHM 635": { title: "Heterocyclic Chemistry", units: 3 },
  "CHM 636": { title: "Organic Synthesis I", units: 2 },
  "CHM 637": { title: "Advanced Chemical Kinetics", units: 3 },
  "CHM 638": { title: "Advanced Statistical Thermodynamics", units: 2 },
  "CHM 639": { title: "Polymer Process Technology", units: 3 },
  "CHM 641": { title: "Wood/Paper Chemistry and Technology", units: 3 },
  "CHM 642": { title: "Petroleum Chemistry", units: 3 },
  "CHM 643": { title: "Advanced Coordination Chemistry", units: 3 },
  "CHM 644": { title: "Bonding in Non-transition Elements", units: 2 },
  "CHM 645": { title: "Advanced Organometallic Chemistry", units: 2 },
  "CHM 646": { title: "Bioinorganic Chemistry", units: 2 },
  "CHM 647": { title: "Nuclear and Radiochemistry", units: 2 },
  "CHM 648": { title: "Organic Reaction Mechanism", units: 2 },
  "CHM 649": { title: "Organic Synthesis II", units: 2 },
  "CHM 651": { title: "Polymer Structure", units: 2 },
  "CHM 656": { title: "Dissertation", units: 6 },
  "CHM 662": { title: "Carbohydrate and Nucleic Acids", units: 2 },
  "CHM 663": { title: "Materials Chemistry and Utilization", units: 3 },
  "CHM 664": { title: "Advanced Thermodynamics", units: 2 },
  "CHM 665": { title: "Special Topics in Surface and Colloidal Chemistry", units: 2 },
  "CHM 666": { title: "Advanced Quantum Chemistry", units: 3 },
  "CHM 667": { title: "Polymer Materials and Characterization Techniques", units: 4 },
  "CHM 668": { title: "Polymer Synthesis/Laboratory", units: 3 },
  "CHM 669": { title: "Polymer Synthesis and Laboratory", units: 2 },
  "CHM 681": { title: "Polymer Solution and Reactions", units: 4 },
  "CHM 711": { title: "Advanced Research Methodology", units: 3 },
  "CHM 712": { title: "Chemistry of Life Processes", units: 3 },
  "CHM 713": { title: "Advances in Analytical Chemistry", units: 3 },
  "CHM 714": { title: "Air and Soil Analyses", units: 3 },
  "CHM 715": { title: "Food and Water Analysis", units: 3 },
  "CHM 716": { title: "Environmental Economics", units: 3 },
  "CHM 717": { title: "Application of Geochemical Technology in Petroleum Exploration", units: 3 },
  "CHM 718": { title: "Advanced Mineral Processing and Metallurgy", units: 3 },
  "CHM 719": { title: "Organic Photochemistry", units: 3 },
  "CHM 721": { title: "Quality Assurance of Chemical Products/Products Export Criteria", units: 3 },
  "CHM 722": { title: "Electronics and Instrumentation", units: 3 },
  "CHM 723": { title: "Forensic Chemistry and Toxicology", units: 3 },
  "CHM 724": { title: "Process Chemistry", units: 3 },
  "CHM 725": { title: "Advances in Theoretical Chemistry", units: 3 },
  "CHM 726": { title: "Textile and Colour Chemistry", units: 3 },
  "CHM 727": { title: "Advanced Wood Chemistry", units: 3 },
  "CHM 728": { title: "Advances in Energy Chemistry", units: 3 },
  "CHM 729": { title: "Advances in Pollution Chemistry", units: 3 },
  "CHM 731": { title: "Food Chemistry and Technology", units: 3 },
  "CHM 732": { title: "Process Chemistry", units: 3 },
  "CHM 733": { title: "Advanced Paper Chemistry", units: 3 },
  "CHM 734": { title: "Molecular Polyhedral Compounds", units: 3 },
  "CHM 735": { title: "Advancement in Coordination Chemistry", units: 3 },
  "CHM 736": { title: "Medicinal Chemistry", units: 3 },
  "CHM 737": { title: "Advanced Organic Spectroscopy", units: 3 },
  "CHM 738": { title: "Advances in Electro-Catalysis/Semi Conducting Oxides and Nano-Materials", units: 3 },
  "CHM 739": { title: "Advances in Chemical Thermodynamics", units: 3 },
  "CHM 741": { title: "Advanced Chemistry of Inner Transition Chemistry", units: 3 },
  "CHM 742": { title: "Special Topics in Inorganic Chemistry", units: 3 },
  "CHM 743": { title: "Homogeneous and Heterogeneous Catalysis", units: 3 },
  "CHM 744": { title: "Bioorganic Chemistry", units: 3 },
  "CHM 745": { title: "Industrial Organic Chemistry", units: 3 },
  "CHM 746": { title: "Drug Discovery and Development", units: 3 },
  "CHM 747": { title: "Advances in Electrochemistry and Electrochemical Technology", units: 3 },
  "CHM 748": { title: "Advances in Stress Corrosion/Hydrogen Embrittlement in the Petroleum Industry", units: 3 },
  "CHM 749": { title: "Polymer Reactor Engineering", units: 3 },
  "CHM 751": { title: "Biophysical Chemistry", units: 3 },
  "CHM 752": { title: "Advanced Polymer Synthesis", units: 3 },
  "CHM 753": { title: "Plastic Equipment and Plant Design", units: 3 },
  "CHM 754": { title: "Advanced Polymer Processing Technology", units: 3 },
  "CHM 755": { title: "Seminar", units: 3 },
  "CHM 756": { title: "Thesis", units: 12 },
  "CHM 761": { title: "Solid State Properties of Polymer", units: 3 },
  "CHM 762": { title: "Polymer Rheology", units: 3 },
  "SCI 611": { title: "Management and Entrepreneurship", units: 2 },
  "SCI 612": { title: "ICT and Research Methodology", units: 2 },
  "SCI 621": { title: "Science, Environment and Innovation", units: 2 },
};

/** A code from the catalogue, with * for an elective, or a full course where a specialisation differs. */
type Entry = string | Course;
type Specialisation = { field: string; first: Entry[]; second: Entry[] };

const PROGRAMMES: { degree: Degree; research: { title: string; courses: Entry[] }; specialisations: Specialisation[] }[] = [
  {
    degree: "M.Sc.",
    research: { title: "Third semester", courses: ["CHM 631", "CHM 656"] },
    specialisations: [
      {
        field: "Analytical Chemistry",
        first: ["CHM 611", "CHM 612", "CHM 613", "CHM 614", "CHM 615", "SCI 611", "SCI 612"],
        second: ["CHM 621", "CHM 622", "CHM 623", "CHM 624", "SCI 621"],
      },
      {
        field: "Environmental Chemistry",
        first: ["CHM 611", "CHM 612", "CHM 613", "CHM 616", "CHM 617", "SCI 611", "SCI 612"],
        second: ["CHM 625", "CHM 626", "CHM 627", "CHM 628", "SCI 621"],
      },
      {
        field: "Industrial Chemistry",
        first: ["CHM 611", "CHM 612", "CHM 613", "CHM 618", "CHM 619", "SCI 611", "SCI 612"],
        second: ["CHM 668", "CHM 629", "CHM 641", "CHM 642", "SCI 621"],
      },
      {
        field: "Inorganic Chemistry",
        first: ["CHM 611", "CHM 612", "CHM 613", "CHM 633", "CHM 634", "SCI 611", "SCI 612"],
        second: ["CHM 643", "CHM 644", "CHM 645", "CHM 646", "CHM 647", "SCI 621"],
      },
      {
        field: "Organic Chemistry",
        first: ["CHM 611", "CHM 612", "CHM 613", "CHM 635", "CHM 636", "SCI 611", "SCI 612"],
        second: [{ code: "CHM 645", title: "Advanced Organometallic Chemistry", units: 3 }, "CHM 648", "CHM 649", "CHM 662", "SCI 621"],
      },
      {
        field: "Physical Chemistry",
        first: ["CHM 611", "CHM 612", "CHM 613", "CHM 637", "CHM 638", "SCI 611", "SCI 612"],
        second: ["CHM 663", "CHM 664", "CHM 665", "CHM 666", "SCI 621"],
      },
      {
        field: "Polymer Chemistry",
        first: ["CHM 611", "CHM 612", "CHM 613", "CHM 639", "CHM 651", "SCI 611", "SCI 612"],
        second: ["CHM 667", "CHM 669", "CHM 681", "SCI 621"],
      },
    ],
  },
  {
    degree: "Ph.D.",
    research: { title: "Third semester onwards", courses: ["CHM 755", "CHM 756"] },
    specialisations: [
      {
        field: "Analytical Chemistry",
        first: ["CHM 711", "CHM 712", "CHM 713", "CHM 714", "CHM 715", "CHM 716*", "CHM 717*", "CHM 718*"],
        second: ["CHM 721", "CHM 722", "CHM 723", "CHM 724", "CHM 725", "CHM 726*", "CHM 727*"],
      },
      {
        field: "Environmental Chemistry",
        first: ["CHM 711", "CHM 712", "CHM 714", "CHM 715", "CHM 719", "CHM 716*", "CHM 717*", "CHM 718*"],
        second: ["CHM 721", "CHM 722", "CHM 728", "CHM 729", "CHM 725*", "CHM 726*", "CHM 727*"],
      },
      {
        field: "Industrial Chemistry",
        first: ["CHM 711", "CHM 712", "CHM 731", "CHM 732", "CHM 719", "CHM 716*", "CHM 718*", "CHM 733*"],
        second: ["CHM 721", "CHM 722", { code: "CHM 724", title: "Advances in Industrial Chemistry", units: 3 }, "CHM 729", "CHM 725*", "CHM 726*", "CHM 727*"],
      },
      {
        field: "Inorganic Chemistry",
        first: ["CHM 711", "CHM 712", "CHM 734", "CHM 735", "CHM 736", "CHM 716*", "CHM 717*", "CHM 718*"],
        second: ["CHM 722", "CHM 741", "CHM 742", "CHM 743", "CHM 725*", "CHM 726*", "CHM 727*"],
      },
      {
        field: "Organic Chemistry",
        first: ["CHM 711", "CHM 712", "CHM 736", "CHM 737", "CHM 719", "CHM 716*", "CHM 717*", "CHM 718*"],
        second: ["CHM 722", "CHM 744", "CHM 745", "CHM 746", "CHM 725*", "CHM 726*", "CHM 727*"],
      },
      {
        field: "Physical Chemistry",
        first: ["CHM 711", "CHM 712", "CHM 738", "CHM 739", "CHM 751", "CHM 716*", "CHM 717*", "CHM 718*"],
        second: ["CHM 721", "CHM 722", "CHM 747", "CHM 748", "CHM 725*", "CHM 726*", "CHM 727*"],
      },
      {
        field: "Polymer Chemistry",
        first: ["CHM 711", "CHM 712", "CHM 752", "CHM 753", "CHM 754", "CHM 716*", "CHM 717*", "CHM 718*"],
        second: ["CHM 722", "CHM 749", "CHM 761", "CHM 762", "CHM 725*", "CHM 726*", "CHM 733*"],
      },
    ],
  },
];

export type Degree = "M.Sc." | "Ph.D.";
export type CourseList = { degree: Degree; field: string; semesters: { title: string; courses: Course[] }[] };

function toCourse(entry: Entry): Course {
  if (typeof entry !== "string") return entry;
  const code = entry.replace("*", "");
  // Stops the build, so a mistyped code can't reach the site.
  if (!CATALOGUE[code]) throw new Error(`postgraduateCourses: no course "${code}" in the catalogue`);
  return { code, ...CATALOGUE[code], ...(entry.endsWith("*") && { elective: true }) };
}

export const postgraduateCourseLists: CourseList[] = PROGRAMMES.flatMap(({ degree, research, specialisations }) =>
  specialisations.map(({ field, first, second }) => ({
    degree,
    field,
    semesters: [
      { title: "First semester", courses: first.map(toCourse) },
      { title: "Second semester", courses: second.map(toCourse) },
      { title: research.title, courses: research.courses.map(toCourse) },
    ],
  }))
);

export const postgraduateFields = PROGRAMMES[0].specialisations.map(({ field }) => field);
