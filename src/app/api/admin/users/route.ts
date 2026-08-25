import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { db } from "@/lib/db";
import { user } from "@/lib/schema";
import { eq } from "drizzle-orm";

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

    const allUsers = await db.select().from(user);

    const facultyList = allUsers.filter((u) => {
      const roles = Array.isArray(u.roles) ? u.roles : [];
      return roles.includes("faculty");
    });

    const studentList = allUsers.filter((u) => {
      const roles = Array.isArray(u.roles) ? u.roles : [];
      return roles.includes("student");
    });

    return NextResponse.json({ facultyList, studentList, total: allUsers.length });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Failed to fetch user directory" },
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
      return NextResponse.json({ success: true, message: "Faculty verified and approved successfully!" });
    } else if (action === "revoke") {
      await db.update(user).set({ isApproved: false }).where(eq(user.id, userId));
      return NextResponse.json({ success: true, message: "Faculty approval status set to pending." });
    } else {
      return NextResponse.json({ error: "Invalid action" }, { status: 400 });
    }
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Failed to process action" },
      { status: 500 }
    );
  }
}
