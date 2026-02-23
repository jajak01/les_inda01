"use client"

import { useEffect, useState } from "react"

export default function DashboardPage() {
  const [studentsCount, setStudentsCount] = useState(0)
  const [scheduleCount, setScheduleCount] = useState(0)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    const studentsRes = await fetch("/api/students/list")
    const students = await studentsRes.json()

    const scheduleRes = await fetch("/api/schedule/list")
    const schedules = await scheduleRes.json()

    setStudentsCount(students.length)
    setScheduleCount(schedules.length)
  }

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">

      <h1 className="text-3xl font-bold">Dashboard</h1>

      <div className="grid grid-cols-2 gap-6">

        <div className="border p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold">Total Students</h2>
          <p className="text-3xl mt-2">{studentsCount}</p>
        </div>

        <div className="border p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold">Total Schedules</h2>
          <p className="text-3xl mt-2">{scheduleCount}</p>
        </div>

      </div>

    </div>
  )
}