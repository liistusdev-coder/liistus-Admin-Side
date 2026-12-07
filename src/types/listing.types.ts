export type BackendListingStatus =
  | 'DRAFT'
  | 'PENDING_REVIEW'
  | 'ACTIVE'
  | 'RENTED'
  | 'ARCHIVED';

export type AdminUser = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'ADMIN' | 'AGENT' | 'LANDLORD' | 'USER';
};

export type PersonSummary = {
  id: string;
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string | null;
};

export type ListingImage = {
  id: string;
  url: string;
  position: number;
  isThumbnail: boolean;
};

export type Listing = {
  id: string;
  title: string;
  description: string | null;
  landlordId: string;
  landlord?: PersonSummary;

  unitType: 'ENTIRE' | 'SHARED';
  furnishingStatus: string | null;
  bedrooms: number;
  bathrooms: number;

  address: string | null;
  state: string | null;
  locality: string | null;
  area: string | null;
  landmark: string | null;

  genderPreference: string | null;
  agePreference: string[];
  maritalPreference: string[];
  employmentPreference: string[];
  otherRules: string[];
  customRules: string[];

  electricityHours: string | null;
  waterAvailable: boolean;
  waterSources: string[];
  security: boolean;
  pop: boolean;
  customFeatures: string[];

  paymentPeriods: string[];
  rentStartDays: number | null;
  availableFrom: string | null;
  viewingDays: string[];

  monthlyRent: number;
  monthlyService: number;
  biannualRent: number;
  biannualService: number;
  yearlyRent: number;
  yearlyService: number;
  monthlyDeposit: number;
  biannualDeposit: number;
  yearlyDeposit: number;
  legalFee: number;
  agencyFee: number;

  thumbnailUrl: string | null;
  images: ListingImage[];

  status: BackendListingStatus;
  reviewedAt: string | null;
  reviewNote: string | null;
  reviewedBy?: PersonSummary | null;
  createdAt: string;
  updatedAt: string;
};

export type ListingsResponse = {
  items: Listing[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
  statusCounts: Record<BackendListingStatus, number>;
};
