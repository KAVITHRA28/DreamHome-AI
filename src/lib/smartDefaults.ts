import { BHKType, HouseData, PlotData, RoomsData } from "@/types";

/**
 * Given plot dimensions, returns recommended floors, BHK, and setbacks
 */
export function getSmartDefaultsForPlot(width: number, depth: number) {
  const plotArea = width * depth;

  let suggestedFloors = 2; // G+1 Duplex is most common
  let suggestedBHK: BHKType = "3BHK";

  if (plotArea <= 900) {
    // 20x30 or 25x35
    suggestedFloors = 2;
    suggestedBHK = "2BHK";
  } else if (plotArea <= 1400) {
    // 30x40
    suggestedFloors = 2;
    suggestedBHK = "3BHK";
  } else if (plotArea <= 2200) {
    // 30x50, 40x50
    suggestedFloors = 2;
    suggestedBHK = "3BHK";
  } else {
    // 40x60 or larger
    suggestedFloors = 2;
    suggestedBHK = "4BHK";
  }

  // Setbacks recommendation
  const front = width >= 40 ? 4.5 : 3.5;
  const rear = 2.5;
  const left = 2.5;
  const right = 2.5;

  return {
    suggestedFloors,
    suggestedBHK,
    setbacks: { front, rear, left, right, isCustom: false },
  };
}

/**
 * Recommends rooms configuration based on family members
 */
export function getSmartRoomsForFamily(house: HouseData, currentRooms: RoomsData): RoomsData {
  const totalMembers = house.adults + house.children + house.seniors;
  let bhk: BHKType = currentRooms.bhk;

  if (totalMembers <= 2) {
    bhk = "2BHK";
  } else if (totalMembers <= 4) {
    bhk = "3BHK";
  } else {
    bhk = "4BHK";
  }

  return {
    ...currentRooms,
    bhk,
    // If seniors present, ensure pooja is enabled
    hasPooja: house.seniors > 0 ? true : currentRooms.hasPooja,
    // If adults >= 2, study is helpful for work from home
    hasStudy: house.adults >= 2 ? true : currentRooms.hasStudy,
  };
}
