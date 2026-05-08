// lib/db.ts
import { Client } from "@vercel/postgres";

// Use the default client
const client = new Client();

export async function query<T = any>(sql: string, params?: any[]): Promise<T[]> {
  const result = await client.sql(sql, ...(params || []));
  return result.rows as T[];
}

export default client;
