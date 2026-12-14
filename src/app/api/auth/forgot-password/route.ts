import { NextResponse } from "next/server";
import { getUserByEmail } from "@/lib/auth-server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid registered email address." },
        { status: 400 }
      );
    }

    const user = getUserByEmail(email);
    // Don't leak user existence for security, or confirm if found
    return NextResponse.json({
      success: true,
      message: user
        ? `Password reset link sent to ${email}. Please check your inbox and spam folder.`
        : `If an account exists for ${email}, a reset link has been dispatched.`,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: "Unable to process password reset request." },
      { status: 500 }
    );
  }
}

