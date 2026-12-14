import { NextResponse } from "next/server";
import { getUserBySessionToken, initSeedUsers } from "@/lib/auth-server";
import { getUserProjects, createProject, initSeedProjects } from "@/lib/projects-server";

function getAuthenticatedUser(request: Request) {
  const cookieHeader = request.headers.get("cookie") || "";
  const match = cookieHeader.match(/dreamhome_session=([^;]+)/);
  if (!match) return null;
  return getUserBySessionToken(match[1]);
}

export async function GET(request: Request) {
  try {
    initSeedUsers();
    initSeedProjects();
    const user = getAuthenticatedUser(request);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const projects = getUserProjects(user.id);
    return NextResponse.json({ success: true, projects });
  } catch (err: any) {
    console.error("GET /api/projects error:", err);
    return NextResponse.json({ error: "Failed to load projects" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    initSeedUsers();
    initSeedProjects();
    const user = getAuthenticatedUser(request);
    if (!user) {
      return NextResponse.json({ error: "Please log in to save projects." }, { status: 401 });
    }

    const body = await request.json();
    const { name, state, status } = body;

    if (!state || !state.plot) {
      return NextResponse.json({ error: "Invalid project parameters." }, { status: 400 });
    }

    const project = createProject(user.id, {
      name: name || state.name || "Untitled DreamHome Plan",
      state,
      status: status || "saved",
    });

    return NextResponse.json({ success: true, project });
  } catch (err: any) {
    console.error("POST /api/projects error:", err);
    return NextResponse.json({ error: "Failed to save project." }, { status: 500 });
  }
}

