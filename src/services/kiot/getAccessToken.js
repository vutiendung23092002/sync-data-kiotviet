import { sql } from "../../core/supabase-client.js";
import { env } from "../../config/env.js";

export async function getAccessTokenEnvCloud() {
  const app_id = env.KIOT.KIOTVIET_CLIENT_ID;

  const rows = await sql`
    SELECT *
    FROM kiot_legiahan.token
    WHERE app_id = ${app_id}
    LIMIT 1
  `;

  await sql.end(); 

  return rows[0]?.access_token ?? null;
}