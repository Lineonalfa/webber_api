// ============================================================================
// SECTION: CLOUDFLARE WORKER ROOT ENTRY POINT
// ============================================================================

import { Env } from "../src/database/connection";
import { handleRequest } from "./app";

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    return handleRequest(request, env, ctx);
  }
};
