import { supabase } from "@/lib/supabase"

export async function GET() {
  const { data, error } = await supabase
    .from("schedules")
    .select("*, students(name)")
    .order("date", { ascending: false })

  if (error) {
    return Response.json({ error }, { status: 500 })
  }

  return Response.json(data)
}