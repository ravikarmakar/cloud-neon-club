"use client";

import { useQuery } from "@tanstack/react-query";
import { getSession } from "@/lib/auth-client";

export function useAuthSession() {
  return useQuery({
    queryKey: ["auth", "session"],
    queryFn: async () => {
      const res = await getSession();
      if (res.error) throw new Error(res.error.message || "Failed to fetch session");
      return res.data;
    },
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
}
