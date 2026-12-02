/**
 * Résumé facts for Ivan Minier.
 *
 * Reviewed against the supplied résumé document (Google Doc "Ivan Minier - Resume",
 * last edited 2026-10-27) and the December 2026 brief. Where the brief newly confirms
 * a fact that conflicts with the older résumé, the brief wins and the conflict is noted.
 *
 * Deliberately NOT published here: home address, personal phone number, and the Dscout
 * earnings figure — all private. Degree wording follows the official UVM degree
 * (B.S. in Community Development & Applied Economics, concentration in Public Communication).
 */
export const education = {
  school: "University of Vermont",
  degree: "B.S. in Community Development & Applied Economics",
  program: "Public Communication",
  concentration: "Concentration in Public Communication",
  college: "College of Agriculture & Life Sciences",
  department: "Community Development & Applied Economics (CDAE)",
  date: "Expected May 2028",
  start: "Since August 2023",
  location: "Burlington, Vermont",
  /** Transfer from Business Administration/Marketing to Public Communication is complete. */
  prior: "Previously studied Business Administration & Marketing",
};

/**
 * South Burlington High School. Honors are confirmed in the December 2026 brief.
 * Graduation year is inferred from the confirmed August 2023 start at UVM and should be
 * confirmed against a transcript; the languages tied to the Seal of Biliteracy are not
 * documented and are therefore not named.
 */
export const highSchool = {
  school: "South Burlington High School",
  location: "South Burlington, Vermont",
  date: "2023",
  honors: ["Graduated magna cum laude", "Earned the Seal of Biliteracy (senior year)"],
};

export const experience = [
  {
    group: "Employment",
    organization: "University of Vermont · University Events Services",
    role: "Summer Conference Assistant",
    date: "May–August 2025",
    details: [
      "Served as a concierge-style first point of contact for 1,000+ summer conference guests, interns, and participants across dozens of conference groups.",
      "Supported large programs of several hundred guests, including groups tied to the summer jazz festival, resolving guest issues and coordinating day-to-day logistics.",
      "Managed residence-hall check-in, check-out, and room assignments; coordinated with Housing, Dining, and Event Services; assisted with printing and operational materials and inspected rooms for guest readiness.",
      "Held a live-in residential summer position in a fast-paced campus environment.",
    ],
  },
  {
    group: "Employment",
    organization: "Wake Robin Retirement Community",
    role: "Dining Server",
    date: "August 2021–December 2022",
    details: [
      "Supported dining service and events in Shelburne, Vermont.",
      "Worked with colleagues to provide attentive, respectful service to residents.",
    ],
  },
  {
    group: "Leadership",
    organization: "Redstone Hall Council · University of Vermont",
    role: "Co-Head of Marketing",
    // Start confirmed in the December 2026 brief (August 2023). The May 2024 end is from the
    // October 2026 résumé record; the brief lists the end date as not yet confirmed.
    date: "August 2023–May 2024",
    details: [
      "Led high-energy, in-person outreach for the Candygrams campaign, helping generate roughly 100 student sign-ups in a single hour of tabling outside a campus dining hall.",
      "Supported planning, promotion, entertainment coordination, and activities for Redstock, a campus event attended by more than 500 people.",
      "Designed the Hall Council logo, posters, promotional graphics, and social media content in Canva.",
    ],
  },
  {
    group: "Leadership",
    organization: "Accounting Club · University of Vermont",
    role: "Co-Head of Marketing",
    // Date range intentionally omitted: the October 2026 résumé lists "September 2025–Present",
    // which the December 2026 brief says is incorrect, and the brief's own recollection
    // (≈September to ≈April 2025) is internally inconsistent. Published as a past role without
    // a range until a record resolves it. See the unresolved-items report.
    date: "Former role",
    details: [
      "Designed the club logo and communications posters, assisted with Instagram, and supported student sign-ups.",
      "Attended meetings and helped with a small number of events as part of a modest leadership commitment.",
    ],
  },
  {
    group: "Additional experience",
    organization: "Prof. Katya Scollins · University of Vermont",
    role: "Class website assistance",
    date: "May 2023",
    details: [
      "Designed and organized a class webpage: structured content, managed permissions, and handled attachments.",
    ],
  },
  {
    group: "Additional experience",
    organization: "Dscout",
    role: "Consumer research participant",
    date: "January 2025–Present",
    details: [
      "Completed 50+ consumer research studies on retail, technology, and lifestyle topics; provided structured feedback on marketing campaigns and product design.",
    ],
  },
  {
    group: "Additional experience",
    organization: "Private households · South Burlington",
    role: "Childcare and pet care",
    date: "September 2017–September 2022",
    details: ["Provided childcare, pet care, and household support."],
  },
];

export const capabilities = [
  {
    title: "Marketing & communication",
    text: "Content and social-media marketing, branding, campaign planning, student outreach, and public speaking.",
  },
  {
    title: "Creative & media production",
    text: "Photography, short-form video production and editing, promotional design, and visual storytelling.",
  },
  {
    title: "Design & creative tools",
    text: "Canva, CapCut, iMovie, Final Cut Pro, Logic Pro, Blender; Adobe Photoshop and Illustrator (basic).",
  },
  {
    title: "Productivity & operations",
    text: "Microsoft Office, Google Workspace, PeopleSoft; event operations, guest services, and collaborative planning.",
  },
  {
    title: "Digital products & technology",
    text: "Product definition, interface design, information architecture, Xcode, AI-assisted development, testing, and iteration. I direct and review the work; I do not claim conventional hand-coded software engineering.",
  },
  {
    title: "Housing & development studies",
    text: "Independent housing feasibility research, directing AI-assisted schematic floor plans and test fits, and reading conceptual development models (Excel); self-directed, not professional practice.",
  },
];
