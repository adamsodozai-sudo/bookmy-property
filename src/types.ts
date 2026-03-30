export type Screen = 
  | 'pricing' 
  | 'checkout' 
  | 'success' 
  | 'payment-failed'
  | 'category' 
  | 'create-property' 
  | 'create-hotel-room' 
  | 'create-asset' 
  | 'browse' 
  | 'dashboard' 
  | 'profile'
  | 'two-factor'
  | 'messages'
  | 'owner-profile'
  | 'verification'
  | 'contract'
  | 'disputes'
  | 'ai-assistant'
  | 'smart-lock'
  | 'create-guest-house';

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  participantName: string;
  participantImage: string;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
  messages: Message[];
}

export interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  isPopular?: boolean;
}

export interface Listing {
  id: string;
  title: string;
  price: string;
  location: string;
  category: 'property' | 'hotel-room' | 'asset' | 'guest-house';
  image: string;
  author: string;
  authorImage: string;
  verified: boolean;
  specs: {
    label: string;
    value: string;
  }[];
  createdAt: string;
  pricingRules?: PricingRules;
  propertyVerified?: boolean;
  verificationMethod?: 'document' | 'video-call';
  securityDeposit?: number;
  smartLock?: {
    provider: 'august' | 'yale' | 'schlage';
    deviceId: string;
    status: 'online' | 'offline';
  };
  amenities?: string[];
  rating?: number;
  reviewsCount?: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  image: string;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  isIdVerified: boolean;
  isSuperhost?: boolean;
  verificationStatus: 'unverified' | 'pending' | 'verified';
}

export interface RentalAgreement {
  id: string;
  listingId: string;
  renterId: string;
  ownerId: string;
  startDate: string;
  endDate: string;
  totalPrice: number;
  securityDeposit: number;
  terms: string;
  signedAt?: string;
  signature?: string;
  depositStatus: 'held' | 'released' | 'claimed' | 'disputed';
  accessCode?: string;
  accessCodeExpiresAt?: string;
}

export interface Dispute {
  id: string;
  agreementId: string;
  claimantId: string;
  defendantId: string;
  amount: number;
  reason: string;
  evidence: string[];
  status: 'pending' | 'resolved' | 'rejected';
  createdAt: string;
}

export interface PricingRules {
  basePrice: number;
  minPrice: number;
  maxPrice: number;
  seasonality: {
    peakMonths: number[]; // 0-11
    offPeakMonths: number[];
    peakMultiplier: number;
    offPeakMultiplier: number;
  };
  weekendMultiplier: number;
  occupancyAdjustment: {
    daysEmptyThreshold: number;
    discountMultiplier: number;
  };
  events: {
    date: string; // yyyy-MM-dd
    multiplier: number;
    name: string;
  }[];
}
