/** The research area a thesis is filed under. The names match the units used in lecturersData. */
export type ResearchField =
  | "Analytical Chemistry"
  | "Environmental Chemistry"
  | "Industrial Chemistry"
  | "Inorganic Chemistry"
  | "Organic Chemistry"
  | "Physical Chemistry"
  | "Polymer Chemistry";

/**
 * Current staff are referenced by the last part of their profile address
 * (/staff/teaching-staff/edu-inam is staff("edu-inam")), so their name and title always come from
 * their profile. Anyone without a profile is written out: { name: "Prof. E. D. Udosen" }.
 */
export type Supervisor = { staff: string } | { name: string };

export type ThesisRecord = {
  title: string;
  /** Given names first, surname last. */
  author: string;
  degree: "PhD" | "MSc";
  /** "2026-12-14", or "2026-12" when only the month is known. */
  date: string;
  /** What `date` refers to: the date on the thesis itself, or the oral examination. */
  dateType: "submitted" | "examined";
  field: ResearchField;
  supervisors: Supervisor[];
  abstract?: string;
  /** Exact title of the news story about the defence, if there is one. */
  newsTitle?: string;
};

const staff = (slug: string): Supervisor => ({ staff: slug });

const AKPABIO: Supervisor = { name: "Prof. Ukana D. Akpabio" };
const UDOSEN: Supervisor = { name: "Prof. E. D. Udosen" };

/** To add a thesis, add an entry here. Its page, search and supervisor links are created from it. */
export const theses: ThesisRecord[] = [
  {
    title: "Machine Learning-Based Modelling and Prediction of Groundwater Quality Index in Uyo, Akwa Ibom State, Nigeria",
    author: "Patience Okon Asuquo",
    degree: "PhD",
    date: "2026-12-14",
    dateType: "examined",
    field: "Environmental Chemistry",
    supervisors: [staff("edu-inam"), staff("helen-etuk")],
    newsTitle: "PhD Candidate Patience Okon Asuquo Successfully Defends Thesis on Machine Learning and Groundwater Quality in Uyo",
  },
  {
    title: "Application and Validation of Adaptive Boosting and Bayesian Ridge Models in Prediction of Groundwater Quality Index in Uyo, Akwa Ibom State, Nigeria",
    author: "Anietimfon Ime Udoh",
    degree: "MSc",
    date: "2026-12-14",
    dateType: "examined",
    field: "Environmental Chemistry",
    supervisors: [staff("edu-inam"), staff("helen-etuk")],
    newsTitle: "MSc Candidate Anietimfon Ime Udoh Successfully Defends Dissertation on Predicting Groundwater Quality in Uyo",
  },
  {
    title: "Synthesis, Characterisation, Biological and Catalytic Evaluations of Asymmetric Schiff Bases Derived from Diethylenetriamine and Their Metal Complexes",
    author: "Idongesit Nathaniel Ufot",
    degree: "PhD",
    date: "2026-11-30",
    dateType: "examined",
    field: "Inorganic Chemistry",
    supervisors: [staff("nzikhayel-simon"), staff("atim-johnson")],
    newsTitle: "PhD Candidate Idongesit Nathaniel Ufot Successfully Defends Thesis on Schiff Bases and Their Metal Complexes",
  },
  {
    title: "Plant-Mediated Synthesis of Metallic Oxide Nanoparticles Using Seed Extract of Dacryodes edulis: Characterisation, Antimicrobial and Catalytic Studies",
    author: "Victoria Peter Etim",
    degree: "MSc",
    date: "2026-11-30",
    dateType: "examined",
    field: "Inorganic Chemistry",
    supervisors: [staff("idongesit-anweting"), staff("helen-etuk")],
    newsTitle: "MSc Candidate Victoria Peter Etim Successfully Defends Dissertation on Plant-Mediated Synthesis of Nanoparticles",
  },
  {
    title: "Seasonal Changes in the Physicochemical Characteristics, Trace Metals and Human Risk of Drinking Water Sources in Aninri LGA, Enugu State, Nigeria",
    author: "Paul Chibuike Mgboh",
    degree: "MSc",
    date: "2026-11-17",
    dateType: "examined",
    field: "Environmental Chemistry",
    supervisors: [staff("edu-inam"), staff("solomon-shaibu")],
    newsTitle: "Paul Chibuike Mgboh's Oral Examination Held at the Department of Chemistry",
  },
  {
    title: "Characterisation, Anti-Inflammatory, and Analgesic Activities of Extracts and Compounds Isolated from Lasianthera africana Leaves",
    author: "Blessing Imoh Udoh",
    degree: "PhD",
    date: "2026-08-07",
    dateType: "examined",
    field: "Organic Chemistry",
    supervisors: [],
    newsTitle: "Five Postgraduate Students Successfully Defend Their Theses and Dissertations",
  },
  {
    title: "Characterisation of Compounds and Evaluation of the Anti-Inflammatory and Analgesic Activities of the Leaf Extracts of Heinsia crinita (Bush Apple)",
    author: "Aniekan Udo Solomon",
    degree: "PhD",
    date: "2026-08-07",
    dateType: "examined",
    field: "Organic Chemistry",
    supervisors: [],
    newsTitle: "Five Postgraduate Students Successfully Defend Their Theses and Dissertations",
  },
  {
    title: "Characterisation and Biological Activities of Leaf-Extracts of Heinsia crinita",
    author: "Idorenyin Emmanuel Moses",
    degree: "MSc",
    date: "2026-08-07",
    dateType: "examined",
    field: "Organic Chemistry",
    supervisors: [staff("bassey-antia"), staff("emmanuel-essien")],
    newsTitle: "Five Postgraduate Students Successfully Defend Their Theses and Dissertations",
  },
  {
    title: "Nutritional and Quality Evaluation of Herbal Tea from Processed Leaves of Justicia secunda (Blood leaf)",
    author: "David Udo Ekanem",
    degree: "MSc",
    date: "2026-08-07",
    dateType: "examined",
    field: "Industrial Chemistry",
    supervisors: [staff("itoro-udo"), staff("emmanuel-essien")],
    newsTitle: "Five Postgraduate Students Successfully Defend Their Theses and Dissertations",
  },
  {
    title: "Nutritional, Microbial Load, and Sensory Quality Evaluation of Organic Formulated Powdered Beverage and Meal of Telfairia occidentalis Seeds",
    author: "Glory Clement Sunday",
    degree: "MSc",
    date: "2026-08-07",
    dateType: "examined",
    field: "Industrial Chemistry",
    supervisors: [staff("itoro-udo"), staff("emmanuel-essien")],
    newsTitle: "Five Postgraduate Students Successfully Defend Their Theses and Dissertations",
  },
  {
    title: "Studies on Kinetics and Thermodynamic Effects of Primary Colours on Some Photochemical Reactions",
    author: "Odudu Akpan Iwot",
    degree: "PhD",
    date: "2026-04-02",
    dateType: "examined",
    field: "Physical Chemistry",
    supervisors: [{ name: "Prof. James Asuquo" }, staff("ekerete-boekom")],
    newsTitle: "Physical Chemistry PhD Candidate Odudu Akpan Iwot Successfully Defends Doctoral Thesis",
  },
  {
    title: "Synthesis, Characterisation and Catalytic Applicability of Metal Complexes of Gallic Acid Derivative",
    author: "Usoro Akpan Ekpoudo",
    degree: "PhD",
    date: "2026-01",
    dateType: "examined",
    field: "Inorganic Chemistry",
    supervisors: [staff("nzikhayel-simon"), staff("atim-johnson")],
    newsTitle: "PhD Candidate Successfully Defends Doctoral Thesis on Metal Complexes of Gallic Acid Derivative",
  },
  {
    title: "Synthesis, Characterisation and Catalytic Applications of Some Imidazole-Carboxylate Metal Complexes",
    author: "Idorenyin Edem Obong",
    degree: "MSc",
    date: "2026-01",
    dateType: "examined",
    field: "Inorganic Chemistry",
    supervisors: [staff("nzikhayel-simon"), staff("atim-johnson")],
    newsTitle: "MSc Student Successfully Defends Thesis on Imidazole-Carboxylate Metal Complexes",
  },
  {
    title: "Single and Mixed Chelant Enhanced Phytoextraction of Metals from Contaminated Soil",
    author: "Michael Agi Ejeh",
    degree: "PhD",
    date: "2025-09-04",
    dateType: "examined",
    field: "Environmental Chemistry",
    supervisors: [staff("eno-moses"), staff("godwin-ebong")],
    newsTitle: "Four Postgraduate Students Successfully Defend Their Viva Voce Examinations",
  },
  {
    title: "Plant-Mediated Synthesis of Binary and Ternary Nanocomposites for Toxic Metal Removal from Aqueous Medium",
    author: "Utibe Billy Orok",
    degree: "PhD",
    date: "2025-09-04",
    dateType: "examined",
    field: "Environmental Chemistry",
    supervisors: [staff("eno-moses"), staff("solomon-shaibu")],
    newsTitle: "Four Postgraduate Students Successfully Defend Their Viva Voce Examinations",
  },
  {
    title: "Utilization of Biosynthesized Nanocomposites for the Effective Removal of Methyl Orange and Malachite Green Dyes in Water",
    author: "Mary Xavier Udoh",
    degree: "MSc",
    date: "2025-09-04",
    dateType: "examined",
    field: "Environmental Chemistry",
    supervisors: [staff("eno-moses"), staff("solomon-shaibu")],
    newsTitle: "Four Postgraduate Students Successfully Defend Their Viva Voce Examinations",
  },
  {
    title: "Removal of Some Toxic Metals from Aqueous Medium with Bionanoparticles Doped Agro Feedstock Biochar",
    author: "Inalegwu Pius Eche",
    degree: "MSc",
    date: "2025-09-04",
    dateType: "examined",
    field: "Environmental Chemistry",
    supervisors: [staff("emmanuel-uwah"), staff("solomon-shaibu")],
    newsTitle: "Four Postgraduate Students Successfully Defend Their Viva Voce Examinations",
  },
  {
    title: "Isolation, Characterisation and Corrosion Inhibitory Potentials of Extracts from the Seeds of Cola nitida on Mild Steel in Hydrochloric Acid Solution",
    author: "Mboso Isaac Obodom",
    degree: "PhD",
    date: "2024-04",
    dateType: "submitted",
    field: "Physical Chemistry",
    supervisors: [staff("inemesit-akpan"), staff("okon-abakedi")],
    abstract: `Mature seeds of Cola nitida were subjected to extraction using dichloromethane (DCM). The extract was concentrated and put through vacuum liquid, column and thin layer chromatographic processes. Three pure compounds were isolated, characterised using FT-IR, H-NMR, C-NMR and DEPT-135 and identified as 1, 3, 5-trimethoxymethylbenzene (TMMB), 1, 3-dimethyl-7H-purine-2, 6-dione (DMPD) and 1, 3, 7-trimethylpurine-2, 6-dione (TMPD). Two semi-pure compounds were also isolated and coded Mb4 and Mb5. Corrosion inhibition of mild steel in 1 M HCI with different concentrations of the isolates was investigated using weight loss and electrochemical methods. Computational studies and scanning electron microscopy were also carried out. Weight loss results revealed that corrosion inhibition efficiencies at 303 K and at 5.0 x10 gL concentration of the inhibitors followed the order: Mb4 (80.82%) > TMPD (72.08%) > Mb5 (69.17%) > DMPD (65.83%) > TMMB (55.83%). Corrosion inhibition efficiencies obtained from electrochemical methods and computational studies had similar trend. Based on the values of AGads at 303 K and at 5.0 X10gL [TMMB (-22.45 kJ mol"), DMPD (-17.74 kJ mol), TMPD (17.46 kJ mol), Mb4 (22.47 kJ mol) and Mb5 (-92.52 kJ mol)] and the values of AHads at 303 K and at 5.0 x gL [TMMB (38.47 kJ mol1), DMPD (36.84 kJ mol'), TMPD (36.69 kJ mol1), Mb4 (51.79 kJ mol) and Mb5 (34.06 kJ mol)], the adsorption process of the inhibitors onto the surface of mild steel was spontaneous and endothermic. Adsorption of the inhibitors fitted to Temkin isotherm. Decrease in corrosion inhibition efficiencies with increase in temperature favoured physical adsorption phenomenon. Some of the quantum chemical parameters of the isolates obtained were EHOMO: TMMB (-6.570 eV), DMPD (-6.079 eV) and TMPD (-6.033 eV), energy gap (AE): TMMB (6.248 eV), DMPD (5.181 eV) and TMPD (5.163 eV) and electronegativity (7): TMMB (3.446 eV), DMPD (3.507 eV) and TMPD (3.545 eV). These values are lower than the work function of Fe(110) which is 4.82 eVand this implies that electrons migrate from inhibitors to the steel. EHOMO projects corrosion inhibitory potential and high values reflect better inhibition. AE is a reactivity factor and its low value results in good inhibition. Interaction energy obtained from molecular dynamic simulation of the inhibitors on Fe(110) plane at 303 K were in the order: DMPD (-105.918 kcal mol"')> TMPD (-114.46 kcal mol"')> TMMB (-130.9 kcal mol1). Interaction energy represents the binding energy of the adsorbate on the adsorbent. Micrographs of scanning electron microscopy (SEM) revealed the formation of dense film on the surface of mild steel which retarded the activities of aggressive ions. Therefore, it is concluded that isolates from C. nitida are effective green corrosion inhibitors of mild steel in hydrochloric acid solution.`,
  },
  {
    title: "Preparation, Characterization and Application of Lignin and Lignin Esters from Gmelina wood as Bioadsorbent for the Treatment of Gold Mining Effluents",
    author: "Aniekan Effiong Akpakpan",
    degree: "PhD",
    date: "2023-03",
    dateType: "submitted",
    field: "Industrial Chemistry",
    supervisors: [AKPABIO],
    abstract: `Lignin is a non-carbohydrate major component of wood usually released in large quantity as a waste material during wood pulping. In this research, lignin was extracted from Gmelina arborea wood using Soda and Kraft pulping processes. It was modified into lignin esters using succinic and maleic anhydride respectively. Lignin, succinylated Kraft lignin (SKL), maleated Kraft lignin (MKL), succinylated Soda lignin (SSL) and maleated Soda lignin (MSL) were characterized using Fourier Transformed Infrared Spectroscopy (FTIR), UV/visible spectrophotometer, Scanning Electron Microscope (SEM), Electrospray Ionization-Mass Spectroscopy (ESI-MS) and potentiometric titration. These bioadsorbents were applied in the adsorption of Pb2+ and Cd2+ from simulated mining effluent. Effect of contact time (30-150 min), adsorbent dosage (50-250 mg), adsorbate concentration (10 - 50 mg/L), adsorbate pH (2-6), isotherm and kinetics models of each adsorption process were evaluated. The results were analyzed using independent t-test at a < 0.05. The bioadsorbents were also applied in the adsorption of Pb2+, Cd2+, As2+, Au2+ and Hg2+ from gold mining effluents obtained from Osun State. FTIR results of lignins and their ester derivatives showed a broad absorption band of free hydroxyl group at 3500 - 3000 cm. Lignin esters showed a carbonyl peak at 1710 -1703 cm31. Maleated derivatives showed a carbon carbon double bond peaks at 1648 - 1630 cm1. UV/visible spectroscopy results revealed a bathochromic shift and hypochromic effect in Kraft lignin derivatives and hypsochromic shift in Soda lignin derivatives. Hypochromic and hyperchromic effects occurred in SSL and MSL respectively. ESI-MS spectra revealed that lignin monomers were higher in Kraft lignin while dimers were higher in the Soda lignin. The surface morphology of all the bioadsorbents were heterogeneous. Potentiometric titration indicated a surface area ranges from 45.40 - 399.00 m2/g. In all the adsorption processes, adsorption efficiency increased with increase in adsorbent dosage, contact time and pH, but decreased with increase in the adsorbate concentration. Most of the adsorption processes followed Langmuir isotherm and second order kinetics. Statistical analysis revealed a significant difference in the adsorption efficiency of lignin and its ester derivatives. Also, there was no significant difference in the adsorption in single metal and binary metal systems. However, lignin esters adsorbed over 80% of the heavy metals in simulated effluents and over 60% in the gold mining effluents. The results indicate that lignin which is presently discarded as waste material could be modified into lignin esters and applied as bioadsorbent in the adsorption of heavy metals from gold mining effluent.`,
  },
  {
    title: "Evaluation of Physicochemical Properties of Oil Palm Empty Fruit Bunch and Mesocarp Fibre as Paper Making Raw Material",
    author: "Etimbuk Edem Ndem",
    degree: "MSc",
    date: "2023-04",
    dateType: "submitted",
    field: "Industrial Chemistry",
    supervisors: [AKPABIO],
    abstract: `Comparative study of physicochemical characteristics of Oil Palm Empty Fruit Bunch (OPEFB) and Oil Palm Mesocarp Fibre (OPMF) was carried out, pulping, bleaching and paper making were done according to Technical Association of Pulp and Paper Industries (TAPPI) Standards of USA. The results obtained showed that the chemical components of Oil Palm Empty Fruit Bunchand Oil Palm Mesocarp Fibre were: moisture content (21%, 18%); ash content (9.12%, 4.55%); lignin (16.15%, 18.65%); cellulose (44.56%, 42.22%); hemicelluloses (31.24%, 31.85%) respectively. The solubility in cold water (8.32%, 8.76%); hot water (15.16%, 19.12%); 1% NaOH (33.75%, 34.15%); 18% NaOH (38.65%, 40.85%); and 2:1 ethanol-benzene (20.51%, 27.38%) were obtained respectively. The fibre dimensionsdetermined by digital camera microscope, Model XSZ, 2003 were: fibre length (0.95, 0.86) mm; fibre diameter (13.66, 12.35) μm; fibre width (5.82, 5.31) μm; cell wall thickness (3.42, 3.09) μm; Runkel ratio (1.0, 1.0); and flexibility coefficient (0.50,0.50) respectively. The yields of the unbleached pulp of OPEFB and OPMF were 40.52% and 34.86% while the bleached pulps were 57.35% and 47.33% respectively, and the residual lignin expressed as Kappa number were 50% and 60% respectively. The sheets formed from the pulps had good formation but with low tensile - tear strength of (0.01N/m, 0.01N/m); thus, these pulps belong to short fibre class which implies that they should be blended with other long fibre pulpsto produce strong customized sheets for different applications.`,
  },
  {
    title: "Quantification and Risk Assessment of Polychlorinated Biphenyls (PCBs) and Trace Metals in Water, Sediment and Fish (Clarias gariepinus) from Eniong River, Nigeria",
    author: "Rosemary Boniface Udombeh",
    degree: "PhD",
    date: "2023-08",
    dateType: "submitted",
    field: "Environmental Chemistry",
    supervisors: [UDOSEN],
    abstract: `Levels of 28 PCB congeners and six trace metals (Cd, Cu, Fe, Mn, Pb and Zn,) in water, sediment and fish (Clarias gariepinus) samples from Eniong River, Nigeria were quantified for a period of twelve months from April 2019 to March 2020 using Unicam 939/935 Atomic Absorption Spectrophotometer (AAS) and Agilent 6890 single phase Gas chromatography Mass Spectrometer (GC-MS). The results of physicochemical parameters showed significant differences in concentrations of the physicochemical parameters between wet and dry seasons. The results of 28 PCB concentrations in water, sediment and fish ranged from 2.78 - 33.50 ngL', 7.03 - 135.2 ngg', and 12.87-9280 ngg1 respectively. These concentrations were below the permissible limits set by National Oceanic and Atmospheric Administration (NOAA), Canadian Sediment Quality Guidelines (CSQG) and United State Food and Drug Administration (USFDA). The results of trace metals revealed that iron (0.01 ± 0.02 mg/l) and (8.53 ± 1.98 mg/kg) were higher in water and sediment samples compared to other metals, while zinc (0.83 ± 0.53 mg/kg) was highest in fish compared to other trace metals. The levels of trace metals in water, sediment and fish were below the acceptable limit by World Health Organisation (WHO), United State Environmental Protection Agency (USEPA) and International Sediment Quality Guidelines (ISQG). Analysis of the fish pollution status using biota-sediment accumulation factor (BSAF) revealed that Cd (0.607) had the highest BASF while Pb (0.035) recorded the lowest. The distribution coefficient (log(ka)) indicated that Mn (3.33) and Cd (1.69) were the most and least stable metals in water, respectively. A range of pollution indices; contamination factor (0.000016 - 0.813), pollution load index (0.0057 - 0.052), enrichment factor (1.0 - 5611) and index of geoaccumulation (-15.586 to -0.883) used to ascertain sediment quality revealed minimal contamination. Non-carcinogenic risk of trace metals was generally low for adults and children as the computed hazard quotients (HQs) and hazard indexes (HIs) were less than unity. Similarly, non-carcinogenic hazard quotient (HQ) of dioxin-like and non dioxin-like congeners due to exposure to PCBs through fish consumption were within acceptable limits. Incremental lifetime cancer risk (ILCR) for dioxin-like PCBs value recorded for consumption of fish did not exceed USEPA minimum risk level of 106. Toxic equivalent quotient (TEQ) value for 12 dioxin-like PCBs (DL-PCBs) was 1.74 E-07 indicating low adverse effects of PCBs to the inhabitants of the community.`,
  },
  {
    title: "Analysis and Modelling of Surface Water Quality in South-East Ikpa River Basin, Akwa Ibom State",
    author: "Benjamin John Mboto",
    degree: "MSc",
    date: "2021-06",
    dateType: "submitted",
    field: "Environmental Chemistry",
    supervisors: [staff("edu-inam")],
    abstract: `Climate variability land cover/use and soil erosion risk are important contributors to surface water quality. The aim of the study was to assess the impact of rainfall variability on surface water quality of selected rivers in South-west Ikpa River Basin, Akwa Ibom state Nigeria. Thirteen physicochemical parameters (pH, temperature, DO, EC, alkalinity, BOD, TDS, TSS, nitrate, sulphate, phosphate, turbidity and chloride content) of the sampled surface water were quantified. The mean values of the aforementioned physicochemical parameters were used in computing the water quality index (WQI). Rainfall data and water quality index was derived from data collected from secondary sources over a 7-year period (2012-2018). An additional experimental data was obtained for 2019 to help in forecasting the trend for the next one-and a half decade. The results revealed that the water quality were generally poor during the period under investigation. Furthermore, the results indicated that the increase in rainfall between 2012-2015 and 2018 led to corresponding reduction in water quality during these years. This was due to increase in runoffs of soluble ions and debris into the surface waters. The study also forecasted that there could be a rainfall increase of about 1500 mm in the next four years (2020-2023) while an increase of about 2000 mm from 2024-2029 could also be recorded within this period. The WQI forecast for the sample stations exposed variabilities in the water quality. The prediction indicates a steady increase in the WQI and the implication is that the water quality index would exceed the threshold value of 100, making the water quality unsuitable for dinking from 2024-2028 with a slight improvement from 2029-2034.`,
  },
  {
    title: "Chemical Composition and Biological Activities of Uvaria chamae Seed Oil",
    author: "Oduduatta Essien Ekanem",
    degree: "MSc",
    date: "2023-06",
    dateType: "submitted",
    field: "Organic Chemistry",
    supervisors: [staff("bassey-antia")],
    abstract: `Plants contain a reservoir of phytochemicals which are responsible for the treatment of several diseases including oxidative stress related diseases among others. Oxidative stress stems from an imbalance between the production and accumulation of oxidant species and a biological system's ability to readily detoxify the reactive intermediates (radicals) or easily restore the resulting damage. This poses severe injury to cellular systems and threatens an organism's health, leading to many chronic diseases such as diabetes, cancer, hypertension, ageing, Alzheimer's disease, and cardiovascular diseases. Other effect due to oxidative stress damage include atherosclerosis, rheumatoid arthritis, post-ischemic perfusion injury, myocardial infarction, chronic inflammation, stroke and septic shock, ageing and other degenerative diseases in humans. To counter this decay, researchers have now sought antioxidants of plant origin and have reported their potential against reactive oxygen species.`,
  },
  {
    title: "Evaluation of the Properties of Luffa cylindrica (Sponge Gourd) Fruit Fibre and Zea mays (Maize) Husk as Potential Bioplastics Raw Materials",
    author: "Roland Nzan Ogar",
    degree: "MSc",
    date: "2023-07",
    dateType: "submitted",
    field: "Polymer Chemistry",
    supervisors: [AKPABIO],
    abstract: `There has been an increase in the requirements for plastics because of its cost effectiveness, lighter weight compared to other materials such as metals and ceramics, waterproof nature, and strength. In addition to these advantages, plastics exhibit disadvantages of difficulty in rapid decomposition and non-renewability, possibly leading to environmental pollution. A general solution to solve this issue involves the use of biodegradable polymers as the main ingredient in preparing plastics; Cellulose can be the main choice as raw materials for making bioplastics because the source of cellulose can be obtained from waste so that it can also be a solution to overcome environmental problems.`,
  },
  {
    title: "Tripartite Magnetic Montmorillonite Nanocomposite for Removal of Bisphenol A, Nickel, Cadmium and Lead Ions from Industrial Effluents",
    author: "Okon Edem Okon",
    degree: "PhD",
    date: "2023-07",
    dateType: "submitted",
    field: "Industrial Chemistry",
    supervisors: [AKPABIO],
    abstract: `The removal of Bisphenol A. Ni, Cd and Pb ions onto unmodified montmorillonite (MM), doped titanium nanocomposite (DTC) and tripartite magnetic montmorillonite nanocomposite (TMC) was investigated. The nanocomposites were prepared by in-situ reduction with iron salts followed by chemical impregnation by Sol-Gel method and subsequently coupled by chemical precipitation to form the TMC. Relevant spectroscopic methods were also employed for characterization. The modified clays showed magnetic properties with FTIR result, revealing new reflections at 1990 cm for NCS (isocyanate). Similarly, the tripartite magnetic nanocomposite had new reflections at 1032 cm' for cyanide (-OCN), 1625 cm" for open chain azo (-N-N-), and 2050 cm" for transition metal carbonyl (-M-CO-). XRD analysis revealed interlayer spacing (1.67-1.71 nm). BET surface area were respectively 90.39, 210.72 and 288.08 m2/g and adsorption capacities of 81.48, 82.27 and 91.05% for MM, DTC and TMC. The tripartite magnetic composite also had higher adsorption and photodegradation capacity (96.21%) towards the organic pollutant compared to unmodified clay (22.99% ). Adsorption data were best fitted with Freundlich isotherm model revealing multilayer coverage as predominant mechanism of adsorption. Kinetic mechanism was predominantly pseudo-second-order, revealing chemisorption process. The thermodynamic studies confirmed that the process of adsorption was exothermic and spontaneous with negative standard enthalpy and Gibb's free energy (-58.21 kJ/mol) at 30°C. Similar trends were observed for metal ions adsorption. Modification imparted cationic and aromatic moiety onto the montmorillonite thus increasing pollutant-adsorbent interactions and enhanced adsorption of BPA and metal ions in a simulated industrial effluent. In a continuous plug flow column, the tripartite magnetic composite demonstrated longer breakthrough and exhaustion time (19, 45 hours respectively), compared to the conventional adsorbents (2, 21 and 5, 29 hours respectively) for BPA adsorption from simulated effluent. Similar trend was also observed for real effluent. Adams-Bohart isotherm showed highest adsorption capacity of 120.28 mg/g for simulated effluent and 29.60 mg/g for real effluent. In both real and simulated effluents, bed volume was highest with TMC and revealed that the prepared tripartite nanocomposite is an efficient alternative adsorbent and can compete with commercially available adsorbents.`,
  },
  {
    title: "Health Risk Assessment of Organochlorine Pesticides and Trace Metals in Water, Sediments and Papyrocranus afer from Qua Iboe River, Nigeria",
    author: "Nsima Amos Akpan",
    degree: "MSc",
    date: "2023-08",
    dateType: "submitted",
    field: "Organic Chemistry",
    supervisors: [UDOSEN],
    abstract: `Food consumption is an important route of human exposure to organic chemicals. To assess the health risks associated with these chemicals due to fish consumption, the levels of trace metals (Cd, Cr, Ni, Cu, V, Pb, and Sn) and organochlorine pesticides (OCPS) in water and fish (Papyrocranus afer) from Qua Iboe River were assessed using atomic absorption spectrometry (AAS) and gas chromatography-electron capture detector (GC-ECD), respectively. Physicochemical parameters were also determined in water and sediment using standard methods. Levels of the trace metals in water ranged from below detection limit (BDL) to 0.10 mg/L with the trend Cu> Cd > Cr> Ni>V> Sn> Pb. The levels of the trace metals were within WHO and SON acceptable limits. In sediment, the trace metals ranged from 0.01 to 0.21 mg/kg with the same trend. For the fish, the trace metals ranged from BDL to 16.54 mg/kg with the same trend. The GC-ECD analyses of OCPs in the different samples gave variable levels of the OCPS in the investigated samples. The concentrations of the OCPs in the fish ranged from 0.01 to 1.87 ng/g. Significantly, p,p'-DDE in the fish were higher (average 1.87 and 1.82 ng/g for wet and dry seasons respectively) compared with other OCPs. The physicochemical parameters analysis showed variable results in the investigated samples. The estimated risk from trace metals contamination due to consumption of the fish revealed hazard quotient (HQ) values greater than unity, indicating risk in consumption of the fish. The estimated risk in terms of dermal absorption through swimming in the water classified the studied river as unpolluted since HQ values were all less than unity. The estimated risk of OCPs in water and fish revealed the suitability of the water and fish for human consumption at the time of the study. Principal component analysis (PCA) revealed the investigated parameters which exerted influence in the water environment in both seasons. For sustainability of the river for use by the present generation without compromising standard for future generations, routine monitoring of these chemicals in the river is strongly advocated.`,
  },
  {
    title: "Chemical Constituents and Pharmacological Activities of Lasianthera africana Leaves",
    author: "Desire ThankGod Christopher",
    degree: "MSc",
    date: "2023-06",
    dateType: "submitted",
    field: "Organic Chemistry",
    supervisors: [staff("emmanuel-essien")],
    abstract: `Lasianthera africana is an edible vegetable frequently utilised in major cuisines of Southern Nigeria. The leaves of L. africana (dark glossy leaf variety) have traditional uses for the treatment of various diseases. The leaves of L. africana were evaluated for chemical composition, acute toxicity, anti-inflammatory, antinociceptive, and antioxidant activities using standard procedures. The crude extract was obtained with the use of methanol as extraction solvent; other extracts were successively extracted with solvents of different polarities (dichloromethane, ethyl acetate and methanol). The ethyl acetate extract of L. africana leaves was further purified with vacuum liquid chromatography (VLC) and open column chromatography (CC). Phytochemical screening of the crude methanol extract revealed the presence of saponins and tannins in high concentration; alkaloids, flavonoids, anthraquinones, and cardiac glycosides in moderate amount. The most abundant constituents in the gas chromatography-mass spectrometry of the dichloromethane extract (24 constituents), fixed oils obtained by VLC (46constituents) and CCsub-fractions of the ethyl acetate fraction (17 constituents), were 9-(z) octadecenamide (18.8 %), 1-nonadecene (13.2 %) and hexadecanoic acid, methyl ester (31.5 %), respectively. A median lethal dose (4740 mg/kg) was obtained for the crude methanol extract by oral route using albino mice. In the egg albumin-induced oedema assay, the crude methanol extract demonstrated 64 % oedema inhibition at low dose (474 mg/kg) and 66 % oedema inhibition at high dose (1422 mg/kg). In the acetic acid induced writhing model, the crude methanol extract exhibited 58 % pain inhibition at low dose (474 mg/kg) and 76 % pain inhibition at high dose (1422 mg/kg). The crude methanol extract (100 μg/mL) produced antioxidant activity (absorbance, 1.782) in ferric reducing power assay and also scavenged 90% of diphenyl-1-picrylhyrazyl free radicals. These results indicate that the leaves of L. africana (dark glossy leaf variety) are endowed with good anti-inflammatory, analgesic, and antioxidant constituents that deserve further purification to isolate the bioactive compounds.`,
  },
];
