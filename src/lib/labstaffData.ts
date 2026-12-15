import type { StaticImageData } from "next/image";
import ekaete from "@/public/images/lab-staff/eliz.jpg"
import ekaete2 from "@/public/images/lab-staff/eliz2.jpg"
import iniobong from "@/public/images/lab-staff/iniobong.jpg"
import uyai from "@/public/images/lab-staff/uyai.jpg"
import uyai3 from "@/public/images/lab-staff/uyai3.jpg"
import ufiah from "@/public/images/lab-staff/ufia.jpg"
import ufiah2 from "@/public/images/lab-staff/ufia2.jpg"
import ufiah3 from "@/public/images/lab-staff/ufia3.jpg"
import uduakUbit from "@/public/images/lab-staff/uduakUbit.jpg"
import secretary from "@/public/images/lab-staff/secretary.jpg"
import oluwatoyin from "@/public/images/lab-staff/oluwatoyin.jpg"
import oluwatoyin2 from "@/public/images/lab-staff/oluwatoyin2.jpg"
import mrs from "@/public/images/lab-staff/mrs.jpg"
import itohowo from "@/public/images/teachingstaff/itohowo.jpg"

export type TechnicalStaffGroup = "technologists" | "laboratory" | "research" | "administration";

export interface TechnicalStaff {
    name: string;
    role: string;
    /** Leave empty if not known; the line is then hidden. */
    qualifications: string;
    group: TechnicalStaffGroup;
    /** The first photo is the one shown on the card, so put the clearest portrait first. */
    image: StaticImageData[];
    /** Zoom the photo slightly, e.g. to crop out black bars (1.1 = 10%). */
    imageScale?: number;
    /** Set when someone retires, e.g. "January 2026". Moves them to the "Retired" section. */
    retired?: string;
}

export const labStaffData: TechnicalStaff[] = [
    {
        name: "Mrs. Ubon Effiong",
        role: "Principal Technologist",
        group: "technologists",
        qualifications: "OND, HND (Chemistry), Akwa Ibom State Polytechnic, Ikot Osurua",
        image: []
    },
    {
        name: "Mrs. Uduak Ubit",
        role: "Senior Technologist",
        group: "technologists",
        qualifications: "OND, HND (Chemistry)",
        image: [uduakUbit]
    },
    {
        name: "Mrs. Philomena Ufiah",
        role: "Technologist I",
        group: "technologists",
        qualifications: "OND, HND, NISLT (Chemistry / Biochemistry)",
        image: [ufiah3, ufiah, ufiah2],
        retired: "January 2026"
    },
    {
        name: "Miss Uduak Udoma",
        role: "Technologist I",
        group: "technologists",
        qualifications: "",
        image: [mrs]
    },
    {
        name: "Mrs. Ekaete Okpukpan",
        role: "Technologist I",
        group: "technologists",
        qualifications: "HND, NISLT (Microbiology)",
        image: [ekaete2, ekaete]
    },
    {
        name: "Uwem Bassey",
        role: "Technologist II",
        group: "technologists",
        qualifications: "",
        image: []
    },
    {
        name: "Otobong Asuquo",
        role: "Technologist II",
        group: "technologists",
        qualifications: "",
        image: []
    },
    {
        name: "Mrs. Oluwatoyin Akpabio",
        role: "Technologist II",
        group: "technologists",
        qualifications: "",
        image: [oluwatoyin2, oluwatoyin]
    },
    {
        name: "Mr. Kokoette Okokon",
        role: "Lab Supervisor",
        group: "laboratory",
        qualifications: "OND, B.Sc (Chemistry)",
        image: []
    },
    {
        name: "Miss Uyai Inoyo",
        role: "Laboratory Technician",
        group: "laboratory",
        qualifications: "HND (Microbiology), Heritage Polytechnic, Eket",
        image: [uyai3, uyai]
    },
    {
        name: "Mrs. Iniobong Archibong",
        role: "Laboratory Technician",
        group: "laboratory",
        qualifications: "HND (Biochemistry), Akwa Ibom State Polytechnic, Ikot Osurua",
        image: [iniobong]
    },
    {
        name: "Dr. Itohowo Asuquo",
        role: "Post Doctoral Fellow",
        group: "research",
        qualifications: "",
        image: [itohowo],
        imageScale: 1.1
    },
    {
        name: "Mrs. Glory James",
        role: "HOD's Secretary",
        group: "administration",
        qualifications: "OND (Business Administration)",
        image: [secretary]
    },
];
