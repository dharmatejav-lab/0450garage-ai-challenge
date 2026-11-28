import { config, handle } from "../lib/advisor.js";

export function GET(request) {
  return handle(request, config);
}
