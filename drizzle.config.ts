import { defineConfig } from "drizzle-kit";

const databaseUrl="postgresql://neondb_owner:npg_kGwoKF5CU4uc@ep-little-voice-begldaf2-pooler.c-9.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require"

// if (!databaseUrl) {
//   throw new Error("Set DATABASE_URL before running Drizzle migrations.");
// }

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: databaseUrl,
  },
});
