import { enforceGoogleClick, markWrapped } from "@/lib/google-click";
import { handleTrackingClick } from "@/lib/tracking";

export const dynamic = "force-dynamic";

markWrapped("/s/:code");

async function respond(req: Request, code: string) {
  try {
    const transparent = await enforceGoogleClick(req, code, "smart");
    if (transparent) return transparent;
    return handleTrackingClick(req, code, "smart");
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (/Supabase is not connected|Set ADMIN_PASSWORD|Database is not ready/i.test(message)) {
      return Response.json({ error: "This tracker has no database connected yet." }, { status: 503, headers: { "cache-control": "no-store" } });
    }
    throw error;
  }
}

export async function GET(req: Request, context: { params: Promise<{ code: string }> }) {
  const { code } = await context.params;
  return respond(req, code);
}

export async function HEAD(req: Request, context: { params: Promise<{ code: string }> }) {
  const { code } = await context.params;
  return respond(req, code);
}
