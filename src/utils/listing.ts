import type { BackendListingStatus, Listing } from '../types';

/** Status names used by the admin UI. */
export type ListingStatus = 'pending' | 'approved' | 'rented' | 'suspended' | 'draft';

export const toUiStatus = (status: BackendListingStatus): ListingStatus => {
  switch (status) {
    case 'PENDING_REVIEW':
      return 'pending';
    case 'ACTIVE':
      return 'approved';
    case 'RENTED':
      return 'rented';
    case 'ARCHIVED':
      return 'suspended';
    default:
      return 'draft';
  }
};

export const toBackendStatus: Record<Exclude<ListingStatus, 'draft'>, BackendListingStatus> = {
  pending: 'PENDING_REVIEW',
  approved: 'ACTIVE',
  rented: 'RENTED',
  suspended: 'ARCHIVED',
};

export const formatNaira = (value: number) => `₦${Number(value || 0).toLocaleString('en-NG')}`;

export const fullName = (p?: { firstName: string; lastName: string } | null) =>
  p ? `${p.firstName} ${p.lastName}`.trim() : '--';

export const formatDate = (iso?: string | null) =>
  iso
    ? new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })
    : '--';

export const formatTime = (iso?: string | null) =>
  iso
    ? new Date(iso).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: true }).replace(' ', '')
    : '';

export const unitTypeLabel = (unitType: Listing['unitType']) =>
  unitType === 'SHARED' ? 'Shared Unit' : 'Entire Unit';

export const listingLocation = (l: Listing) =>
  [l.area, l.locality, l.state].filter(Boolean).join(', ') || l.address || '--';

export const fullAddress = (l: Listing) =>
  [l.address, l.area, l.locality, l.state].filter(Boolean).join(', ') || '--';

export const PAYMENT_PERIODS = [
  { label: 'Annually', rent: 'yearlyRent', service: 'yearlyService', deposit: 'yearlyDeposit', cycle: 'Per annum' },
  { label: 'Bi-annually', rent: 'biannualRent', service: 'biannualService', deposit: 'biannualDeposit', cycle: 'Bi-annually' },
  { label: 'Monthly', rent: 'monthlyRent', service: 'monthlyService', deposit: 'monthlyDeposit', cycle: 'Per month' },
] as const;

export type PaymentPeriod = (typeof PAYMENT_PERIODS)[number];

/** Periods the landlord actually priced, in display order. */
export const pricedPeriods = (l: Listing) => PAYMENT_PERIODS.filter((p) => l[p.rent] > 0);

/** Headline price for cards: the first priced period. */
export const headlinePrice = (l: Listing) => {
  const period = pricedPeriods(l)[0];
  return period
    ? { price: formatNaira(l[period.rent]), cycle: period.cycle }
    : { price: formatNaira(0), cycle: 'Per annum' };
};

export const listingThumbnail = (l: Listing) =>
  l.thumbnailUrl ?? l.images.find((i) => i.isThumbnail)?.url ?? l.images[0]?.url ?? null;
