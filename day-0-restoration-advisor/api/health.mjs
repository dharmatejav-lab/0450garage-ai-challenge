// Diagnostics with no imports: if this works but the others fail, the problem
// is loading lib/advisor.js or its dependencies.
export async function GET() {
  const out = { ok: true, node: process.version, hasApiKey: Boolean(process.env.ANTHROPIC_API_KEY) };
  try {
    await import("../lib/advisor.mjs");
    out.advisorLoads = true;
  } catch (err) {
    out.advisorLoads = false;
    out.loadError = String(err?.stack || err).split("\n").slice(0, 4).join("\n");
  }
  return Response.json(out);
}
