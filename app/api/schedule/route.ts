import { supabase } from "@/lib/supabase"

export async function POST(req: Request) {
  try {
    const body = await req.json()

    // Basic validation
    if (!body.student_id || !body.date || !body.start_time || !body.end_time) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 }
      )
    }

    const { data, error } = await supabase
      .from("schedules")
      .insert({
        student_id: body.student_id,
        date: body.date,
        start_time: body.start_time,
        end_time: body.end_time,
        status: "scheduled"
      })
      .select()
      .single()

    if (error) {
      console.error("Insert error:", error)
      return Response.json({ error }, { status: 500 })
    }

    return Response.json({ success: true, schedule: data })

  } catch (err) {
    console.error("Unexpected error:", err)
    return Response.json({ error: "Server error" }, { status: 500 })
  }
}