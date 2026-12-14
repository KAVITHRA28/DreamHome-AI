import { NextResponse } from "next/server";
import { getUserByEmail, createUser, sanitizeUser, createSession, initSeedUsers } from "@/lib/auth-server";

export async function POST(request: Request) {
  try {
    initSeedUsers();
    const body = await request.json().catch(() => ({}));
    const email = body.email || "mounika.google@dreamhome.ai";
    const name = body.name || "Google User";

    let user = getUserByEmail(email);
    if (!user) {
      // Auto-register google user
      const created = createUser({
        name,
        email,
        password: `GoogleAuth_${Date.now()}_SecretKey!`,
        role: "homeowner",
      });
      user = getUserByEmail(email)!;
    }

    const sanitized = sanitizeUser(user);
    const token = createSession(user.id);

    const response = NextResponse.json({
      success: true,
      message: "Successfully signed in with Google!",
      user: sanitized,
    });

    response.cookies.set("dreamhome_session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return response;
  } catch (err: any) {
    console.error("Google auth API error:", err);
    return NextResponse.json(
      { success: false, error: "Failed to authenticate with Google." },
      { status: 500 }
    );
  }
}

