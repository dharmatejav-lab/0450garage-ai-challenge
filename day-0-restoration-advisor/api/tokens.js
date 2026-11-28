import { countTokens, handle } from "../lib/advisor.js";

export function POST(request) {
  return handle(request, countTokens);
}
