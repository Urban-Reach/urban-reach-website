/**
 * City pages at /service-area/<slug>.
 *
 * Google treats near-identical city pages as spam ("doorway pages"), so each
 * city should only be published once it has something specific to it: a real
 * project there (add a case study with a matching `city`), or local detail the
 * team can stand behind. Until then `draft: true` keeps it out of search.
 */

export type City = {
  slug: string;
  name: string;
  county: string;
  draft: boolean;
  intro: string;
  context: string;
  nearby: string[];
};

export const cities: City[] = [
  {
    slug: "austin",
    name: "Austin",
    county: "Travis County",
    draft: true,
    intro:
      "Urban Reach® is based in Austin. Most of our work is here: office buildouts downtown and in the Domain, tenant improvements, multifamily projects, and commercial interiors across the city.",
    context:
      "Austin projects tend to move fast, with compressed tenant improvement schedules and tight downtown delivery access. We plan deliveries around loading dock windows and building rules so equipment arrives when the space is ready.",
    nearby: ["Round Rock", "Pflugerville", "Cedar Park", "San Marcos"],
  },
  {
    slug: "round-rock",
    name: "Round Rock",
    county: "Williamson County",
    draft: true,
    intro:
      "We supply and install commercial appliance packages for general contractors building in Round Rock, from corporate campuses to multifamily and medical office projects.",
    context:
      "Round Rock sits in the middle of the Williamson County growth corridor. We serve it from Austin, so a site visit or delivery here is a short drive, not a special trip.",
    nearby: ["Austin", "Georgetown", "Hutto", "Pflugerville"],
  },
  {
    slug: "hutto",
    name: "Hutto",
    county: "Williamson County",
    draft: true,
    intro:
      "Hutto is one of the fastest-growing cities in the region. We supply appliance packages for the commercial, industrial, and multifamily projects going up along the US-79 corridor.",
    context:
      "New construction in Hutto often runs on large-site schedules with several buildings turning over in sequence. We stage deliveries to match that sequence.",
    nearby: ["Round Rock", "Taylor", "Georgetown", "Pflugerville"],
  },
  {
    slug: "taylor",
    name: "Taylor",
    county: "Williamson County",
    draft: true,
    intro:
      "Taylor's industrial growth has brought large commercial and support-building projects to eastern Williamson County. We supply breakroom and support-space appliances for general contractors working there.",
    context:
      "Large industrial sites come with access rules: badging, escorts, and fixed delivery windows. We plan around them before the first truck is scheduled.",
    nearby: ["Hutto", "Round Rock", "Georgetown"],
  },
  {
    slug: "georgetown",
    name: "Georgetown",
    county: "Williamson County",
    draft: true,
    intro:
      "We supply and install commercial appliances for office, healthcare, education, and multifamily projects in Georgetown, the Williamson County seat.",
    context:
      "Georgetown projects range from renovations in and around the historic downtown to new construction on the city's edges. We work from the equipment schedule either way.",
    nearby: ["Round Rock", "Hutto", "Taylor", "Austin"],
  },
  {
    slug: "san-marcos",
    name: "San Marcos",
    county: "Hays County",
    draft: true,
    intro:
      "We supply commercial appliance packages for projects in San Marcos, including student housing, multifamily, healthcare, and commercial interiors along the I-35 corridor.",
    context:
      "Student housing and campus-adjacent projects run on fixed move-in dates. We work back from those dates so every unit is set before residents arrive.",
    nearby: ["Austin", "Manchaca", "Bee Cave"],
  },
];
