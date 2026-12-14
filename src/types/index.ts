export type UnitSystem = "imperial" | "metric"; // ft vs m

export type FacingDirection = "East" | "North" | "West" | "South";

export type RoadWidthCategory = "narrow" | "standard" | "wide"; // 20ft, 30ft, 40ft+

export type ConstructionGrade = "basic" | "standard" | "premium";

export type CityId = "bengaluru" | "hyderabad" | "chennai" | "pune" | "mumbai" | "delhi_ncr";

export interface Setbacks {
  front: number; // in feet
  rear: number;
  left: number;
  right: number;
  isCustom: boolean;
}

export interface PlotData {
  width: number; // in feet
  depth: number;
  facing: FacingDirection;
  roadWidth: number; // in feet
  setbacks: Setbacks;
}

export type LivingStyle = "duplex" | "rental_upper" | "joint_family";

export interface HouseData {
  floors: number; // 1 (G), 2 (G+1), 3 (G+2)
  adults: number;
  children: number;
  seniors: number;
  livingStyle: LivingStyle;
}

export type BHKType = "1BHK" | "2BHK" | "3BHK" | "4BHK";

export interface RoomItem {
  id: string;
  name: string;
  category: "bedroom" | "living" | "kitchen" | "bath" | "special" | "outdoor";
  floor: number; // 0 for ground, 1 for first, etc.
  width: number; // feet
  depth: number; // feet
  isAttachedBath?: boolean;
  isElderFriendly?: boolean;
  isMandatory?: boolean;
}

export interface RoomsData {
  bhk: BHKType;
  rooms?: RoomItem[];
  hasPooja: boolean;
  hasStudy: boolean;
  hasUtility: boolean;
  hasBalcony: boolean;
  hasStore: boolean;
  vastuPriority: "strict" | "moderate" | "flexible";
}

export type CarCategory = "hatchback" | "compact_suv" | "full_suv";

export interface ParkingData {
  carCount: number;
  carType: CarCategory;
  bikeCount: number;
  evCharging: boolean;
  parkingType: "open_porch" | "stilt" | "garage";
}

export interface ConstructionData {
  city: CityId;
  grade: ConstructionGrade;
  targetBudgetLakhs?: number;
}

export interface FeasibilityReport {
  isFeasible: boolean;
  plotAreaSqFt: number;
  buildableFootprintPerFloorSqFt: number;
  totalBuildableAreaSqFt: number;
  requestedRoomAreaSqFt: number;
  areaDeltaSqFt: number; // positive = surplus, negative = deficit
  utilizationPct: number;
  warnings: string[];
  suggestions: string[];
}

export interface ProjectState {
  id: string;
  name: string;
  currentStep: number; // 1 to 5
  unit: UnitSystem;
  plot: PlotData;
  house: HouseData;
  rooms: RoomsData;
  parking: ParkingData;
  construction: ConstructionData;
  feasibility: FeasibilityReport;
  lastSavedAt: string;
}

export interface SavedProject {
  id: string;
  userId: string;
  name: string;
  plotWidth: number;
  plotLength: number;
  landArea: number;
  houseType: BHKType;
  floors: number;
  city: CityId;
  grade: ConstructionGrade;
  estimatedCostLakhs: number;
  status: "completed" | "saved" | "in_progress" | "draft";
  state: ProjectState;
  createdAt: string;
  updatedAt: string;
}
