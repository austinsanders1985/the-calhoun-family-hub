import { BranchSlug } from "./branches";

export type UpdateCategory =
  | "Reunion News"
  | "Graduation"
  | "New Arrival"
  | "Milestone"
  | "Heritage";

export interface FamilyUpdate {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  date: string;
  author: string;
  branch: BranchSlug;
  branchLabel: string;
  category: UpdateCategory;
  featured?: boolean;
}

export const FAMILY_UPDATES: FamilyUpdate[] = [
  {
    id: "reunion-2027-charleston",
    title: "2027 Calhoun Family Reunion Dates Announced for Charleston!",
    excerpt:
      "Save the date for July 16–18, 2027 as all five regional branches return home to South Carolina for our 42nd Biennial Reunion.",
    content: [
      "The South Carolina Host Committee is thrilled to announce that our 42nd Biennial Calhoun Family Reunion will take place July 16–18, 2027, in historic Charleston, South Carolina.",
      "Weekend highlights include Friday evening's Royal Purple & Gold Welcome Reception, Saturday's Lowcountry Heritage Picnic and Youth Games, and Sunday morning's Family Worship & Memorial Service.",
      "Group hotel blocks at the Harborview Inn and registration packets will open in February 2027. Regional branch coordinators are collecting T-shirt sizes and family cookbook submissions now—please reach out to your branch lead to be included in the commemorative booklet.",
    ],
    date: "December 18, 2026",
    author: "Evelyn Calhoun-Rivers",
    branch: "south-carolina",
    branchLabel: "South Carolina",
    category: "Reunion News",
    featured: true,
  },
  {
    id: "maya-calhoun-medical-school",
    title: "Congratulations to Dr. Maya Calhoun on Her Residency Match!",
    excerpt:
      "Our East Coast branch celebrates Maya Calhoun, who matched into Pediatrics at Johns Hopkins Hospital this winter.",
    content: [
      "Please join us in celebrating Maya Calhoun (daughter of Robert and Denise Calhoun of Silver Spring, MD), who officially matched into the Pediatrics Residency Program at Johns Hopkins Hospital.",
      "Maya graduated with honors from Howard University College of Medicine and credited the Calhoun Scholars Mentorship Circle for supporting her throughout her clinical rotations.",
      "A family celebratory brunch will be hosted in Baltimore this spring—check the Family Events calendar to RSVP and leave a note of encouragement for Dr. Maya!",
    ],
    date: "December 10, 2026",
    author: "Dr. Simone Calhoun-Brooks",
    branch: "east",
    branchLabel: "East",
    category: "Graduation",
    featured: true,
  },
  {
    id: "welcome-baby-elijah",
    title: "Welcome to the World, Baby Elijah James Calhoun!",
    excerpt:
      "Jordan and Hannah Calhoun of Atlanta welcomed their first son, Elijah James, weighing 7 lbs 11 oz. Mother and baby are thriving!",
    content: [
      "The South branch has a joyful new addition! Elijah James Calhoun arrived on November 29, 2026, at 6:42 AM in Atlanta, Georgia, weighing 7 pounds, 11 ounces and measuring 20 inches long.",
      "Proud grandparents Arthur and Patricia Calhoun made the drive straight from Columbia, South Carolina to welcome their fifth grandchild.",
      "Cards, baby books, and warm wishes can be coordinated through Tanya Calhoun-Mitchell in the South branch directory.",
    ],
    date: "December 2, 2026",
    author: "Tanya Calhoun-Mitchell",
    branch: "south",
    branchLabel: "South",
    category: "New Arrival",
    featured: true,
  },
  {
    id: "golden-anniversary-walter-loretta",
    title: "Celebrating 50 Golden Years: Uncle Walter & Aunt Loretta",
    excerpt:
      "Over 80 family members gathered in Chicago to toast half a century of love, laughter, and legendary sweet potato pies.",
    content: [
      "On November 14, 2026, relatives from all five branches converged on Chicago to honor Uncle Walter and Aunt Loretta Calhoun on their 50th Wedding Anniversary.",
      "The evening featured a surprise slideshow of photographs spanning 1976 to 2026, a live jazz quartet, and a heartfelt vow renewal led by Reverend Thomas Calhoun.",
      "Highlights from the celebration have already been uploaded to the Photo Gallery under the Milestones & Regional tabs.",
    ],
    date: "November 19, 2026",
    author: "Marcus Calhoun",
    branch: "midwest",
    branchLabel: "Midwest",
    category: "Milestone",
  },
  {
    id: "west-coast-oral-history",
    title: "West Coast Branch Digitizes 1960s Calhoun Family Super-8 Reels",
    excerpt:
      "Derrick and Naomi Calhoun have restored four reels of 1968–1974 family gatherings in Charleston and Los Angeles.",
    content: [
      "After discovering four canisters of Super-8 film tucked away in Granddad's cedar chest, the West Coast branch partnered with an archival studio in Pasadena to digitize nearly 45 minutes of priceless family history.",
      "The footage captures the 1970 Calhoun Reunion picnic in Columbia, SC, as well as the very first West Coast Thanksgiving dinner in Los Angeles.",
      "We will host a virtual screening night in January 2027 so elders and younger cousins alike can watch together and help identify every smiling face.",
    ],
    date: "November 8, 2026",
    author: "Derrick Calhoun",
    branch: "west",
    branchLabel: "West",
    category: "Heritage",
  },
  {
    id: "calhoun-cookbook-vol-3",
    title: "Call for Recipes: The Calhoun Family Cookbook, Volume III",
    excerpt:
      "Submit your favorite Sunday dinner classics, desserts, and family food stories by March 1, 2027.",
    content: [
      "Our beloved family cookbook is getting a brand-new third edition in time for the 2027 Charleston Reunion!",
      "Whether it's Grandma Ruth's buttermilk biscuits, Uncle Ray's smoked brisket rub, or a modern weeknight favorite from the younger generation, we want every branch represented.",
      "Include a short memory about who taught you the recipe and which branch you represent. Printed hardcover keepsakes will be available for pre-order next spring.",
    ],
    date: "October 26, 2026",
    author: "Evelyn Calhoun-Rivers",
    branch: "south-carolina",
    branchLabel: "South Carolina",
    category: "Heritage",
  },
];
