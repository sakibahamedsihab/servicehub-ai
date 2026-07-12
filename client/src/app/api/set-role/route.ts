import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    // Get the current session — user must be signed in
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const { role } = await req.json();

    // Only allow setting "vendor" or "user" role — never "admin"
    if (!["user", "vendor"].includes(role)) {
      return NextResponse.json({ error: "Invalid role" }, { status: 400 });
    }

    // Use Better Auth admin plugin to set role server-side
    await auth.api.setRole({
      body: {
        userId: session.user.id,
        role,
      },
      headers: await headers(),
    });

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error("Set role error:", err);
    return NextResponse.json({ error: err.message || "Failed to set role" }, { status: 500 });
  }
}
