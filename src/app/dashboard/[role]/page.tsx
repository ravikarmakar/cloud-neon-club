"use client";

import { use } from "react";
import DynamicRoleDashboardView from "@/modules/dashboard/components/DynamicRoleDashboardView";

export default function DynamicRolePage({ params }: { params: Promise<{ role: string }> }) {
  const resolvedParams = use(params);
  return <DynamicRoleDashboardView roleSlug={resolvedParams.role} />;
}
