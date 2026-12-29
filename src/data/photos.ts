import { BranchSlug } from "./branches";

export type PhotoCategory =
  | "Reunions"
  | "Holidays"
  | "Heritage"
  | "Regional";

export interface FamilyPhoto {
  id: string;
  title: string;
  caption: string;
  date: string;
  location: string;
  category: PhotoCategory;
  branch: BranchSlug;
  branchLabel: string;
  photographer: string;
  src: string;
  aspect: "landscape" | "portrait" | "square";
}

export const FAMILY_PHOTOS: FamilyPhoto[] = [
  {
    id: "photo-charleston-gala",
    title: "Royal Purple & Gold Reunion Banquet",
    caption:
      "Three generations gathered in Charleston for our 41st Biennial Banquet, wearing our signature royal purple and gold crest colors.",
    date: "July 2025",
    location: "Charleston, SC",
    category: "Reunions",
    branch: "south-carolina",
    branchLabel: "South Carolina",
    photographer: "Andre Calhoun",
    src: "/images/gallery/reunion-banquet.svg",
    aspect: "landscape",
  },
  {
    id: "photo-ancestral-oaks",
    title: "Sunday Beneath the Lowcountry Oaks",
    caption:
      "Morning fellowship and family portrait beneath the century-old live oaks at our historic South Carolina homecoming grounds.",
    date: "July 2025",
    location: "Columbia, SC",
    category: "Heritage",
    branch: "south-carolina",
    branchLabel: "South Carolina",
    photographer: "Evelyn Calhoun-Rivers",
    src: "/images/gallery/heritage-oaks.svg",
    aspect: "portrait",
  },
  {
    id: "photo-chicago-anniversary",
    title: "Uncle Walter & Aunt Loretta's 50th",
    caption:
      "A golden toast in Chicago celebrating five decades of marriage, family devotion, and Midwest hospitality.",
    date: "November 2026",
    location: "Chicago, IL",
    category: "Regional",
    branch: "midwest",
    branchLabel: "Midwest",
    photographer: "Marcus Calhoun",
    src: "/images/gallery/midwest-golden.svg",
    aspect: "square",
  },
  {
    id: "photo-thanksgiving-table",
    title: "Pacific Coast Thanksgiving Feast",
    caption:
      "Thirty-two cousins packed around three connected dining tables in Pasadena for smoked turkey, greens, and sweet potato pie.",
    date: "November 2026",
    location: "Pasadena, CA",
    category: "Holidays",
    branch: "west",
    branchLabel: "West",
    photographer: "Naomi Calhoun",
    src: "/images/gallery/west-thanksgiving.svg",
    aspect: "landscape",
  },
  {
    id: "photo-east-graduation",
    title: "Dr. Maya Calhoun's White Coat & Hooding",
    caption:
      "East Coast relatives beaming with pride on the steps of Howard University after Maya's medical school hooding ceremony.",
    date: "May 2026",
    location: "Washington, DC",
    category: "Regional",
    branch: "east",
    branchLabel: "East",
    photographer: "Dr. Simone Calhoun-Brooks",
    src: "/images/gallery/east-graduation.svg",
    aspect: "portrait",
  },
  {
    id: "photo-south-bbq",
    title: "Atlanta Smokehouse & Youth Relays",
    caption:
      "Backyard laughter, championship peach cobbler, and the annual three-legged race at our South branch cookout.",
    date: "May 2026",
    location: "Atlanta, GA",
    category: "Reunions",
    branch: "south",
    branchLabel: "South",
    photographer: "Tanya Calhoun-Mitchell",
    src: "/images/gallery/south-cookout.svg",
    aspect: "square",
  },
  {
    id: "photo-family-quilt",
    title: "The 1954 Calhoun Heritage Quilt",
    caption:
      "Hand-stitched by Great-Grandmother Clara in South Carolina and lovingly preserved for display at every biennial reunion.",
    date: "Archived 2025",
    location: "Orangeburg, SC",
    category: "Heritage",
    branch: "south-carolina",
    branchLabel: "South Carolina",
    photographer: "Calhoun Archive",
    src: "/images/gallery/heritage-quilt.svg",
    aspect: "landscape",
  },
  {
    id: "photo-holiday-carols",
    title: "Christmas Eve Carols & Hot Cider",
    caption:
      "Cousins from Georgia, North Carolina, and Texas harmonizing by the fireplace during our annual Christmas Eve gathering.",
    date: "December 2025",
    location: "Charlotte, NC",
    category: "Holidays",
    branch: "south",
    branchLabel: "South",
    photographer: "Jordan Calhoun",
    src: "/images/gallery/holiday-carols.svg",
    aspect: "square",
  },
];
