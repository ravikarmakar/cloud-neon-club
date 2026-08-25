import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "./db";
import * as schema from "./schema";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: {
      user: schema.user,
      session: schema.session,
      account: schema.account,
      verification: schema.verification,
    },
  }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },
  user: {
    additionalFields: {
      roles: {
        type: "string[]",
        defaultValue: ["student"],
        required: false,
      },
      department: {
        type: "string",
        defaultValue: "Master of Computer Applications",
        required: false,
      },
      year: {
        type: "string",
        defaultValue: "1st Year",
        required: false,
      },
      semester: {
        type: "string",
        defaultValue: "Sem-1",
        required: false,
      },
      registrationId: {
        type: "string",
        required: false,
      },
      isApproved: {
        type: "boolean",
        defaultValue: true,
        required: false,
      },
    },
  },
});
