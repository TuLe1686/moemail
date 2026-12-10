import { GET as authGET, POST as authPOST, getAuthEnv, setAuthRuntimeEnv } from "@/lib/auth"
import { getRequestContext } from "@cloudflare/next-on-pages"
import type { NextRequest } from "next/server"

function syncAuthEnv() {
  try {
    setAuthRuntimeEnv(getRequestContext().env as unknown as Record<string, unknown>)
  } catch {
    // Not in a Cloudflare request context.
  }
}

export async function GET(request: NextRequest) {
  syncAuthEnv()
  if (request.nextUrl.searchParams.get("debug") === "auth-env") {
    const secret = getAuthEnv("AUTH_SECRET")
    return Response.json({ secretLength: secret?.length ?? 0 })
  }
  return authGET(request)
}

export async function POST(request: NextRequest) {
  syncAuthEnv()
  return authPOST(request)
}

export const runtime = 'edge'