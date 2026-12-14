import { NextResponse } from "next/server";
import { getUserBySessionToken, updateUserProfile } from "@/lib/auth-server";

function getAuthenticatedUser(request: Request) {
  const cookieHeader = request.headers.get("cookie") || "";
  const match = cookieHeader.match(/dreamhome_session=([^;]+)/);
  if (!match) return null;
  return getUserBySessionToken(match[1]);
}

export async function PUT(request: Request) {
  try {
    const user = getAuthenticatedUser(request);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { name, mobile, avatarUrl } = body;

    const updated = updateUserProfile(user.id, {
      name,
      mobile,
      avatarUrl,
    });

    return NextResponse.json({
      success: true,
      message: "Profile updated successfully!",
      user: updated,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to update profile." },
      { status: 400 }
    );
  }
}

