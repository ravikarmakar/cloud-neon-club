"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { signUp } from "@/lib/auth-client";

export interface SignUpParams {
  email: string;
  password: string;
  name: string;
  roles: string[];
  department: string;
  year: string;
  semester: string;
  registrationId: string;
  isApproved?: boolean;
}

export function useSignUpMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: SignUpParams) => {
      const res = await signUp.email({
        email: params.email.trim(),
        password: params.password,
        name: params.name,
        roles: params.roles,
        department: params.department,
        year: params.year,
        semester: params.semester,
        registrationId: params.registrationId,
        isApproved: params.isApproved ?? true,
        callbackURL: "/dashboard",
      } as any);

      if (res?.error) {
        throw new Error(res.error.message || "Registration failed");
      }
      return res?.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["auth", "session"] });
    },
  });
}
