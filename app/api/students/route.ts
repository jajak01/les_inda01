import { NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"

export async function POST(req: Request) {
  const body = await req.json()

  await supabase.from("students").insert({
    name: body.name
  })

  return NextResponse.json({ success: true })
}