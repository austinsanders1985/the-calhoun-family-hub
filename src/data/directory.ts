import { BranchSlug } from "./branches";

export interface DirectoryMember {
  id: string;
  name: string;
  role: string;
  branch: BranchSlug;
  branchLabel: string;
  city: string;
  email: string;
  phone: string;
  generation: string;
}

export const FAMILY_DIRECTORY: DirectoryMember[] = [
  {
    id: "mem-1",
    name: "Evelyn Calhoun-Rivers",
    role: "South Carolina Branch Coordinator & Family Historian",
    branch: "south-carolina",
    branchLabel: "South Carolina",
    city: "Charleston, SC",
    email: "evelyn.sc@calhounfamily.example",
    phone: "(843) 555-0142",
    generation: "3rd Generation",
  },
  {
    id: "mem-2",
    name: "Arthur & Patricia Calhoun",
    role: "Reunion Hospitality Chairs",
    branch: "south-carolina",
    branchLabel: "South Carolina",
    city: "Columbia, SC",
    email: "arthur.patricia@calhounfamily.example",
    phone: "(803) 555-0188",
    generation: "3rd Generation",
  },
  {
    id: "mem-3",
    name: "Marcus Calhoun",
    role: "Midwest Branch Coordinator",
    branch: "midwest",
    branchLabel: "Midwest",
    city: "Chicago, IL",
    email: "marcus.mw@calhounfamily.example",
    phone: "(312) 555-0194",
    generation: "4th Generation",
  },
  {
    id: "mem-4",
    name: "Walter & Loretta Calhoun",
    role: "Midwest Elders Council",
    branch: "midwest",
    branchLabel: "Midwest",
    city: "Oak Park, IL",
    email: "walter.loretta@calhounfamily.example",
    phone: "(708) 555-0126",
    generation: "2nd Generation",
  },
  {
    id: "mem-5",
    name: "Dr. Simone Calhoun-Brooks",
    role: "East Branch Coordinator & Scholarship Lead",
    branch: "east",
    branchLabel: "East",
    city: "Washington, DC",
    email: "simone.east@calhounfamily.example",
    phone: "(202) 555-0173",
    generation: "4th Generation",
  },
  {
    id: "mem-6",
    name: "Robert & Denise Calhoun",
    role: "East Coast Events Committee",
    branch: "east",
    branchLabel: "East",
    city: "Silver Spring, MD",
    email: "robert.denise@calhounfamily.example",
    phone: "(301) 555-0165",
    generation: "3rd Generation",
  },
  {
    id: "mem-7",
    name: "Derrick & Naomi Calhoun",
    role: "West Branch Coordinators & Digital Archivists",
    branch: "west",
    branchLabel: "West",
    city: "Pasadena, CA",
    email: "derrick.west@calhounfamily.example",
    phone: "(626) 555-0151",
    generation: "4th Generation",
  },
  {
    id: "mem-8",
    name: "Brianna Calhoun-Lopez",
    role: "Pacific Northwest Liaison",
    branch: "west",
    branchLabel: "West",
    city: "Seattle, WA",
    email: "brianna.pnw@calhounfamily.example",
    phone: "(206) 555-0139",
    generation: "4th Generation",
  },
  {
    id: "mem-9",
    name: "Tanya Calhoun-Mitchell",
    role: "South Branch Coordinator",
    branch: "south",
    branchLabel: "South",
    city: "Atlanta, GA",
    email: "tanya.south@calhounfamily.example",
    phone: "(404) 555-0118",
    generation: "4th Generation",
  },
  {
    id: "mem-10",
    name: "Jordan & Hannah Calhoun",
    role: "Young Families & Youth Committee",
    branch: "south",
    branchLabel: "South",
    city: "Atlanta, GA",
    email: "jordan.hannah@calhounfamily.example",
    phone: "(404) 555-0182",
    generation: "5th Generation",
  },
];
