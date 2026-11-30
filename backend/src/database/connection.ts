// ============================================================================
// SECTION: WORKER ENVIRONMENT BINDINGS & D1 DATABASE CONNECTION
// ============================================================================

export interface Env {
  // Cloudflare D1 Database Binding
  DB: D1Database;

  // Cloudflare R2 Storage Binding
  BUCKET: R2Bucket;

  // Variables & Secrets
  ENVIRONMENT?: string;
  FRONTEND_URL?: string;
  JWT_SECRET?: string;
}

export function getDatabase(env: Env): D1Database {
  if (!env.DB) {
    throw new Error("D1 Database binding 'DB' is unconfigured or unavailable.");
  }
  return env.DB;
}

export function getStorageBucket(env: Env): R2Bucket {
  if (!env.BUCKET) {
    throw new Error("R2 Bucket binding 'BUCKET' is unconfigured or unavailable.");
  }
  return env.BUCKET;
}
