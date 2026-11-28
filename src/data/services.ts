/**
 * Service pages at /services/<slug>.
 * `draft: true` keeps a page hidden from search and out of the sitemap.
 * Flip to false once the copy is approved.
 */

export type Service = {
  slug: string;
  draft: boolean;
  navLabel: string;
  heroImage: "home" | "about" | "appliances" | "process" | "contact";
  title: string;
  description: string;
  eyebrow: string;
  headline: string;
  lead: string;
  spaces: string[];
  supply: { title: string; body: string }[];
  considerations: { title: string; body: string }[];
  brands: string[];
};

export const services: Service[] = [
  {
    slug: "breakroom-appliances",
    draft: true,
    navLabel: "Corporate & breakroom",
    heroImage: "home",
    title: "Breakroom Appliance Installation in Austin, TX | Urban Reach®",
    description:
      "Breakroom appliance supply and installation for corporate offices in Austin. Refrigeration, dishwashers, microwaves, and coffee equipment, delivered on your schedule.",
    eyebrow: "Corporate & breakroom",
    headline: "Breakroom appliance installation for corporate projects in Austin",
    lead: "Breakrooms, pantries, and amenity floors for office buildouts and tenant improvements. We price the schedule, source it through our manufacturer partners, and install it when the space is ready.",
    spaces: [
      "Breakrooms and pantries",
      "Amenity and hospitality floors",
      "Executive kitchens and boardroom pantries",
      "Wellness and mothers' rooms",
      "Coffee bars and micro-markets",
    ],
    supply: [
      { title: "Refrigeration", body: "Full-size, under-counter, and beverage refrigeration sized to the opening and the finish level of the space." },
      { title: "Dishwashers", body: "Residential-style and commercial under-counter dishwashers matched to the utility rough-ins." },
      { title: "Coffee and beverage", body: "Brewers, hot water dispensers, and beverage coolers for pantries and coffee bars." },
      { title: "Microwaves and cooking", body: "Built-in and countertop microwaves, cooktops, and wall ovens where the program calls for them." },
    ],
    considerations: [
      { title: "Finish level", body: "Panel-ready and stainless options so appliances match the millwork and the rest of the space." },
      { title: "Multi-floor sequencing", body: "Delivery staged floor by floor to follow turnover, so equipment is not stored on site for weeks." },
      { title: "One point of contact", body: "The person who prices the package is the person who coordinates the install." },
    ],
    brands: ["Samsung", "Summit", "GE Appliances", "Fisher & Paykel", "BUNN"],
  },
  {
    slug: "cafe-foodservice",
    draft: true,
    navLabel: "Café & foodservice",
    heroImage: "appliances",
    title: "Café & Foodservice Appliance Supplier in Austin, TX | Urban Reach®",
    description:
      "Commercial dishwashing, refrigeration, and beverage equipment for cafés, corporate dining, and foodservice spaces in Austin, supplied and installed by Urban Reach®.",
    eyebrow: "Café & foodservice",
    headline: "Café and foodservice equipment, sourced and installed",
    lead: "Corporate cafés, grab-and-go markets, and foodservice areas inside commercial buildings. We work from the equipment schedule and coordinate delivery and installation with the rest of the build.",
    spaces: [
      "Corporate cafés and dining areas",
      "Grab-and-go and micro-market areas",
      "Coffee shops inside office and mixed-use buildings",
      "Catering and warming kitchens",
    ],
    supply: [
      { title: "Commercial dishwashing", body: "Under-counter, door-type, and high-temperature dishwashing equipment." },
      { title: "Refrigeration", body: "Reach-in, under-counter, and merchandising refrigeration." },
      { title: "Beverage equipment", body: "Commercial coffee and tea brewers, hot water, and beverage coolers." },
      { title: "Made-to-spec items", body: "If the schedule calls for equipment outside our partner lines, we source it." },
    ],
    considerations: [
      { title: "Utility coordination", body: "Electrical, water, and drain requirements checked against the plan sheets before anything is ordered." },
      { title: "Lead times", body: "Commercial equipment often takes longer than residential-style units, so we flag long-lead items early." },
      { title: "Startup", body: "Equipment is set, connected where in scope, and checked before turnover." },
    ],
    brands: ["Champion", "BUNN", "Summit"],
  },
  {
    slug: "data-center-fab-support",
    draft: true,
    navLabel: "Data center & fab support",
    heroImage: "process",
    title: "Appliances for Data Centers & Fabs in Central Texas | Urban Reach®",
    description:
      "Breakroom and support-space appliances for data centers and semiconductor fab projects in Central Texas, delivered around site access rules and tight schedules.",
    eyebrow: "Data center & fab support",
    headline: "Support-space appliances for data center and fab projects",
    lead: "Large mission-critical sites still need breakrooms, locker rooms, and support kitchens. We supply and install the appliance packages for those spaces and work within the site's access and delivery rules.",
    spaces: [
      "Staff breakrooms and cafeterias",
      "Support and admin buildings",
      "Control rooms and operations centers",
      "Contractor and trailer compounds",
    ],
    supply: [
      { title: "Refrigeration", body: "Full-size and under-counter refrigeration for breakrooms and support spaces." },
      { title: "Dishwashers", body: "Residential-style and commercial units for staff kitchens." },
      { title: "Coffee and beverage", body: "Brewers and beverage equipment for high-headcount sites." },
      { title: "Microwaves and cooking", body: "Countertop and built-in units sized to shift-change demand." },
    ],
    considerations: [
      { title: "Site access", body: "Badging, escort, and delivery-window requirements planned before the truck arrives." },
      { title: "Volume", body: "Large unit counts across several buildings, tracked so each space gets the right equipment." },
      { title: "Schedule", body: "Delivery sequenced to the general contractor's turnover plan, building by building." },
    ],
    brands: ["Samsung", "Summit", "GE Appliances", "BUNN"],
  },
  {
    slug: "healthcare-education",
    draft: true,
    navLabel: "Healthcare & education",
    heroImage: "about",
    title: "Healthcare & Education Appliance Supplier in Austin | Urban Reach®",
    description:
      "Appliances for clinics, hospitals, schools, and campuses in Central Texas: staff lounges, nourishment rooms, teaching kitchens, and ADA-compliant models where specified.",
    eyebrow: "Healthcare & education",
    headline: "Appliances for healthcare and education projects",
    lead: "Clinics, medical office buildings, schools, and campus projects have their own requirements. We source to the specification, including ADA-compliant models where they are called for, and install on the project schedule.",
    spaces: [
      "Staff lounges and nourishment rooms",
      "Nurse stations and medication areas",
      "Faculty lounges and teaching kitchens",
      "Residence halls and student housing",
    ],
    supply: [
      { title: "Refrigeration", body: "Under-counter, full-size, and ADA-compliant refrigeration from our partner lines." },
      { title: "Dishwashers", body: "Residential-style and commercial dishwashers for lounges and teaching kitchens." },
      { title: "Cooking appliances", body: "Ranges, cooktops, and microwaves for teaching kitchens and residence halls." },
      { title: "Specialty equipment", body: "Specified units outside our partner lines, sourced to the schedule." },
    ],
    considerations: [
      { title: "Specification compliance", body: "Each unit checked against the spec section, including accessibility requirements." },
      { title: "Occupied buildings", body: "Delivery and installation planned around building hours when work happens in occupied spaces." },
      { title: "Academic calendars", body: "Schedules worked back from move-in dates and semester starts." },
    ],
    brands: ["Summit", "GE Appliances", "Samsung", "Fisher & Paykel"],
  },
];
