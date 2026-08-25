import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { db } from "@/lib/db";
import { user } from "@/lib/schema";
import { eq } from "drizzle-orm";

export async function PUT(req: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { name, department, year, semester, registrationId, image } = body;

    const updateData: Record<string, any> = {
      updatedAt: new Date(),
    };

    if (typeof name === "string" && name.trim()) updateData.name = name.trim();
    if (typeof department === "string") updateData.department = department;
    if (typeof year === "string") updateData.year = year;
    if (typeof semester === "string") updateData.semester = semester;
    if (typeof registrationId === "string") updateData.registrationId = registrationId;
    if (typeof image === "string") updateData.image = image;

    await db.update(user).set(updateData).where(eq(user.id, session.user.id));

    return NextResponse.json({ success: true, message: "Profile updated successfully" });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Failed to update profile" },
      { status: 500 }
    );
  }
}
