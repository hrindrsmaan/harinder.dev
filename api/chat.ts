// Vercel Function behind same-origin /api/chat. Forwards the Ask AI request
// to DeepSeek with DEEPSEEK_API_KEY added server-side and streams the reply
// back. The browser never sees the key.

const UPSTREAM = "https://api.deepseek.com/chat/completions";
const MAX_BODY_BYTES = 32 * 1024;

// Best-effort per-client limit (6 requests/minute). State lives per function
// instance, so this is a speed bump, not a hard cap: pair it with a Vercel
// Firewall rate-limit rule on /api/chat for a real one.
const WINDOW_MS = 60_000;
const LIMIT = 6;
const hits = new Map<string, number[]>();

function rateLimited(client: string): boolean {
  const now = Date.now();
  const recent = (hits.get(client) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(client, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

function error(status: number, message: string): Response {
  return Response.json({ error: message }, { status });
}

export async function POST(request: Request): Promise<Response> {
  const key = process.env.DEEPSEEK_API_KEY;
  if (!key) return error(503, "Assistant not configured");

  const client =
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  if (rateLimited(client)) return error(429, "Too many requests");

  const body = await request.text();
  if (new TextEncoder().encode(body).length > MAX_BODY_BYTES) {
    return error(413, "Request too large");
  }

  const upstream = await fetch(UPSTREAM, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body,
    signal: request.signal,
  });

  return new Response(upstream.body, {
    status: upstream.status,
    headers: {
      "Content-Type":
        upstream.headers.get("content-type") ?? "text/event-stream",
      "Cache-Control": "no-store",
    },
  });
}

export function GET(): Response {
  return error(405, "Method not allowed");
}
