import { NextResponse } from "next/server";
import { createUser, createSession, initSeedUsers } from "@/lib/auth-server";

export async function POST(request: Request) {
  try {
    initSeedUsers();
    const body = await request.json();
    const { name, email, mobile, password, confirmPassword } = body;

    // 1. Validation
    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json(
        { success: false, error: "Please enter your full name (minimum 2 characters)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email.trim())) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!password || password.length < 6) {
      return NextResponse.json(
        { success: false, error: "Password must be at least 6 characters long." },
        { status: 400 }
      );
    }

    if (confirmPassword !== undefined && password !== confirmPassword) {
      return NextResponse.json(
        { success: false, error: "Passwords do not match. Please re-enter." },
        { status: 400 }
      );
    }

    // 2. Create user (securely hashed with cryptographic salt)
    let newUser;
    try {
      newUser = createUser({
        name,
        email,
        mobile,
        password,
      });
    } catch (err: any) {
      return NextResponse.json(
        { success: false, error: err.message || "Email is already registered." },
        { status: 409 }
      );
    }

    // 3. Issue session token
    const token = createSession(newUser.id);

    const response = NextResponse.json({
      success: true,
      message: "Account registered successfully!",
      user: newUser,
    });

    response.cookies.set("dreamhome_session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });

    return response;
  } catch (err: any) {
    console.error("Register API error:", err);
    return NextResponse.json(
      { success: false, error: "Internal server error during registration." },
      { status: 500 }
    );
  }
}

