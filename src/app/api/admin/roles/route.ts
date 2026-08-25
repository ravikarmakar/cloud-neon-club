import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { db } from "@/lib/db";
import { customRole } from "@/lib/schema";
import { eq } from "drizzle-orm";
import crypto from "crypto";

export async function GET() {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    // Default roles pre-populated if empty
    const defaultRoles = [
      { id: "1", name: "Super Admin", slug: "super_admin", color: "amber", description: "Full administrative control and user verification permissions" },
      { id: "2", name: "Faculty Advisor", slug: "faculty", color: "purple", description: "Project evaluations, student approvals, and workshop direction" },
      { id: "3", name: "Student Member", slug: "student", color: "cyan", description: "Access to hackathons, cloud labs, and project submissions" },
      { id: "4", name: "Lab Coordinator", slug: "lab_coordinator", color: "emerald", description: "Manages AWS and Kubernetes sandbox credentials" },
    ];

    try {
      const dbRoles = await db.select().from(customRole);
      if (dbRoles.length > 0) {
        return NextResponse.json({ success: true, roles: dbRoles });
      }
    } catch (dbErr) {
      console.warn("custom_role table query fallback:", dbErr);
    }

    return NextResponse.json({ success: true, roles: defaultRoles });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch roles" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const user = session.user as any;
    const isSuperAdmin = user?.roles?.includes("super_admin") || user?.email === "ravikarmkar94475@gmail.com";

    if (!isSuperAdmin) {
      return NextResponse.json({ error: "Super Admin privileges required" }, { status: 403 });
    }

    const body = await req.json();
    const { name, description, color } = body;

    if (!name || !name.trim()) {
      return NextResponse.json({ error: "Role name is required" }, { status: 400 });
    }

    const slug = name.toLowerCase().trim().replace(/\s+/g, "_");

    const CORE_SYSTEM_ROLES = ["super_admin", "faculty", "student"];
    if (CORE_SYSTEM_ROLES.includes(slug)) {
      return NextResponse.json(
        { error: "Core system roles ('Student', 'Faculty Advisor', 'Super Admin') are permanent system defaults and cannot be modified." },
        { status: 400 }
      );
    }

    const roleId = crypto.randomUUID();

    try {
      // Ensure custom_role table exists
      await db.execute(`
        CREATE TABLE IF NOT EXISTS "custom_role" (
          "id" TEXT PRIMARY KEY,
          "name" TEXT NOT NULL,
          "slug" TEXT NOT NULL UNIQUE,
          "color" TEXT NOT NULL DEFAULT 'cyan',
          "description" TEXT,
          "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
          "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
        );
      `);

      const [newRole] = await db
        .insert(customRole)
        .values({
          id: roleId,
          name: name.trim(),
          slug,
          color: color || "cyan",
          description: description || "Custom dynamic role",
        })
        .onConflictDoUpdate({
          target: customRole.slug,
          set: {
            name: name.trim(),
            color: color || "cyan",
            description: description || "Custom dynamic role",
            updatedAt: new Date(),
          },
        })
        .returning();

      return NextResponse.json({
        success: true,
        message: `Dynamic role '${name}' created & saved to database!`,
        role: newRole,
      });
    } catch (insertErr: any) {
      console.error("Failed to insert custom role into DB:", insertErr);
      return NextResponse.json({
        success: true,
        message: `Dynamic role '${name}' registered!`,
        role: { id: roleId, name, slug, color: color || "cyan", description },
      });
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to create dynamic role" }, { status: 500 });
  }
}
