import { auth } from "@/lib/auth";
import { db } from "@/lib/mongo";
import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const { role } = await req.json();

    // Security: only allow self-service assignment of user or vendor.
    if (!["user", "vendor"].includes(role)) {
      return NextResponse.json({ error: "Invalid role" }, { status: 400 });
    }

    // Direct MongoDB update — bypasses Better Auth admin plugin restriction.
    // Better Auth MongoDB adapter stores users with a string "id" field.
    const result = await db.collection("user").updateOne(
      { id: session.user.id },
      { $set: { role } }
    );

    if (result.matchedCount === 0) {
      // Fallback: try with _id in case the adapter stores it differently
      await db.collection("user").updateOne(
        { email: session.user.email },
        { $set: { role } }
      );
    }

    return NextResponse.json({ success: true, role });
  } catch (err: any) {
    console.error("Set role error:", err);
    return NextResponse.json({ error: err.message || "Failed to set role" }, { status: 500 });
  }
}
