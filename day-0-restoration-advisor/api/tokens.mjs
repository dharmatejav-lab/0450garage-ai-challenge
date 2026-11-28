// Loads the shared logic lazily so a load failure comes back as a readable
// JSON error instead of Vercel's plain-text FUNCTION_INVOCATION_FAILED page.
export async function POST(request) {
  let lib;
  try {
    lib = await import("../lib/advisor.mjs");
  } catch (err) {
    console.error(err);
    return Response.json({ error: "Server failed to start: " + String(err?.message || err) }, { status: 500 });
  }
  return lib.handle(request, lib.countTokens);
}
