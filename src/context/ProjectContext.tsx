"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  ConstructionData,
  FeasibilityReport,
  HouseData,
  ParkingData,
  PlotData,
  ProjectState,
  RoomsData,
  UnitSystem,
} from "@/types";
import { CITIES, SAMPLE_30X40_BENGALURU } from "@/lib/constants";
import { calculateFeasibility } from "@/lib/feasibility";

interface ProjectContextType {
  state: ProjectState;
  setUnit: (unit: UnitSystem) => void;
  setCurrentStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  updatePlot: (plot: Partial<PlotData>) => void;
  updateHouse: (house: Partial<HouseData>) => void;
  updateRooms: (rooms: Partial<RoomsData>) => void;
  updateParking: (parking: Partial<ParkingData>) => void;
  updateConstruction: (construction: Partial<ConstructionData>) => void;
  loadSampleProject: () => void;
  skipToDefaults: () => void;
  resetProject: () => void;
  formatDimension: (valFt: number) => string;
  formatArea: (sqFt: number) => string;
  estimatedCostRange: { minLakhs: number; avgLakhs: number; maxLakhs: number };
  loadProjectState: (projectState: ProjectState) => void;
  updateProjectName: (name: string) => void;
  saveCurrentProject: (projectName?: string) => Promise<{ success: boolean; project?: any; error?: string }>;
}

const STORAGE_KEY = "dreamhome_ai_project_draft_v1";

const DEFAULT_STATE: ProjectState = {
  id: "proj_default",
  name: "My Dream Home",
  currentStep: 1,
  unit: "imperial",
  plot: SAMPLE_30X40_BENGALURU.plot,
  house: SAMPLE_30X40_BENGALURU.house,
  rooms: SAMPLE_30X40_BENGALURU.rooms,
  parking: SAMPLE_30X40_BENGALURU.parking,
  construction: SAMPLE_30X40_BENGALURU.construction,
  feasibility: calculateFeasibility(
    SAMPLE_30X40_BENGALURU.plot,
    SAMPLE_30X40_BENGALURU.house,
    SAMPLE_30X40_BENGALURU.rooms
  ),
  lastSavedAt: new Date().toISOString(),
};

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export const ProjectProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<ProjectState>(DEFAULT_STATE);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load from local storage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Recalculate feasibility on load
        parsed.feasibility = calculateFeasibility(parsed.plot, parsed.house, parsed.rooms);
        setState(parsed);
      }
    } catch (e) {
      console.warn("Failed to load project from local storage", e);
    }
    setIsInitialized(true);
  }, []);

  // Autosave to local storage on changes
  useEffect(() => {
    if (!isInitialized) return;
    try {
      const toSave = { ...state, lastSavedAt: new Date().toISOString() };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch (e) {
      console.warn("Autosave failed", e);
    }
  }, [state, isInitialized]);

  const setUnit = useCallback((unit: UnitSystem) => {
    setState((prev) => ({ ...prev, unit }));
  }, []);

  const setCurrentStep = useCallback((step: number) => {
    setState((prev) => ({ ...prev, currentStep: Math.max(1, Math.min(5, step)) }));
  }, []);

  const nextStep = useCallback(() => {
    setState((prev) => ({ ...prev, currentStep: Math.min(5, prev.currentStep + 1) }));
  }, []);

  const prevStep = useCallback(() => {
    setState((prev) => ({ ...prev, currentStep: Math.max(1, prev.currentStep - 1) }));
  }, []);

  const updatePlot = useCallback((updates: Partial<PlotData>) => {
    setState((prev) => {
      const newPlot = { ...prev.plot, ...updates };
      const feasibility = calculateFeasibility(newPlot, prev.house, prev.rooms);
      return { ...prev, plot: newPlot, feasibility };
    });
  }, []);

  const updateHouse = useCallback((updates: Partial<HouseData>) => {
    setState((prev) => {
      const newHouse = { ...prev.house, ...updates };
      const feasibility = calculateFeasibility(prev.plot, newHouse, prev.rooms);
      return { ...prev, house: newHouse, feasibility };
    });
  }, []);

  const updateRooms = useCallback((updates: Partial<RoomsData>) => {
    setState((prev) => {
      const newRooms = { ...prev.rooms, ...updates };
      const feasibility = calculateFeasibility(prev.plot, prev.house, newRooms);
      return { ...prev, rooms: newRooms, feasibility };
    });
  }, []);

  const updateParking = useCallback((updates: Partial<ParkingData>) => {
    setState((prev) => ({
      ...prev,
      parking: { ...prev.parking, ...updates },
    }));
  }, []);

  const updateConstruction = useCallback((updates: Partial<ConstructionData>) => {
    setState((prev) => ({
      ...prev,
      construction: { ...prev.construction, ...updates },
    }));
  }, []);

  const loadSampleProject = useCallback(() => {
    const s = SAMPLE_30X40_BENGALURU;
    const feasibility = calculateFeasibility(s.plot, s.house, s.rooms);
    setState({
      ...DEFAULT_STATE,
      plot: s.plot,
      house: s.house,
      rooms: s.rooms,
      parking: s.parking,
      construction: s.construction,
      feasibility,
      currentStep: 1,
      lastSavedAt: new Date().toISOString(),
    });
  }, []);

  const skipToDefaults = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentStep: 5,
    }));
  }, []);

  const resetProject = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(DEFAULT_STATE);
  }, []);

  const loadProjectState = useCallback((projectState: ProjectState) => {
    setState(projectState);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projectState));
    } catch {}
  }, []);

  const updateProjectName = useCallback((name: string) => {
    setState((prev) => ({ ...prev, name }));
  }, []);

  const saveCurrentProject = useCallback(async (projectName?: string) => {
    try {
      const name = projectName || state.name || `${state.plot.width}×${state.plot.depth} ${state.rooms.bhk} Plan`;
      const updatedState = { ...state, name, lastSavedAt: new Date().toISOString() };
      setState(updatedState);

      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          state: updatedState,
          status: "saved",
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        return { success: false, error: data.error || "Failed to save project." };
      }
      return { success: true, project: data.project };
    } catch {
      return { success: false, error: "Network error saving project." };
    }
  }, [state]);

  // Format unit helpers
  const formatDimension = useCallback(
    (valFt: number) => {
      if (state.unit === "metric") {
        const valMeters = (valFt * 0.3048).toFixed(1);
        return `${valMeters} m`;
      }
      return `${valFt} ft`;
    },
    [state.unit]
  );

  const formatArea = useCallback(
    (sqFt: number) => {
      if (state.unit === "metric") {
        const sqMeters = (sqFt * 0.092903).toFixed(1);
        return `${sqMeters} m²`;
      }
      return `${sqFt.toLocaleString()} sq ft`;
    },
    [state.unit]
  );

  // Dynamic cost estimation
  const cityInfo = CITIES[state.construction.city] || CITIES.bengaluru;
  const rates = cityInfo.rates[state.construction.grade];
  const builtUpArea = state.feasibility.totalBuildableAreaSqFt;

  const minLakhs = Number(((builtUpArea * rates.min) / 100000).toFixed(1));
  const avgLakhs = Number(((builtUpArea * rates.avg) / 100000).toFixed(1));
  const maxLakhs = Number(((builtUpArea * rates.max) / 100000).toFixed(1));

  return (
    <ProjectContext.Provider
      value={{
        state,
        setUnit,
        setCurrentStep,
        nextStep,
        prevStep,
        updatePlot,
        updateHouse,
        updateRooms,
        updateParking,
        updateConstruction,
        loadSampleProject,
        skipToDefaults,
        resetProject,
        formatDimension,
        formatArea,
        estimatedCostRange: { minLakhs, avgLakhs, maxLakhs },
        loadProjectState,
        updateProjectName,
        saveCurrentProject,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};

export const useProject = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error("useProject must be used within a ProjectProvider");
  }
  return context;
};
