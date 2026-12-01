import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // Not validated here: `prisma generate` runs without a database.
    url: process.env.DATABASE_URL ?? "",
  },
});
