import { GET as authGET, POST as authPOST } from "@/lib/auth"
import { getRequestContext } from "@cloudflare/next-on-pages"
import type { NextRequest } from "next/server"

const AUTH_ENV_KEYS = [
  "AUTH_SECRET",
  "AUTH_GITHUB_ID",
  "AUTH_GITHUB_SECRET",
  "AUTH_GOOGLE_ID",
  "AUTH_GOOGLE_SECRET",
]

function syncAuthEnv() {
  try {
    const env = getRequestContext().env as unknown as Record<string, unknown>
    for (const key of AUTH_ENV_KEYS) {
      const value = env[key]
      if (typeof value === "string" && value.length > 0) {
        process.env[key] = value
      }
    }
  } catch {
    // Not in a Cloudflare request context.
  }
}

export async function GET(request: NextRequest) {
  syncAuthEnv()
  return authGET(request)
}

export async function POST(request: NextRequest) {
  syncAuthEnv()
  return authPOST(request)
}

export const runtime = 'edge'