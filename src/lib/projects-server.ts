import fs from "fs";
import path from "path";
import crypto from "crypto";
import { SavedProject, ProjectState } from "@/types";
import { SAMPLE_30X40_BENGALURU } from "@/lib/constants";
import { calculateFeasibility } from "@/lib/feasibility";
import { getUserByEmail } from "./auth-server";

const DATA_DIR = path.join(process.cwd(), "data");
const PROJECTS_FILE = path.join(DATA_DIR, "projects.json");

function ensureProjectsFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(PROJECTS_FILE)) {
    fs.writeFileSync(PROJECTS_FILE, JSON.stringify([], null, 2), "utf8");
  }
}

export function getAllProjects(): SavedProject[] {
  ensureProjectsFile();
  try {
    const raw = fs.readFileSync(PROJECTS_FILE, "utf8");
    return JSON.parse(raw) as SavedProject[];
  } catch (err) {
    console.error("Failed to read projects file:", err);
    return [];
  }
}

export function saveAllProjects(projects: SavedProject[]) {
  ensureProjectsFile();
  fs.writeFileSync(PROJECTS_FILE, JSON.stringify(projects, null, 2), "utf8");
}

export function getUserProjects(userId: string): SavedProject[] {
  const projects = getAllProjects();
  return projects
    .filter((p) => p.userId === userId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function getProjectById(id: string, userId: string): SavedProject | null {
  const projects = getAllProjects();
  return projects.find((p) => p.id === id && p.userId === userId) || null;
}

export function createProject(
  userId: string,
  data: {
    name: string;
    state: ProjectState;
    status?: "completed" | "saved" | "in_progress";
  }
): SavedProject {
  const projects = getAllProjects();

  const plot = data.state.plot;
  const house = data.state.house;
  const rooms = data.state.rooms;
  const construction = data.state.construction;

  const plotWidth = plot.width;
  const plotLength = plot.depth;
  const landArea = plotWidth * plotLength;
  const houseType = rooms.bhk || "3BHK";
  const floors = house.floors || 2;
  const city = construction.city || "bengaluru";
  const grade = construction.grade || "standard";

  // Calculate estimated cost in Lakhs
  const builtUp = data.state.feasibility.totalBuildableAreaSqFt;
  const rate = grade === "premium" ? 2850 : grade === "basic" ? 1850 : 2300;
  const estimatedCostLakhs = Number(((builtUp * rate) / 100000).toFixed(1));

  const newProject: SavedProject = {
    id: `proj_${Date.now()}_${crypto.randomBytes(3).toString("hex")}`,
    userId,
    name: data.name.trim() || `${plotWidth}×${plotLength} ${plot.facing}-Facing House`,
    plotWidth,
    plotLength,
    landArea,
    houseType,
    floors,
    city,
    grade,
    estimatedCostLakhs,
    status: data.status || "saved",
    state: data.state,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  projects.push(newProject);
  saveAllProjects(projects);
  return newProject;
}

export function updateProject(
  id: string,
  userId: string,
  data: Partial<SavedProject>
): SavedProject | null {
  const projects = getAllProjects();
  const index = projects.findIndex((p) => p.id === id && p.userId === userId);

  if (index === -1) return null;

  projects[index] = {
    ...projects[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };

  saveAllProjects(projects);
  return projects[index];
}

export function deleteProject(id: string, userId: string): boolean {
  const projects = getAllProjects();
  const index = projects.findIndex((p) => p.id === id && p.userId === userId);

  if (index === -1) return false;

  projects.splice(index, 1);
  saveAllProjects(projects);
  return true;
}

// Seed initial sample projects for Mounika if empty
export function initSeedProjects() {
  const projects = getAllProjects();
  if (projects.length > 0) return;

  const mounika = getUserByEmail("mounika@dreamhome.ai");
  if (!mounika) return;

  // 1. Project 1: 30x40 Duplex
  const state1: ProjectState = {
    id: "proj_demo_1",
    name: "30x40 Contemporary Duplex — Bengaluru",
    currentStep: 5,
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
    lastSavedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
  };

  // 2. Project 2: 40x60 Luxury Residence
  const state2: ProjectState = {
    ...state1,
    id: "proj_demo_2",
    name: "40x60 Vastu Villa — Whitefield Estate",
    plot: {
      ...state1.plot,
      width: 40,
      depth: 60,
      facing: "North",
      setbacks: { front: 5, rear: 3.5, left: 3.5, right: 3.5, isCustom: false },
    },
    rooms: {
      ...state1.rooms,
      bhk: "4BHK",
    },
    house: {
      ...state1.house,
      floors: 3,
    },
    feasibility: calculateFeasibility(
      { ...state1.plot, width: 40, depth: 60, facing: "North", setbacks: { front: 5, rear: 3.5, left: 3.5, right: 3.5, isCustom: false } },
      { ...state1.house, floors: 3 },
      { ...state1.rooms, bhk: "4BHK" }
    ),
    lastSavedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
  };

  // 3. Project 3: 25x40 Compact Rental
  const state3: ProjectState = {
    ...state1,
    id: "proj_demo_3",
    name: "25x40 Smart Rental Duplex — Electronic City",
    plot: {
      ...state1.plot,
      width: 25,
      depth: 40,
      facing: "West",
      setbacks: { front: 3.5, rear: 2.5, left: 2.0, right: 2.0, isCustom: false },
    },
    rooms: {
      ...state1.rooms,
      bhk: "2BHK",
    },
    house: {
      ...state1.house,
      floors: 2,
    },
    feasibility: calculateFeasibility(
      { ...state1.plot, width: 25, depth: 40, facing: "West", setbacks: { front: 3.5, rear: 2.5, left: 2.0, right: 2.0, isCustom: false } },
      { ...state1.house, floors: 2 },
      { ...state1.rooms, bhk: "2BHK" }
    ),
    lastSavedAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
  };

  createProject(mounika.id, {
    name: state1.name,
    state: state1,
    status: "completed",
  });

  createProject(mounika.id, {
    name: state2.name,
    state: state2,
    status: "completed",
  });

  createProject(mounika.id, {
    name: state3.name,
    state: state3,
    status: "saved",
  });
}

