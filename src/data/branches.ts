export type BranchSlug =
  | "south-carolina"
  | "midwest"
  | "east"
  | "west"
  | "south";

export interface FamilyBranch {
  slug: BranchSlug;
  name: string;
  tagline: string;
  isRoot?: boolean;
  accentColor: "gold" | "purple" | "blue";
  states: string[];
  hubCity: string;
  memberCount: number;
  coordinator: string;
  coordinatorEmail: string;
  established: string;
  story: string;
  traditions: string[];
}

export const FAMILY_BRANCHES: FamilyBranch[] = [
  {
    slug: "south-carolina",
    name: "South Carolina",
    tagline: "Our Heritage Root & Ancestral Home",
    isRoot: true,
    accentColor: "gold",
    states: ["South Carolina"],
    hubCity: "Charleston & Columbia, SC",
    memberCount: 64,
    coordinator: "Evelyn Calhoun-Rivers",
    coordinatorEmail: "evelyn.sc@calhounfamily.example",
    established: "1894",
    story:
      "Every branch of the Calhoun family traces its roots back to South Carolina. From Sunday dinners beneath live oaks in the Lowcountry to our historic biennial family reunions, South Carolina remains the heartbeat of our heritage, storytelling, and shared legacy.",
    traditions: [
      "Biennial Homecoming & Heritage Sunday",
      "Lowcountry Oyster Roast & Fish Fry",
      "Calhoun Family Archive & Oral History Preservation",
    ],
  },
  {
    slug: "midwest",
    name: "Midwest",
    tagline: "Heartland Gatherings & Great Lakes Pride",
    accentColor: "purple",
    states: ["Illinois", "Ohio", "Michigan", "Indiana", "Missouri"],
    hubCity: "Chicago, IL & Columbus, OH",
    memberCount: 48,
    coordinator: "Marcus Calhoun",
    coordinatorEmail: "marcus.mw@calhounfamily.example",
    established: "1946",
    story:
      "Rooted in the postwar migration north, the Midwest branch built thriving households across Chicago, Detroit, and Columbus. Known for legendary summer park cookouts, bowling nights, and strong college scholarship mentorship.",
    traditions: [
      "Lakefront Summer Family Picnic",
      "Annual Holiday Cookie & Recipe Exchange",
      "Calhoun Scholars Mentorship Circle",
    ],
  },
  {
    slug: "east",
    name: "East",
    tagline: "Atlantic Corridor & Historic Cities",
    accentColor: "blue",
    states: ["New York", "Maryland", "Virginia", "Pennsylvania", "DC"],
    hubCity: "Washington, DC & Brooklyn, NY",
    memberCount: 52,
    coordinator: "Dr. Simone Calhoun-Brooks",
    coordinatorEmail: "simone.east@calhounfamily.example",
    established: "1953",
    story:
      "Stretching from the DMV to New York and Philadelphia, the East Coast branch brings together educators, physicians, artists, and entrepreneurs who gather each autumn for culture, fine dining, and milestone celebrations.",
    traditions: [
      "Autumn Brunch on the Potomac",
      "New Year's Eve Toast & Jazz Night",
      "East Coast Museum & Heritage Walks",
    ],
  },
  {
    slug: "west",
    name: "West",
    tagline: "Pacific Horizons & Mountain Spirit",
    accentColor: "blue",
    states: ["California", "Washington", "Arizona", "Colorado", "Nevada"],
    hubCity: "Los Angeles, CA & Seattle, WA",
    memberCount: 37,
    coordinator: "Derrick Calhoun",
    coordinatorEmail: "derrick.west@calhounfamily.example",
    established: "1968",
    story:
      "From Southern California beaches to the Pacific Northwest and the Rockies, our West Coast branch carries Calhoun warmth across the western states with outdoor retreats, coastal Thanksgiving feasts, and tech-savvy virtual check-ins.",
    traditions: [
      "Pacific Coast Thanksgiving Potluck",
      "Spring Wine Country & Trail Retreat",
      "Monthly Cross-Country Sunday Video Tea",
    ],
  },
  {
    slug: "south",
    name: "South",
    tagline: "Southern Hospitality Across the Gulf & Sunbelt",
    accentColor: "purple",
    states: ["Georgia", "Texas", "North Carolina", "Tennessee", "Florida"],
    hubCity: "Atlanta, GA & Houston, TX",
    memberCount: 59,
    coordinator: "Tanya Calhoun-Mitchell",
    coordinatorEmail: "tanya.south@calhounfamily.example",
    established: "1961",
    story:
      "Our fastest-growing regional branch spans Atlanta, Charlotte, Nashville, and Houston. The South branch keeps the spirit of porch hospitality alive with backyard barbecues, graduation send-offs, and youth sports cheering sections.",
    traditions: [
      "Memorial Day Smokehouse & Cobbler Contest",
      "Back-to-School Youth Celebration",
      "Holiday Gospel & Caroling Evening",
    ],
  },
];

export function getBranchBySlug(slug: string): FamilyBranch | undefined {
  return FAMILY_BRANCHES.find((b) => b.slug === slug);
}
