import { BranchSlug } from "./branches";

export type EventCategory =
  | "Reunion"
  | "Celebration"
  | "Virtual"
  | "Regional Gathering"
  | "Heritage";

export interface FamilyEvent {
  id: string;
  title: string;
  month: string;
  day: string;
  year: string;
  isoDate: string;
  time: string;
  location: string;
  branch: BranchSlug | "all";
  branchLabel: string;
  category: EventCategory;
  description: string;
  host: string;
  rsvpCount: number;
}

export const INITIAL_EVENTS: FamilyEvent[] = [
  {
    id: "evt-virtual-film-night",
    title: "Calhoun Heritage Film Screening & Story Night",
    month: "JAN",
    day: "24",
    year: "2027",
    isoDate: "2027-01-24",
    time: "6:00 PM EST / 3:00 PM PST",
    location: "Virtual Family Room (Zoom)",
    branch: "west",
    branchLabel: "All Branches (Hosted by West)",
    category: "Virtual",
    description:
      "Gather around the screen for the premiere of our newly digitized 1968–1974 Calhoun Super-8 family reels, followed by live storytelling from our elders.",
    host: "Derrick & Naomi Calhoun",
    rsvpCount: 44,
  },
  {
    id: "evt-sc-planning-brunch",
    title: "2027 Reunion Planning & Lowcountry Oyster Roast",
    month: "FEB",
    day: "14",
    year: "2027",
    isoDate: "2027-02-14",
    time: "1:00 PM – 5:00 PM EST",
    location: "Magnolia Pavilion, Charleston, SC",
    branch: "south-carolina",
    branchLabel: "South Carolina",
    category: "Heritage",
    description:
      "Kick off reunion year at our home roots with fresh oysters, sweet tea, and committee planning for the July 2027 Homecoming weekend.",
    host: "Evelyn Calhoun-Rivers",
    rsvpCount: 31,
  },
  {
    id: "evt-east-maya-brunch",
    title: "Celebratory Brunch for Dr. Maya Calhoun",
    month: "APR",
    day: "11",
    year: "2027",
    isoDate: "2027-04-11",
    time: "11:30 AM – 2:30 PM EDT",
    location: "Harbor Terrace Room, Baltimore, MD",
    branch: "east",
    branchLabel: "East",
    category: "Celebration",
    description:
      "Raise a glass to Dr. Maya Calhoun as we celebrate her medical school graduation and Pediatrics residency match at Johns Hopkins.",
    host: "Robert & Denise Calhoun",
    rsvpCount: 38,
  },
  {
    id: "evt-south-memorial-bbq",
    title: "South Branch Memorial Day Smokehouse & Cobbler Contest",
    month: "MAY",
    day: "29",
    year: "2027",
    isoDate: "2027-05-29",
    time: "12:00 PM – 7:00 PM EDT",
    location: "Piedmont Park Meadow, Atlanta, GA",
    branch: "south",
    branchLabel: "South",
    category: "Regional Gathering",
    description:
      "Bring your folding chairs, spades partners, and best peach cobbler entry for our annual Sunbelt cookout and youth relay games.",
    host: "Tanya Calhoun-Mitchell",
    rsvpCount: 52,
  },
  {
    id: "evt-midwest-lakefront",
    title: "Midwest Branch Summer Lakefront Picnic",
    month: "JUN",
    day: "19",
    year: "2027",
    isoDate: "2027-06-19",
    time: "11:00 AM – 6:00 PM CDT",
    location: "Promontory Point, Chicago, IL",
    branch: "midwest",
    branchLabel: "Midwest",
    category: "Regional Gathering",
    description:
      "Our annual Juneteenth weekend tradition on Lake Michigan featuring live music, family trivia, and our Calhoun Scholars recognition.",
    host: "Marcus Calhoun",
    rsvpCount: 41,
  },
  {
    id: "evt-biennial-reunion-2027",
    title: "42nd Biennial Calhoun Family Reunion: Coming Home to SC",
    month: "JUL",
    day: "16",
    year: "2027",
    isoDate: "2027-07-16",
    time: "July 16–18, 2027 (All Weekend)",
    location: "Charleston & Columbia, SC",
    branch: "south-carolina",
    branchLabel: "All Branches • South Carolina Root",
    category: "Reunion",
    description:
      "All five branches unite in South Carolina for three unforgettable days: Royal Purple & Gold Gala, Heritage Picnic, Family Talent Showcase, and Sunday Worship.",
    host: "South Carolina Host Committee",
    rsvpCount: 146,
  },
];
