import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { db } from "@/lib/db";
import { user } from "@/lib/schema";
import { eq, arrayContains, and } from "drizzle-orm";

export async function GET() {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const currentRoles = (session.user as any).roles || [];
    const isSuperAdmin = currentRoles.includes("super_admin");

    if (!isSuperAdmin) {
      return NextResponse.json({ error: "Forbidden: Super Admin access required" }, { status: 403 });
    }

    // Query pending faculty members
    const allUsers = await db.select().from(user);
    const pendingFaculty = allUsers.filter((u) => {
      const roles = Array.isArray(u.roles) ? u.roles : [];
      return roles.includes("faculty") && u.isApproved === false;
    });

    return NextResponse.json({ pendingFaculty });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Failed to fetch pending faculty approvals" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const currentRoles = (session.user as any).roles || [];
    const isSuperAdmin = currentRoles.includes("super_admin");

    if (!isSuperAdmin) {
      return NextResponse.json({ error: "Forbidden: Super Admin access required" }, { status: 403 });
    }

    const body = await req.json();
    const { userId, action } = body;

    if (!userId) {
      return NextResponse.json({ error: "Missing userId" }, { status: 400 });
    }

    if (action === "approve") {
      await db.update(user).set({ isApproved: true }).where(eq(user.id, userId));
      return NextResponse.json({ success: true, message: "Faculty member approved successfully!" });
    } else if (action === "reject") {
      // Remove faculty role or set isApproved false
      await db.update(user).set({ isApproved: false }).where(eq(user.id, userId));
      return NextResponse.json({ success: true, message: "Faculty member request declined." });
    } else {
      return NextResponse.json({ error: "Invalid action" }, { status: 400 });
    }
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Failed to process faculty approval action" },
      { status: 500 }
    );
  }
}
