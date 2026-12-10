import { getRequestContext } from "@cloudflare/next-on-pages"

export const runtime = "edge"

export async function GET() {
  const env = getRequestContext().env as unknown as Record<string, unknown>
  return Response.json({
    processAuth: process.env.AUTH_SECRET ? "set" : "missing",
    contextAuth: typeof env.AUTH_SECRET === "string" && env.AUTH_SECRET ? "set" : "missing",
    contextKeys: Object.keys(env).sort(),
    processAuthKeys: Object.keys(process.env).filter((key) => key.startsWith("AUTH_")).sort(),
  })
}
