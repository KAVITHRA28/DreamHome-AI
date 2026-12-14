import { NextResponse } from "next/server";
import { getUserBySessionToken } from "@/lib/auth-server";

export async function GET(request: Request) {
  try {
    const cookieHeader = request.headers.get("cookie") || "";
    const match = cookieHeader.match(/dreamhome_session=([^;]+)/);

    if (!match) {
      return NextResponse.json({ authenticated: false, user: null }, { status: 401 });
    }

    const token = match[1];
    const user = getUserBySessionToken(token);

    if (!user) {
      return NextResponse.json({ authenticated: false, user: null }, { status: 401 });
    }

    return NextResponse.json({ authenticated: true, user });
  } catch (err: any) {
    return NextResponse.json({ authenticated: false, user: null }, { status: 500 });
  }
}

