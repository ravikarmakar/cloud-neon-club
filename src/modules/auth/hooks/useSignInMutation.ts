"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { signIn } from "@/lib/auth-client";

export function useSignInMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ email, password }: { email: string; password: string }) => {
      const res = await signIn.email({
        email: email.trim(),
        password,
        callbackURL: "/dashboard",
      });

      if (res.error) {
        throw new Error(res.error.message || "Invalid credentials");
      }
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["auth", "session"] });
    },
  });
}
