/**
 * Lead times, licensing & insurance, and warranty & punch policy for /process.
 * `null` means "not confirmed yet": the page shows it as TBD while it is a draft.
 */

export type LeadTime = { category: string; typical: string | null; note?: string };

export const leadTimes: LeadTime[] = [
  { category: "In-stock residential-style appliances", typical: null },
  { category: "Commercial refrigeration", typical: null },
  { category: "Commercial dishwashing", typical: null },
  { category: "Beverage equipment", typical: null },
  { category: "Special-order and made-to-spec units", typical: null },
];

export const licensing: {
  businessLicenses: string | null;
  generalLiability: string | null;
  workersComp: string | null;
  additionalInsured: string | null;
  coiTurnaround: string | null;
} = {
  businessLicenses: null,
  generalLiability: null,
  workersComp: null,
  additionalInsured: null,
  coiTurnaround: null,
};

export const warranty: {
  manufacturer: string | null;
  installationWorkmanship: string | null;
  punchResponse: string | null;
  warrantyClaims: string | null;
} = {
  manufacturer: null,
  installationWorkmanship: null,
  punchResponse: null,
  warrantyClaims: null,
};
