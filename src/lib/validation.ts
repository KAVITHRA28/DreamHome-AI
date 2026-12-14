import { z } from "zod";

export const PlotSchema = z.object({
  width: z.number().min(15, "Width must be at least 15 ft").max(200, "Width cannot exceed 200 ft"),
  depth: z.number().min(20, "Depth must be at least 20 ft").max(300, "Depth cannot exceed 300 ft"),
  facing: z.enum(["East", "North", "West", "South"]),
  roadWidth: z.number().min(10, "Road width must be at least 10 ft"),
  setbacks: z.object({
    front: z.number().min(0),
    rear: z.number().min(0),
    left: z.number().min(0),
    right: z.number().min(0),
    isCustom: z.boolean(),
  }),
});

export const HouseSchema = z.object({
  floors: z.number().min(1).max(4),
  adults: z.number().min(1, "At least 1 adult required"),
  children: z.number().min(0),
  seniors: z.number().min(0),
  livingStyle: z.enum(["duplex", "rental_upper", "joint_family"]),
});

export const RoomsSchema = z.object({
  bhk: z.enum(["1BHK", "2BHK", "3BHK", "4BHK"]),
  hasPooja: z.boolean(),
  hasStudy: z.boolean(),
  hasUtility: z.boolean(),
  hasBalcony: z.boolean(),
  hasStore: z.boolean(),
  vastuPriority: z.enum(["strict", "moderate", "flexible"]),
});

export const ParkingSchema = z.object({
  carCount: z.number().min(0).max(4),
  carType: z.enum(["hatchback", "compact_suv", "full_suv"]),
  bikeCount: z.number().min(0).max(6),
  evCharging: z.boolean(),
  parkingType: z.enum(["open_porch", "stilt", "garage"]),
});

export const ConstructionSchema = z.object({
  city: z.enum(["bengaluru", "hyderabad", "chennai", "pune", "mumbai", "delhi_ncr"]),
  grade: z.enum(["basic", "standard", "premium"]),
  targetBudgetLakhs: z.number().optional(),
});
