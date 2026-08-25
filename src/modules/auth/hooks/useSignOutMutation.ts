"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { signOut } from "@/lib/auth-client";

export function useSignOutMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      await signOut();
    },
    onSuccess: () => {
      queryClient.setQueryData(["auth", "session"], null);
      queryClient.invalidateQueries({ queryKey: ["auth", "session"] });
    },
  });
}
