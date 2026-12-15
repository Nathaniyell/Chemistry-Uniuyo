import type { StaticImageData } from "next/image";

import labInUse from "@/public/images/lab-commissioning/commissioning4.jpg";
import labInUse2 from "@/public/images/lab-commissioning/commissioning2.jpg";
import lab from "@/public/images/chemistry_lab/lab.jpg";
import lab1 from "@/public/images/chemistry_lab/lab1.jpg";
import lab2 from "@/public/images/chemistry_lab/lab2.jpg";
import lab3 from "@/public/images/chemistry_lab/lab3.jpg";
import lab4 from "@/public/images/chemistry_lab/lab4.jpg";
import lab5 from "@/public/images/chemistry_lab/lab5.jpg";
import lab6 from "@/public/images/chemistry_lab/lab6.jpg";

import ug from "@/public/images/chemistry_lab/ug.jpg";
import ug1 from "@/public/images/chemistry_lab/ug1.jpg";
import ug2 from "@/public/images/chemistry_lab/ug2.jpg";
import ug3 from "@/public/images/chemistry_lab/ug3.jpg";
import ug4 from "@/public/images/chemistry_lab/ug4.jpg";

import gcms from "@/public/images/chemistry_lab/gcms.jpg";
import gcms1 from "@/public/images/chemistry_lab/gcms1.jpg";
import gcms3 from "@/public/images/chemistry_lab/gcms3.jpg";

import equipmentRoom from "@/public/images/chemistry_lab/eqpR1.jpg";

import weighing from "@/public/images/chemistry_lab/weighing_room.jpg";
import weighing3 from "@/public/images/chemistry_lab/weighing_room3.jpg";

import prepRoom from "@/public/images/chemistry_lab/prep_room.jpg";
import prepRoom2 from "@/public/images/chemistry_lab/prep_room2.jpg";

export type Facility = {
  /** Used as the section's anchor, e.g. /resources#gc-ms */
  id: string;
  name: string;
  description: string;
  /** The first photo is the one shown when the page loads. */
  images: StaticImageData[];
};

/** The first facility is shown large at the top of the resources page. */
export const facilities: Facility[] = [
  {
    id: "research-laboratory",
    name: "Advanced Research Laboratory",
    description:
      "The department's first fully equipped research laboratory, commissioned by the Vice Chancellor on August 5, 2025. It supports undergraduate and postgraduate training as well as interdisciplinary research.",
    images: [labInUse, labInUse2, lab, lab1, lab2, lab3, lab4, lab5, lab6],
  },
  {
    id: "undergraduate-laboratory",
    name: "Undergraduate Research Laboratory",
    description: "A large open laboratory with rows of workbenches, reagent racks, sinks and a fume cupboard.",
    images: [ug, ug1, ug2, ug3, ug4],
  },
  {
    id: "gc-ms",
    name: "GC-MS",
    description:
      "Agilent 7890A gas chromatography system, used to separate and identify the compounds in a sample.",
    images: [gcms3, gcms, gcms1],
  },
  {
    id: "equipment-room",
    name: "Equipment Room",
    description: "A dedicated room for the department's analytical instruments and the computers that run them.",
    images: [equipmentRoom],
  },
  {
    id: "weighing-room",
    name: "Weighing Room",
    description: "A separate room for the laboratory balances, away from the main workbenches.",
    images: [weighing, weighing3],
  },
  {
    id: "preparatory-room",
    name: "Preparatory Room",
    description: "Where reagents and solutions are made up ahead of laboratory work.",
    images: [prepRoom, prepRoom2],
  },
];
