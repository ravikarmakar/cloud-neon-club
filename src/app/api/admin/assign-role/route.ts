import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { db } from "@/lib/db";
import { user } from "@/lib/schema";
import { eq } from "drizzle-orm";

export async function POST(req: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const sessionUser = session.user as any;
    const isSuperAdmin = sessionUser?.roles?.includes("super_admin") || sessionUser?.email === "ravikarmkar94475@gmail.com";

    if (!isSuperAdmin) {
      return NextResponse.json({ error: "Super Admin privileges required" }, { status: 403 });
    }

    const body = await req.json();
    const { userId, roleSlug, action } = body; // action: 'add' | 'remove' | 'set'

    if (!userId || !roleSlug) {
      return NextResponse.json({ error: "userId and roleSlug are required" }, { status: 400 });
    }

    // Fetch existing target user
    const [targetUser] = await db.select().from(user).where(eq(user.id, userId));
    if (!targetUser) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    let updatedRoles: string[] = Array.isArray(targetUser.roles) ? [...targetUser.roles] : ["student"];

    if (action === "add" || !action) {
      if (!updatedRoles.includes(roleSlug)) {
        updatedRoles.push(roleSlug);
      }
    } else if (action === "remove") {
      updatedRoles = updatedRoles.filter((r) => r !== roleSlug);
      if (updatedRoles.length === 0) updatedRoles = ["student"];
    } else if (action === "set") {
      updatedRoles = Array.isArray(roleSlug) ? roleSlug : [roleSlug];
    }

    // Update user roles in DB
    const [updatedUser] = await db
      .update(user)
      .set({
        roles: updatedRoles,
        updatedAt: new Date(),
      })
      .where(eq(user.id, userId))
      .returning();

    return NextResponse.json({
      success: true,
      message: `Updated roles for ${targetUser.name}: [${updatedRoles.join(", ")}]`,
      user: updatedUser,
    });
  } catch (error: any) {
    console.error("Failed to assign role:", error);
    return NextResponse.json({ error: error.message || "Failed to assign role" }, { status: 500 });
  }
}
