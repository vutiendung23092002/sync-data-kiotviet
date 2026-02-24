import postgres from "postgres";
import { env } from "../config/env.js";

export const sql = postgres(env.SUPABASE.DATABASE_URL, {
  ssl: "require",
});