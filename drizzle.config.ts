import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";

config({
  path: `.env.${process.env.NODE_ENV || "local"}`,
});

export default defineConfig({
  schema: "./db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
  strict: false,
  verbose: true,
  introspect: {
    casing: "camel",
  },
});
