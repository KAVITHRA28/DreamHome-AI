import { CityId, ConstructionGrade } from "@/types";

export interface CityInfo {
  id: CityId;
  name: string;
  state: string;
  rates: Record<ConstructionGrade, { min: number; avg: number; max: number }>; // INR per sq ft
  defaultSetbacks: {
    front: number;
    rear: number;
    side: number;
  };
  lastUpdated: string;
}

export const CITIES: Record<CityId, CityInfo> = {
  bengaluru: {
    id: "bengaluru",
    name: "Bengaluru",
    state: "Karnataka",
    rates: {
      basic: { min: 1650, avg: 1800, max: 1950 },
      standard: { min: 2050, avg: 2200, max: 2350 },
      premium: { min: 2650, avg: 2900, max: 3300 },
    },
    defaultSetbacks: { front: 3.5, rear: 2.5, side: 2.5 },
    lastUpdated: "Q4 2026",
  },
  hyderabad: {
    id: "hyderabad",
    name: "Hyderabad",
    state: "Telangana",
    rates: {
      basic: { min: 1550, avg: 1720, max: 1850 },
      standard: { min: 1950, avg: 2100, max: 2250 },
      premium: { min: 2500, avg: 2750, max: 3100 },
    },
    defaultSetbacks: { front: 3.5, rear: 2.5, side: 2.5 },
    lastUpdated: "Q4 2026",
  },
  chennai: {
    id: "chennai",
    name: "Chennai",
    state: "Tamil Nadu",
    rates: {
      basic: { min: 1600, avg: 1750, max: 1900 },
      standard: { min: 2000, avg: 2150, max: 2300 },
      premium: { min: 2600, avg: 2850, max: 3200 },
    },
    defaultSetbacks: { front: 3.5, rear: 2.5, side: 2.5 },
    lastUpdated: "Q4 2026",
  },
  pune: {
    id: "pune",
    name: "Pune",
    state: "Maharashtra",
    rates: {
      basic: { min: 1700, avg: 1850, max: 2000 },
      standard: { min: 2100, avg: 2250, max: 2400 },
      premium: { min: 2700, avg: 2950, max: 3350 },
    },
    defaultSetbacks: { front: 3.5, rear: 2.5, side: 2.5 },
    lastUpdated: "Q4 2026",
  },
  mumbai: {
    id: "mumbai",
    name: "Mumbai MMR",
    state: "Maharashtra",
    rates: {
      basic: { min: 1950, avg: 2150, max: 2350 },
      standard: { min: 2400, avg: 2650, max: 2900 },
      premium: { min: 3200, avg: 3600, max: 4200 },
    },
    defaultSetbacks: { front: 4.0, rear: 3.0, side: 3.0 },
    lastUpdated: "Q4 2026",
  },
  delhi_ncr: {
    id: "delhi_ncr",
    name: "Delhi NCR",
    state: "Delhi / Haryana / UP",
    rates: {
      basic: { min: 1650, avg: 1800, max: 1950 },
      standard: { min: 2050, avg: 2200, max: 2350 },
      premium: { min: 2700, avg: 2950, max: 3350 },
    },
    defaultSetbacks: { front: 3.5, rear: 2.5, side: 2.5 },
    lastUpdated: "Q4 2026",
  },
};

export const VEHICLE_DIMENSIONS = {
  hatchback: { name: "Hatchback (Swift, i20)", width: 5.8, length: 13.0, minStallW: 8.5, minStallL: 14.5 },
  compact_suv: { name: "Compact SUV (Nexon, Creta, Brezza)", width: 6.0, length: 13.5, minStallW: 9.0, minStallL: 15.5 },
  full_suv: { name: "Sedan / Full SUV (Innova, XUV700)", width: 6.2, length: 15.8, minStallW: 9.5, minStallL: 17.5 },
  bike: { name: "Two-Wheeler / EV Scooter", width: 2.5, length: 6.0, minStallW: 3.5, minStallL: 6.5 },
};

// 30x40 Bengaluru Sample Default Configuration
export const SAMPLE_30X40_BENGALURU = {
  plot: {
    width: 30,
    depth: 40,
    facing: "East" as const,
    roadWidth: 30,
    setbacks: {
      front: 3.5,
      rear: 2.5,
      left: 2.5,
      right: 2.5,
      isCustom: false,
    },
  },
  house: {
    floors: 2, // G+1 Duplex
    adults: 2,
    children: 1,
    seniors: 0,
    livingStyle: "duplex" as const,
  },
  rooms: {
    bhk: "3BHK" as const,
    hasPooja: true,
    hasStudy: true,
    hasUtility: true,
    hasBalcony: true,
    hasStore: false,
    vastuPriority: "moderate" as const,
  },
  parking: {
    carCount: 1,
    carType: "compact_suv" as const,
    bikeCount: 2,
    evCharging: true,
    parkingType: "open_porch" as const,
  },
  construction: {
    city: "bengaluru" as const,
    grade: "standard" as const,
  },
};
