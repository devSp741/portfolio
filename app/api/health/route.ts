import { NextResponse } from "next/server";
import { pingSupabaseDatabase } from "../../../lib/supabase-rest";

export const dynamic = "force-dynamic";

/**
 * Health check & Supabase keep-alive endpoint.
 * Triggered daily by Vercel Cron and periodically by GitHub Actions so Free Tier Supabase never auto-pauses.
 */
export async function GET() {
  const result = await pingSupabaseDatabase();
  const checkedAt = new Date().toISOString();

  if (result.configured && !result.reachable) {
    return NextResponse.json(
      {
        ok: false,
        database: result.status,
        latencyMs: result.latencyMs,
        error: result.error,
        checkedAt,
      },
      { status: 503 }
    );
  }

  return NextResponse.json({
    ok: true,
    database: result.status,
    latencyMs: result.latencyMs,
    checkedAt,
  });
}

