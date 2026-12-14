import { FeasibilityReport, HouseData, PlotData, RoomsData } from "@/types";

export function calculateFeasibility(
  plot: PlotData,
  house: HouseData,
  rooms: RoomsData
): FeasibilityReport {
  const plotAreaSqFt = Math.round(plot.width * plot.depth);

  // Calculate setback reductions
  const buildableWidth = Math.max(0, plot.width - (plot.setbacks.left + plot.setbacks.right));
  const buildableDepth = Math.max(0, plot.depth - (plot.setbacks.front + plot.setbacks.rear));
  const buildableFootprintPerFloorSqFt = Math.round(buildableWidth * buildableDepth);

  // Total buildable area across all floors
  const totalBuildableAreaSqFt = buildableFootprintPerFloorSqFt * house.floors;

  // Approximate carpet room areas
  let requestedRoomAreaSqFt = 0;

  // Base room allocations by BHK
  switch (rooms.bhk) {
    case "1BHK":
      // Living (180) + Master Bed (140) + Kitchen (80) + Bath (40) + Circulation (80)
      requestedRoomAreaSqFt = 520;
      break;
    case "2BHK":
      // Living/Dining (240) + Master Bed (160) + Bed 2 (130) + Kitchen (100) + 2 Baths (80) + Circ (120)
      requestedRoomAreaSqFt = 830;
      break;
    case "3BHK":
      // Living/Dining (300) + Master Bed (180) + Bed 2 (140) + Bed 3 (130) + Kitchen (120) + 3 Baths (120) + Circ (160)
      requestedRoomAreaSqFt = 1150;
      break;
    case "4BHK":
      // Living/Dining (360) + Master (200) + 3 Beds (400) + Kitchen (140) + 4 Baths (160) + Circ (220)
      requestedRoomAreaSqFt = 1480;
      break;
  }

  // Add special rooms
  if (rooms.hasPooja) requestedRoomAreaSqFt += 45;
  if (rooms.hasStudy) requestedRoomAreaSqFt += 90;
  if (rooms.hasUtility) requestedRoomAreaSqFt += 50;
  if (rooms.hasBalcony) requestedRoomAreaSqFt += 65;
  if (rooms.hasStore) requestedRoomAreaSqFt += 40;

  const areaDeltaSqFt = totalBuildableAreaSqFt - requestedRoomAreaSqFt;
  const utilizationPct = totalBuildableAreaSqFt > 0
    ? Math.round((requestedRoomAreaSqFt / totalBuildableAreaSqFt) * 100)
    : 100;

  const warnings: string[] = [];
  const suggestions: string[] = [];

  // Feasibility logic & actionable suggestions
  const isFeasible = areaDeltaSqFt >= -60; // 60 sq ft tolerance

  if (buildableWidth < 18) {
    warnings.push(`Narrow buildable frontage (${buildableWidth.toFixed(1)} ft). Rooms may need linear railway layout.`);
  }

  if (areaDeltaSqFt < 0) {
    const deficit = Math.abs(areaDeltaSqFt);
    warnings.push(`Room requirements exceed buildable area by ${deficit} sq ft.`);

    if (house.floors === 1) {
      suggestions.push(`Add a 1st floor (Duplex / G+1) to expand buildable area by +${buildableFootprintPerFloorSqFt} sq ft.`);
    } else if (house.floors === 2) {
      suggestions.push(`Consider G+2 (Ground + 2 Floors) or shifting parking to ground stilt.`);
    }

    if (rooms.hasStudy) {
      suggestions.push(`Convert the dedicated study into a dual-purpose master bedroom work nook to save ~90 sq ft.`);
    }
    if (rooms.bhk === "4BHK") {
      suggestions.push(`Switching to a 3BHK saves ~330 sq ft and fits comfortably.`);
    }
  } else if (utilizationPct > 85) {
    suggestions.push(`High space efficiency (${utilizationPct}%). Rooms will be cozy and compact.`);
  } else if (utilizationPct < 55) {
    suggestions.push(`Generous plot space available! You have room for larger balconies, private garden sit-outs, or an extra guest suite.`);
  }

  return {
    isFeasible,
    plotAreaSqFt,
    buildableFootprintPerFloorSqFt,
    totalBuildableAreaSqFt,
    requestedRoomAreaSqFt,
    areaDeltaSqFt,
    utilizationPct,
    warnings,
    suggestions,
  };
}
