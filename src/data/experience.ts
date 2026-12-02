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
  // Official UVM program: B.S. in Public Communication, a major in the Department of Community
  // Development & Applied Economics (CDAE), College of Agriculture & Life Sciences
  // (catalogue.uvm.edu). Transfer into Public Communication is complete. The specific
  // concentration within the major is not published because it is not independently verified.
  degree: "B.S. in Public Communication",
  program: "Public Communication",
  college: "College of Agriculture & Life Sciences",
  department: "Community Development & Applied Economics (CDAE)",
  date: "Expected May 2028",
  start: "Since August 2023",
  location: "Burlington, Vermont",
  /** Transfer from Business Administration/Marketing to Public Communication is complete. */
  prior: "Previously studied Business Administration & Marketing",
};

/** South Burlington High School. Graduation and honors personally confirmed (December 2026). */
export const highSchool = {
  school: "South Burlington High School",
  location: "South Burlington, Vermont",
  date: "June 2023",
  honors: ["Graduated magna cum laude", "Seal of Biliteracy in Spanish"],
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
    date: "August 2023–May 2024",
    details: [
      "Led in-person outreach for the Candygrams campaign, helping generate approximately 100 student sign-ups in one hour.",
      "Supported Redstock, a campus event with more than 500 attendees, assisting with planning, music, entertainment, food, activities, and promotion.",
      "Designed the Hall Council logo in Canva and created promotional posters, social media graphics, and other communications materials.",
    ],
  },
  {
    group: "Leadership",
    organization: "Accounting Club · University of Vermont",
    role: "Co-Head of Marketing",
    date: "September 2025–April 2026",
    details: [
      "Designed the organization's logo and created promotional posters and communications materials.",
      "Assisted with Instagram content and supported student recruitment and sign-ups; attended meetings and helped with organizational activities.",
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
