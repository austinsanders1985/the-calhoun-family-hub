export interface NameOriginEntry {
  id: string;
  title: string;
  badge: string;
  summary: string;
  isFolklore: boolean;
}

export type TimelineCategory = "Town History" | "Family Milestone";

export interface TimelineEntry {
  id: string;
  year: string;
  title: string;
  description: string;
  category: TimelineCategory;
}

export interface LocalLandmark {
  id: string;
  name: string;
  distance: string;
  description: string;
}

export interface NotablePerson {
  id: string;
  name: string;
  role: string;
  description: string;
}

export const aboutUs = {
  heading: "About Us",
  eyebrow: "Our Lineage & Purpose",
  locationTag: "Ninety Six, South Carolina 29666",
  body: "The descendants of John Calvin Calhoun and Adeline Calhoun are a determined group committed to keeping the lineage of these remarkable individuals known to those who desire to understand where they come from, how their culture and character were shaped, and the historical context of their being in this world. This site hopes to shed light on the lost or forgotten history of our lineage and the strength this name carries in the lives of all who continue the legacy of the Calhoun Family from Ninety Six, South Carolina, 29666.",
};

export const HISTORY_INTRO = {
  eyebrow: "Ancestral Anchor • Greenwood County, SC",
  heading: "Our Roots in Ninety Six, South Carolina",
  summary:
    "Nestled in Greenwood County about nine miles northeast of Greenwood, the historic town of Ninety Six is the anchor for the Calhoun family's five branches. Established as a colonial frontier trading post around 1730 and incorporated on May 27, 1905, this close-knit community of ~2,076 residents (2020 Census, 1.82 sq mi) connects our family heritage to nearly three centuries of South Carolina history.",
  calloutTitle: "Our Roots: Ninety Six, SC",
  calloutBody:
    "Explore the storied Greenwood County town at the heart of the Calhoun family's origins—from the mysteries behind its name and Revolutionary War Star Fort to the milestones that connect all five branches.",
};

export const HERO_STATS = [
  { label: "Established", value: "c. 1730" },
  { label: "Incorporated", value: "May 27, 1905" },
  { label: "Location", value: "Greenwood County, SC" },
  { label: "Landmark", value: "Historic Star Fort" },
];

export const TOWN_SNAPSHOT = {
  location:
    "Greenwood County, SC (~9 miles northeast of Greenwood, 5 miles from Lake Greenwood State Park, 2 miles from Ninety Six National Historic Site)",
  population: "~2,076 (2020 Census) across 1.82 sq mi",
  founded:
    "Frontier trading post c. 1730; incorporated as the Town of Ninety Six on May 27, 1905",
  highlights:
    "Festival of Stars, Ninety Six Trail (1.3-mile historic rail-trail), and the restored 1915 Ninety Six Depot (National Register of Historic Places)",
};

export const nameOrigins: NameOriginEntry[] = [
  {
    id: "96-miles-to-keowee",
    title: "96 Miles to Keowee",
    badge: "Popular Theory",
    summary:
      "Early traders estimated the settlement was 96 miles from the Cherokee town of Keowee (though modern measurements put it closer to 78 miles). Nearby names like Six Mile, 18 Mile Creek, Three & Twenty Creek, and Six & Twenty Creek kept this theory popular, and it was widely taught in SC schools in the late 1960s and early 1970s.",
    isFolklore: false,
  },
  {
    id: "9-and-6-creeks",
    title: "The 9 and 6 Creeks",
    badge: "Historical Map Theory",
    summary:
      'Traders along the Cherokee Path noted landmarks on maps, including six creeks flowing south away from the Saluda River and nine creeks flowing south away from the Savannah River—marking them as "6" and "9." Historians using USGS maps believe the town\'s name may have evolved from those references.',
    isFolklore: false,
  },
  {
    id: "welsh-nant-sych",
    title: 'Welsh "Nant-Sych" & Surveyor\'s Chains',
    badge: "Other Theories",
    summary:
      'Additional speculation points to the Welsh phrase nant-sych ("dry gulch") or traditional English parish land measurements by surveyor\'s chain, though neither has been confirmed.',
    isFolklore: false,
  },
  {
    id: "legend-96th-mile-post",
    title: "The Legend of the 96th Mile Post",
    badge: "Local Legend / Unverified",
    summary:
      "There is a third story about the origins of Ninety Six, S.C. which suggests that a Native American rode her horse ninety six miles to warn a Confederate soldier with whom she was in love, that her tribe was going to attack the Confederate camp. The horse was believed to have died at this 96th Mile Post close to the camp of her beloved. This is not based on known facts.",
    isFolklore: true,
  },
];

export const timeline: TimelineEntry[] = [
  {
    id: "tl-1730",
    year: "c. 1730",
    title: "Colonial Frontier Trading Post",
    description:
      "Colonial frontier trading post established along the Cherokee Path; later becomes seat of the Ninety Six District (July 1769).",
    category: "Town History",
  },
  {
    id: "tl-1775-1781",
    year: "1775–1781",
    title: "Revolutionary War & Siege of the Star Fort",
    description:
      "Site of the first Revolutionary War land battle south of New England (Nov 1775) and the 28-day Patriot siege of the British Star Fort (May 22–June 19, 1781), engineered on the Patriot side by Col. Tadeusz Kościuszko. Today preserved as Ninety Six National Historic Site.",
    category: "Town History",
  },
  {
    id: "tl-1869-1897",
    year: "1869–1897",
    title: "Village Charter & Greenwood County Formation",
    description:
      "Chartered as the Village of Ninety Six (Jan 28, 1869); becomes part of the newly formed Greenwood County in 1897.",
    category: "Town History",
  },
  {
    id: "tl-1905",
    year: "1905",
    title: "Incorporation as the Town of Ninety Six",
    description:
      "Officially incorporated as the Town of Ninety Six on May 27, 1905.",
    category: "Town History",
  },
  {
    id: "tl-early-mid-1900s",
    year: "Early–Mid 1900s",
    title: "Mill Village Era, Community Life & Education",
    description:
      "Textile industry shapes daily life through the Historic Ninety Six Mill Village, churches, baseball leagues, and the Southern Railway depot (built 1915). Segregated education served local Black students at the Ninety Six Colored School until 1956.",
    category: "Town History",
  },
  {
    id: "tl-2007-2012",
    year: "2007–2012",
    title: "Downtown Revitalization & Festival of Stars",
    description:
      "Revitalization effort with Clemson University restores the downtown streetscape and historic Ninety Six Depot, and launches the annual Festival of Stars (2008).",
    category: "Town History",
  },
  {
    id: "tl-sept-2024",
    year: "Sept 2024",
    title: "Hurricane Helene & Community Resilience",
    description:
      "Hurricane Helene damages over 350 homes and knocks out power and cell service across the area; residents and the National Guard rally together to clear roads and rebuild.",
    category: "Town History",
  },
  {
    id: "tl-family-placeholder",
    year: "Add Your Milestone",
    title: "Calhoun Family Roots & Dated Milestones",
    description:
      "Space reserved for dated Calhoun family history alongside Ninety Six's story—add ancestor birthdates, homeplaces, church histories, and family reunion milestones here.",
    category: "Family Milestone",
  },
];

export const LOCAL_LANDMARKS: LocalLandmark[] = [
  {
    id: "landmark-nhs",
    name: "Ninety Six National Historic Site",
    distance: "2 miles from town",
    description:
      "Walk the original 1781 earthen Star Fort, colonial village site, and scenic trails operated by the National Park Service—an unforgettable stop for family reunions.",
  },
  {
    id: "landmark-lake",
    name: "Lake Greenwood State Park",
    distance: "5 miles from town",
    description:
      "Wooded lakeside picnic shelters, fishing piers, and scenic shoreline views along 11,400-acre Lake Greenwood—ideal for summer cookouts and outdoor gatherings.",
  },
  {
    id: "landmark-festival",
    name: "Festival of Stars",
    distance: "Downtown Ninety Six",
    description:
      "Annual late-July / Independence Day celebration launched in 2008 featuring live music, local food vendors, crafts, and community fireworks.",
  },
  {
    id: "landmark-depot-trail",
    name: "Ninety Six Trail & 1915 Depot",
    distance: "Historic Main Street",
    description:
      "Stroll the 1.3-mile historic rail-trail and visit the restored 1915 Southern Railway Depot, listed on the National Register of Historic Places.",
  },
];

export const NOTABLE_PEOPLE: NotablePerson[] = [
  {
    id: "person-benjamin-mays",
    name: "Dr. Benjamin Mays",
    role: "Educator & Civil Rights Mentor",
    description:
      "Sixth president of Morehouse College and mentor to Dr. Martin Luther King Jr., born near Ninety Six.",
  },
  {
    id: "person-bill-voiselle",
    name: "Bill Voiselle",
    role: "Major League Baseball Pitcher",
    description:
      'MLB pitcher who famously wore jersey number "96" in honor of his hometown of Ninety Six.',
  },
  {
    id: "person-odean-pope",
    name: "Odean Pope",
    role: "Jazz Tenor Saxophonist",
    description:
      "Renowned jazz tenor saxophonist, composer, and longtime Max Roach Quartet member born in Ninety Six.",
  },
  {
    id: "person-vernon-burton",
    name: "Orville Vernon Burton",
    role: "Historian & Author",
    description:
      "Acclaimed Clemson University historian and scholar of the American South raised in Ninety Six.",
  },
];
