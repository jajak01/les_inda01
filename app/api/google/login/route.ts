import { NextResponse } from "next/server"
import { createOAuthClient } from "@/lib/google"

export async function GET() {
  const oauth2Client = createOAuthClient()

  const scopes = [
    "https://www.googleapis.com/auth/calendar"
  ]

  const url = oauth2Client.generateAuthUrl({
    access_type: "offline",
    scope: scopes,
    prompt: "consent"
  })

  return NextResponse.redirect(url)
}