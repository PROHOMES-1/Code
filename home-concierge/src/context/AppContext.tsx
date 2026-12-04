import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_CONTRACTORS,
  INITIAL_HEALTH_REPORTS,
  INITIAL_PERMISSIONS,
  INITIAL_PROPERTIES,
  INITIAL_READINESS_ITEMS,
  INITIAL_REQUESTS,
  INITIAL_USER,
  SAMPLE_IMAGES,
} from '../data/mockData';
import {
  Contractor,
  HealthReport,
  MaintenanceRequest,
  PermissionSettings,
  Property,
  SeasonalReadinessItem,
  TradeCategory,
  UrgencyLevel,
  UserProfile,
} from '../types';

const STORAGE_KEY = '@home_concierge_state_v1';

interface NewRequestInput {
  propertyId: string;
  title: string;
  description: string;
  category: TradeCategory;
  urgency: UrgencyLevel;
  preferredProId?: string;
  estimatedCost?: number;
  photos: ({ uri: string } | number)[];
}

interface NewPropertyInput {
  name: string;
  nickname: string;
  address: string;
  cityState: string;
  propertyType: string;
  bedrooms: number;
  bathrooms: number;
  sqFt: number;
}

interface NewContractorInput {
  name: string;
  company: string;
  category: TradeCategory;
  phone: string;
  email: string;
  city: string;
  hourlyRate: string;
  notes?: string;
}

interface AppContextValue {
  isHydrated: boolean;
  isAuthenticated: boolean;
  user: UserProfile;
  properties: Property[];
  activePropertyId: string;
  activeProperty: Property;
  healthReports: HealthReport[];
  readinessItems: SeasonalReadinessItem[];
  requests: MaintenanceRequest[];
  contractors: Contractor[];
  permissions: PermissionSettings;

  signInDemo: () => void;
  signInWithCredentials: (email: string, name?: string, city?: string) => void;
  signOut: () => void;
  setActivePropertyId: (id: string) => void;
  addProperty: (input: NewPropertyInput) => void;
  toggleReadinessItem: (id: string) => void;
  submitMaintenanceRequest: (input: NewRequestInput) => MaintenanceRequest;
  approveMaintenanceRequest: (id: string) => void;
  declineMaintenanceRequest: (id: string) => void;
  toggleTrustedContractor: (id: string) => void;
  setPrimaryContractor: (id: string) => void;
  addTrustedContractor: (input: NewContractorInput) => void;
  updatePermissions: (patch: Partial<PermissionSettings>) => void;
  updateUserProfile: (patch: Partial<UserProfile>) => void;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isHydrated, setIsHydrated] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [properties, setProperties] = useState<Property[]>(INITIAL_PROPERTIES);
  const [activePropertyId, setActivePropertyId] = useState<string>(INITIAL_PROPERTIES[0].id);
  const [healthReports, setHealthReports] = useState<HealthReport[]>(INITIAL_HEALTH_REPORTS);
  const [readinessItems, setReadinessItems] = useState<SeasonalReadinessItem[]>(INITIAL_READINESS_ITEMS);
  const [requests, setRequests] = useState<MaintenanceRequest[]>(INITIAL_REQUESTS);
  const [contractors, setContractors] = useState<Contractor[]>(INITIAL_CONTRACTORS);
  const [permissions, setPermissions] = useState<PermissionSettings>(INITIAL_PERMISSIONS);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (typeof parsed.isAuthenticated === 'boolean') setIsAuthenticated(parsed.isAuthenticated);
          if (parsed.user) setUser(parsed.user);
          if (parsed.activePropertyId) setActivePropertyId(parsed.activePropertyId);
          if (parsed.permissions) setPermissions(parsed.permissions);
          if (parsed.readinessItems) setReadinessItems(parsed.readinessItems);
          if (parsed.contractors) setContractors(parsed.contractors);
        }
      } catch {
        // Ignore storage hydration errors and fall back to defaults
      } finally {
        setIsHydrated(true);
      }
    })();
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        isAuthenticated,
        user,
        activePropertyId,
        permissions,
        readinessItems,
        contractors,
      })
    ).catch(() => {});
  }, [isHydrated, isAuthenticated, user, activePropertyId, permissions, readinessItems, contractors]);

  const activeProperty = properties.find((p) => p.id === activePropertyId) ?? properties[0];

  const signInDemo = () => {
    setUser(INITIAL_USER);
    setIsAuthenticated(true);
  };

  const signInWithCredentials = (email: string, name?: string, city?: string) => {
    setUser((prev) => ({
      ...prev,
      email: email.trim() || prev.email,
      name: name?.trim() ? name.trim() : prev.name,
      primaryCity: city?.trim() ? city.trim() : prev.primaryCity,
    }));
    setIsAuthenticated(true);
  };

  const signOut = () => {
    setIsAuthenticated(false);
  };

  const addProperty = (input: NewPropertyInput) => {
    const newProp: Property = {
      id: `prop-${Date.now()}`,
      name: input.name.trim(),
      nickname: input.nickname.trim() || input.cityState.split(',')[0],
      address: input.address.trim(),
      cityState: input.cityState.trim(),
      propertyType: input.propertyType || 'Vacation Residence',
      status: 'Secured • Unoccupied',
      image: SAMPLE_IMAGES.nantucketCottage,
      sqFt: input.sqFt || 3200,
      bedrooms: input.bedrooms || 4,
      bathrooms: input.bathrooms || 3.5,
      yearBuilt: 2020,
      temperatureF: 66,
      humidityPct: 42,
      alarmArmed: true,
      waterShutoffActive: false,
      managerName: permissions.managerName,
      managerRole: 'Assigned Property Manager',
      managerPhone: '(970) 555-0192',
      nextVisit: {
        date: 'Mon, Dec 14',
        window: '10:00 AM – 11:30 AM',
        visitor: permissions.managerName,
        purpose: 'Onboarding walkthrough & baseline inspection',
      },
      latestInspectionId: INITIAL_HEALTH_REPORTS[0].id,
    };
    setProperties((prev) => [...prev, newProp]);
    setActivePropertyId(newProp.id);
  };

  const toggleReadinessItem = (id: string) => {
    setReadinessItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  };

  const submitMaintenanceRequest = (input: NewRequestInput): MaintenanceRequest => {
    const pro = contractors.find((c) => c.id === input.preferredProId);
    const estCost = input.estimatedCost ?? 350;
    const requiresApproval = estCost > permissions.approvalLimitUsd;
    const newReq: MaintenanceRequest = {
      id: `req-${Date.now()}`,
      propertyId: input.propertyId,
      title: input.title.trim(),
      description: input.description.trim(),
      category: input.category,
      urgency: input.urgency,
      status: requiresApproval ? 'Awaiting Approval' : 'Submitted',
      createdAt: 'Just now',
      preferredProId: input.preferredProId,
      assignedContractorName: pro ? pro.company : 'Pending Assignment',
      estimatedCost: estCost,
      requiresOwnerApproval: requiresApproval,
      photos: input.photos.length > 0 ? input.photos : [SAMPLE_IMAGES.inspectionHvac],
      timeline: [
        { label: `Submitted by ${user.name}`, date: 'Today', completed: true },
        {
          label: requiresApproval
            ? `Awaiting Owner Approval (Exceeds $${permissions.approvalLimitUsd} limit)`
            : 'Concierge Triage & Pro Dispatch',
          date: requiresApproval ? 'Pending' : 'In Queue',
          completed: false,
        },
        { label: 'Work Scheduled', date: '—', completed: false },
        { label: 'Completed & Verified', date: '—', completed: false },
      ],
    };
    setRequests((prev) => [newReq, ...prev]);
    return newReq;
  };

  const approveMaintenanceRequest = (id: string) => {
    setRequests((prev) =>
      prev.map((req) => {
        if (req.id !== id) return req;
        return {
          ...req,
          status: 'Scheduled',
          scheduledDate: 'Tomorrow • 9:00 AM',
          requiresOwnerApproval: false,
          timeline: req.timeline.map((step, idx) =>
            idx <= 2
              ? {
                  ...step,
                  completed: true,
                  date: idx === 2 ? 'Approved Today' : step.date,
                }
              : step
          ),
        };
      })
    );
  };

  const declineMaintenanceRequest = (id: string) => {
    setRequests((prev) => prev.filter((req) => req.id !== id));
  };

  const toggleTrustedContractor = (id: string) => {
    setContractors((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, isTrusted: !c.isTrusted, isPrimary: !c.isTrusted ? c.isPrimary : false } : c
      )
    );
  };

  const setPrimaryContractor = (id: string) => {
    setContractors((prev) => {
      const target = prev.find((c) => c.id === id);
      if (!target) return prev;
      return prev.map((c) => {
        if (c.id === id) return { ...c, isTrusted: true, isPrimary: true };
        if (c.category === target.category && c.city === target.city) {
          return { ...c, isPrimary: false };
        }
        return c;
      });
    });
  };

  const addTrustedContractor = (input: NewContractorInput) => {
    const newPro: Contractor = {
      id: `pro-${Date.now()}`,
      name: input.name.trim(),
      company: input.company.trim(),
      category: input.category,
      phone: input.phone.trim() || '(970) 555-0100',
      email: input.email.trim() || 'contact@contractor.example.com',
      city: input.city.trim() || activeProperty.cityState,
      rating: 5.0,
      reviewCount: 1,
      hourlyRate: input.hourlyRate.trim() || '$140/hr',
      responseTime: 'Same day',
      licensedInsured: true,
      isTrusted: true,
      isPrimary: false,
      notes: input.notes?.trim(),
    };
    setContractors((prev) => [newPro, ...prev]);
  };

  const updatePermissions = (patch: Partial<PermissionSettings>) => {
    setPermissions((prev) => ({ ...prev, ...patch }));
  };

  const updateUserProfile = (patch: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...patch }));
  };

  const resetDemoData = () => {
    setUser(INITIAL_USER);
    setProperties(INITIAL_PROPERTIES);
    setActivePropertyId(INITIAL_PROPERTIES[0].id);
    setHealthReports(INITIAL_HEALTH_REPORTS);
    setReadinessItems(INITIAL_READINESS_ITEMS);
    setRequests(INITIAL_REQUESTS);
    setContractors(INITIAL_CONTRACTORS);
    setPermissions(INITIAL_PERMISSIONS);
  };

  return (
    <AppContext.Provider
      value={{
        isHydrated,
        isAuthenticated,
        user,
        properties,
        activePropertyId,
        activeProperty,
        healthReports,
        readinessItems,
        requests,
        contractors,
        permissions,
        signInDemo,
        signInWithCredentials,
        signOut,
        setActivePropertyId,
        addProperty,
        toggleReadinessItem,
        submitMaintenanceRequest,
        approveMaintenanceRequest,
        declineMaintenanceRequest,
        toggleTrustedContractor,
        setPrimaryContractor,
        addTrustedContractor,
        updatePermissions,
        updateUserProfile,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
