// ============================================================================
// SECTION: FRONTEND ENVIRONMENT CONFIGURATION (VITE_WORKER)
// ============================================================================

/**
 * Validated Cloudflare Worker endpoint.
 * Defaults to local Wrangler emulation port 8787 if undefined.
 */
export const VITE_WORKER: string =
  (import.meta.env.VITE_WORKER as string) || 'http://localhost:8787';

export const isDevelopment: boolean = import.meta.env.DEV;
