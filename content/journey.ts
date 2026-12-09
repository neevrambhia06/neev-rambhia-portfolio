import { experience, type Experience } from "@/content/experience";
import { profile, type Education } from "@/content/profile";

export type JourneyEntry = {
  title: string;
  organization: string;
  /** One or two lines. */
  summary: string;
  /** A short lowercase label: "internship", "hackathon". */
  tag?: string;
  /** Month or month range, "Sep 2022". Shown only when present. */
  dates?: string;
  /** Slug of a project with a case study, linked from the entry. */
  project?: string;
};

export type JourneyYear = {
  year: number;
  entries: JourneyEntry[];
};

const role = (organization: string): Experience => {
  const entry = experience.find((e) => e.organization === organization);
  if (!entry) throw new Error(`content/experience has no "${organization}"`);
  return entry;
};

const school = (pick: (e: Education) => boolean): Education => {
  const entry = profile.education.find(pick);
  if (!entry) throw new Error("content/profile is missing an education entry");
  return entry;
};

const voltpark = role("Voltpark");
const deloitte = role("Deloitte Australia (via Forage)");
const senkusha = role("Senkusha");
const diploma = school((e) => !e.current);
const degree = school((e) => !!e.current);
/** "Sep 2022 – Jun 2025" → ["Sep 2022", "Jun 2025"]. */
const [diplomaStart, diplomaEnd] = diploma.period.split(" – ");
if (!diplomaEnd)
  throw new Error(`Unexpected diploma period "${diploma.period}"`);
/**
 * The Buildathon result, from chapter 04's figures: "Top 10", tagged
 * "Buildathon 2026".
 */
const buildathon = profile.stats.find((s) => s.project === "codeatlas");
if (!buildathon?.tag)
  throw new Error("content/profile has no tagged CodeAtlas stat");

/**
 * Chapter 05, oldest first: one row per year. Facts come from
 * content/experience, profile.education and profile.stats; only the wording
 * of each step is written here. Dates missing a month are marked
 * TODO(dates).
 */
export const journey: JourneyYear[] = [
  {
    year: 2022,
    entries: [
      {
        title: `${diploma.degree} begins`,
        organization: diploma.institution,
        summary: `A three-year diploma, ${diploma.short.period}.`,
        tag: "education",
        dates: diplomaStart,
      },
    ],
  },
  {
    year: 2023,
    entries: [
      {
        title: deloitte.role,
        organization: deloitte.organization,
        summary: deloitte.summary,
        tag: "virtual internship",
        // TODO(dates): month range
      },
    ],
  },
  {
    year: 2024,
    entries: [
      {
        title: senkusha.role,
        organization: senkusha.organization,
        summary: senkusha.summary,
        tag: "internship",
        // TODO(dates): month range
      },
    ],
  },
  {
    year: 2025,
    entries: [
      {
        title: `${diploma.degree} complete`,
        organization: diploma.institution,
        summary: "Finished the diploma and moved on to a degree in AI and ML.",
        tag: "education",
        dates: diplomaEnd,
      },
      {
        title: `${degree.short.degree} begins`,
        organization: degree.institution,
        summary: `${degree.degree}, ${degree.affiliation}. ${degree.period}.`,
        tag: "education",
        // TODO(dates): start month
      },
    ],
  },
  {
    year: 2026,
    entries: [
      {
        title: voltpark.role,
        organization: voltpark.organization,
        summary: voltpark.summary,
        tag: "product",
        project: "voltpark",
        // Early 2026, so before the Buildathon. TODO(dates): month range
      },
      {
        title: `${buildathon.value} Finalist`,
        organization: buildathon.tag,
        summary:
          "Built CodeAtlas, an AI engine that maps an unfamiliar codebase, and finished in the top 10.",
        tag: "hackathon",
        project: "codeatlas",
        // TODO(dates): month
      },
    ],
  },
];
