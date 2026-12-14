import { NextResponse } from "next/server";
import { getUserBySessionToken, changeUserPassword } from "@/lib/auth-server";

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
    const { oldPassword, newPassword } = body;

    if (!oldPassword || !newPassword) {
      return NextResponse.json(
        { error: "Please enter both your current password and a new password." },
        { status: 400 }
      );
    }

    changeUserPassword(user.id, oldPassword, newPassword);

    return NextResponse.json({
      success: true,
      message: "Password changed successfully!",
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to change password." },
      { status: 400 }
    );
  }
}

