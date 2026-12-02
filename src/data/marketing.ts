/**
 * Marketing, communications, and audience-engagement facts for the portfolio.
 *
 * Figures are self-reported by Ivan and reported as of the date below. Rounded values are
 * for prominent display; exact values are kept for supporting text. Nothing here implies a
 * live or automatically updated feed, a commercial campaign, paid media, or influencer work.
 */

export const reportedDate = "December 1, 2026";

/** Short-form video and social audience, self-reported. Account handles are intentionally not published. */
export const digitalMedia = {
  tiktok: {
    likesExact: 688701,
    likesRounded: "688.7K",
    followersExact: 3364,
    followersRounded: "3.3K",
    topVideoViewsRounded: "1.2M",
    topVideoViewsExact: "~1.2 million",
    topVideoLikesExact: 153000,
    topVideoLikesRounded: "153K",
    /** 153,000 ÷ ~1,200,000 ≈ 13%. A likes-to-views ratio on one video, not an overall engagement rate. */
    topVideoLikesToViews: "≈13%",
    startedYear: 2021,
    activeWindow: "about one month of active posting",
    category: "comedy and relatable short-form video",
  },
  instagram: {
    followersExact: 1033,
    followersRounded: "1K+",
    topPostLikes: "≈500",
    startedYear: 2017,
    use: "primarily personal, organic growth",
  },
} as const;

/** Campus marketing campaigns with Redstone Hall Council (confirmed in the December 2026 brief). */
export const campusCampaigns = {
  candygrams: {
    signups: "≈100",
    window: "a single hour of tabling",
    /** 3600 s ÷ 100 ≈ 36 s. A derived average, not a measured per-person rate. */
    derivedPace: "about one sign-up every 36 seconds",
    place: "outside a campus dining hall",
  },
  redstock: {
    attendance: "500+",
    note: "overall event attendance, not individually recruited",
  },
} as const;

/**
 * Selected metrics for restrained, contextual display. Each carries its own context line and
 * must not be shown as a number without it.
 */
export const marketingMetrics = [
  {
    value: "≈100",
    unit: "sign-ups in one hour",
    context: "Candygrams tabling with Redstone Hall Council",
    source: "/marketing/redstone-hall-council",
  },
  {
    value: "500+",
    unit: "Redstock attendees",
    context: "Campus event I helped plan and promote",
    source: "/marketing/redstone-hall-council",
  },
  {
    value: "688.7K",
    unit: "cumulative TikTok likes",
    context: `Self-produced short-form video · reported ${reportedDate}`,
    source: "/marketing/digital-media",
  },
  {
    value: "1.2M",
    unit: "views on one video",
    context: `≈153K likes on that video · reported ${reportedDate}`,
    source: "/marketing/digital-media",
  },
  {
    value: "1K+",
    unit: "Instagram followers",
    context: `Organic growth, primarily personal · reported ${reportedDate}`,
    source: "/marketing/digital-media",
  },
] as const;

export interface MarketingProject {
  slug: string;
  href: string;
  title: string;
  kicker: string;
  blurb: string;
  metrics: { value: string; label: string }[];
  /** Which of the three marketing strengths this belongs to. */
  strength: "audience" | "campus" | "branding";
  accentVar?: string;
}

export const marketingProjects: MarketingProject[] = [
  {
    slug: "redstone-hall-council",
    href: "/marketing/redstone-hall-council",
    title: "Redstone Hall Council",
    kicker: "Campus marketing · Co-Head of Marketing",
    blurb:
      "Student leadership, event promotion, and in-person outreach — from a Candygrams table that moved fast to Redstock, an event of 500+.",
    metrics: [
      { value: "≈100", label: "sign-ups in one hour" },
      { value: "500+", label: "Redstock attendees" },
    ],
    strength: "campus",
  },
  {
    slug: "digital-media",
    href: "/marketing/digital-media",
    title: "Digital media & content creation",
    kicker: "Audience engagement · Short-form video",
    blurb:
      "Self-produced comedy video that found a real audience, plus a feel for hooks, pacing, and what keeps people watching.",
    metrics: [
      { value: "688.7K", label: "cumulative TikTok likes" },
      { value: "1.2M", label: "views on one video" },
    ],
    strength: "audience",
  },
  {
    slug: "accounting-club",
    href: "/marketing/accounting-club",
    title: "Accounting Club",
    kicker: "Branding & communications · Co-Head of Marketing",
    blurb:
      "Brand identity and promotional materials for a small student organization: a club logo, posters, and social support.",
    metrics: [{ value: "Logo", label: "+ communications design" }],
    strength: "branding",
  },
  {
    slug: "uvm-laundrylink",
    href: "/work/uvm-laundrylink",
    title: "UVM LaundryLink",
    kicker: "Product branding & student communication",
    blurb:
      "Branding, student-focused messaging, and a promotional flyer for an independent campus utility that covers 44 laundry rooms.",
    metrics: [{ value: "44", label: "laundry rooms covered" }],
    strength: "branding",
  },
  {
    slug: "tideframe-brand",
    href: "/work/tideframe-brand",
    title: "Tideframe Labs brand",
    kicker: "Brand identity & entrepreneurship",
    blurb:
      "The studio brand I built around four products: a mark, an app-icon family, and a color and type system that ties them together.",
    metrics: [{ value: "4", label: "product identities" }],
    strength: "branding",
  },
];
