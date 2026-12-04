import { ImageSourcePropType } from 'react-native';

export type PropertyStatus =
  | 'Secured • Unoccupied'
  | 'Guest Arrival Prep'
  | 'Owner Occupied'
  | 'Inspection Scheduled';

export type TradeCategory =
  | 'Plumbing'
  | 'HVAC'
  | 'Electrical'
  | 'Roofing'
  | 'Cleaning'
  | 'Landscaping'
  | 'General';

export type RequestStatus =
  | 'Submitted'
  | 'Awaiting Approval'
  | 'Scheduled'
  | 'In Progress'
  | 'Completed';

export type UrgencyLevel = 'Routine' | 'Priority' | 'Urgent';

export type ManagerAccessLevel =
  | 'View & Coordinate'
  | 'Minor Repairs Only'
  | 'Full Emergency Access';

export interface Property {
  id: string;
  name: string;
  nickname: string;
  address: string;
  cityState: string;
  propertyType: string;
  status: PropertyStatus;
  image: ImageSourcePropType;
  sqFt: number;
  bedrooms: number;
  bathrooms: number;
  yearBuilt: number;
  temperatureF: number;
  humidityPct: number;
  alarmArmed: boolean;
  waterShutoffActive: boolean;
  managerName: string;
  managerRole: string;
  managerPhone: string;
  nextVisit: {
    date: string;
    window: string;
    visitor: string;
    purpose: string;
  };
  latestInspectionId: string;
}

export interface InspectionObservation {
  id: string;
  system: string;
  finding: string;
  condition: 'Optimal' | 'Monitor' | 'Action Needed';
}

export interface HealthReport {
  id: string;
  propertyId: string;
  title: string;
  date: string;
  inspector: string;
  overallScore: number;
  summary: string;
  photos: ImageSourcePropType[];
  observations: InspectionObservation[];
}

export interface SeasonalReadinessItem {
  id: string;
  propertyId: string;
  season: string;
  label: string;
  completed: boolean;
  dueDate: string;
}

export interface MaintenanceRequest {
  id: string;
  propertyId: string;
  title: string;
  description: string;
  category: TradeCategory;
  urgency: UrgencyLevel;
  status: RequestStatus;
  createdAt: string;
  scheduledDate?: string;
  preferredProId?: string;
  assignedContractorName?: string;
  estimatedCost?: number;
  requiresOwnerApproval: boolean;
  photos: (ImageSourcePropType | { uri: string })[];
  timeline: {
    label: string;
    date: string;
    completed: boolean;
  }[];
}

export interface Contractor {
  id: string;
  name: string;
  company: string;
  category: TradeCategory;
  phone: string;
  email: string;
  city: string;
  rating: number;
  reviewCount: number;
  hourlyRate: string;
  responseTime: string;
  licensedInsured: boolean;
  isTrusted: boolean;
  isPrimary?: boolean;
  notes?: string;
}

export interface PermissionSettings {
  managerName: string;
  managerEmail: string;
  accessLevel: ManagerAccessLevel;
  approvalLimitUsd: number;
  requireTrustedProsOnly: boolean;
  allowSmartLockAccess: boolean;
  allowCameraAccess: boolean;
  notifyInspectionReports: boolean;
  notifyApprovalRequests: boolean;
  notifyUrgentAlerts: boolean;
  notifyVisitReminders: boolean;
  notifyWeeklyDigest: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  primaryCity: string;
  membershipTier: 'Signature Estate' | 'Concierge Plus';
  biometricLockEnabled: boolean;
  twoFactorEnabled: boolean;
}
