"use client"

import { useEffect, useState } from "react"

export default function SchedulePage() {
  // -------------------------
  // STATE
  // -------------------------
  const [students, setStudents] = useState<any[]>([])
  const [schedules, setSchedules] = useState<any[]>([])

  const [studentId, setStudentId] = useState("")
  const [date, setDate] = useState("")
  const [startTime, setStartTime] = useState("")
  const [endTime, setEndTime] = useState("")

  // -------------------------
  // FETCH DATA
  // -------------------------
  useEffect(() => {
    fetchStudents()
    fetchSchedules()
  }, [])

  const fetchStudents = async () => {
    const res = await fetch("/api/students/list")
    const data = await res.json()
    setStudents(data)
  }

  const fetchSchedules = async () => {
    const res = await fetch("/api/schedule/list")
    const data = await res.json()
    setSchedules(data)
  }

  // -------------------------
  // SUBMIT
  // -------------------------
  const handleSubmit = async () => {
    if (!studentId || !date || !startTime || !endTime) {
      alert("Please complete all fields")
      return
    }

    const res = await fetch("/api/schedule", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        student_id: studentId,
        date,
        start_time: startTime,
        end_time: endTime
      })
    })

    const data = await res.json()

    if (!res.ok) {
      alert(data.error || "Something failed")
      return
    }

    alert("Schedule created successfully")

    setStudentId("")
    setDate("")
    setStartTime("")
    setEndTime("")

    fetchSchedules()
  }

  // -------------------------
  // RENDER
  // -------------------------
  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">

      <h1 className="text-2xl font-bold">Create Schedule</h1>

      {/* FORM */}
      <div className="space-y-3 border p-4 rounded-xl shadow">

        <select
          className="border p-2 w-full"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
        >
          <option value="">Select Student</option>
          {students.map((s: any) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>

        <input
          type="date"
          className="border p-2 w-full"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <input
          type="time"
          className="border p-2 w-full"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
        />

        <input
          type="time"
          className="border p-2 w-full"
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          className="bg-black text-white px-4 py-2 rounded-xl"
        >
          Create Schedule
        </button>
      </div>

      {/* LIST */}
      <h2 className="text-xl font-semibold">All Schedules</h2>

      <div className="space-y-3">
        {schedules.map((s: any) => (
          <div key={s.id} className="border p-4 rounded-xl shadow">
            <div className="font-semibold">{s.students?.name}</div>
            <div>{s.date}</div>
            <div>{s.start_time} - {s.end_time}</div>
            <div>Status: {s.status}</div>
          </div>
        ))}
      </div>

    </div>
  )
}