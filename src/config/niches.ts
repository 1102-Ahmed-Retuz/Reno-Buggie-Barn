export type Niche = 'plumbing' | 'hvac' | 'electrician' | 'auto-repair' | 'contractor' | 'generic';

export type EmergencyBanner = false | 'topbar' | 'topbar+hero';
export type ProcessSteps = false | 'optional' | true;
export type Financing = false | 'optional' | true;
export type GalleryType =
  | 'before-after'
  | 'install-brands'
  | 'job-photos'
  | 'shop-photos'
  | 'portfolio-by-type'
  | 'generic';

export interface SectionFlags {
  emergency247: EmergencyBanner;
  bookingWidget: boolean;
  processSteps: ProcessSteps;
  maintenancePlans: boolean;
  seasonalSpecials: boolean;
  coupons: boolean;
  brandLogos: false | string;
  financing: Financing;
  resCommSplit: boolean;
  galleryType: GalleryType;
  serviceAreaMap: boolean;
  trustBadges: string;
}

export const niches: Record<Niche, SectionFlags> = {
  plumbing: {
    emergency247: 'topbar+hero',
    bookingWidget: false,
    processSteps: 'optional',
    maintenancePlans: false,
    seasonalSpecials: false,
    coupons: false,
    brandLogos: false,
    financing: 'optional',
    resCommSplit: false,
    galleryType: 'before-after',
    serviceAreaMap: true,
    trustBadges: 'licensed-insured',
  },
  hvac: {
    emergency247: 'topbar+hero',
    bookingWidget: false,
    processSteps: 'optional',
    maintenancePlans: true,
    seasonalSpecials: true,
    coupons: false,
    brandLogos: 'trane-carrier',
    financing: true,
    resCommSplit: false,
    galleryType: 'install-brands',
    serviceAreaMap: true,
    trustBadges: 'licensed-insured',
  },
  electrician: {
    emergency247: 'topbar',
    bookingWidget: false,
    processSteps: 'optional',
    maintenancePlans: false,
    seasonalSpecials: false,
    coupons: false,
    brandLogos: false,
    financing: 'optional',
    resCommSplit: true,
    galleryType: 'job-photos',
    serviceAreaMap: true,
    trustBadges: 'licensed-bonded-insured',
  },
  'auto-repair': {
    emergency247: false,
    bookingWidget: true,
    processSteps: 'optional',
    maintenancePlans: false,
    seasonalSpecials: false,
    coupons: true,
    brandLogos: 'makes-serviced',
    financing: 'optional',
    resCommSplit: false,
    galleryType: 'shop-photos',
    serviceAreaMap: false,
    trustBadges: 'makes-serviced',
  },
  contractor: {
    emergency247: false,
    bookingWidget: false,
    processSteps: true,
    maintenancePlans: false,
    seasonalSpecials: false,
    coupons: false,
    brandLogos: false,
    financing: true,
    resCommSplit: false,
    galleryType: 'portfolio-by-type',
    serviceAreaMap: true,
    trustBadges: 'licensed-bonded-insured',
  },
  generic: {
    emergency247: false,
    bookingWidget: false,
    processSteps: false,
    maintenancePlans: false,
    seasonalSpecials: false,
    coupons: false,
    brandLogos: false,
    financing: false,
    resCommSplit: false,
    galleryType: 'generic',
    serviceAreaMap: true,
    trustBadges: 'licensed',
  },
};

export function resolveSectionFlags(niche: Niche, overrides?: Partial<SectionFlags>): SectionFlags {
  return { ...niches[niche], ...(overrides ?? {}) };
}
