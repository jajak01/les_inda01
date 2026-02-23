"use client"

import { useState } from "react"

export default function StudentsPage() {
  const [name, setName] = useState("")

  async function handleSubmit(e: any) {
    e.preventDefault()

    await fetch("/api/students", {
      method: "POST",
      body: JSON.stringify({ name }),
    })

    setName("")
    alert("Student added")
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Students</h2>

      <form onSubmit={handleSubmit} className="space-x-3">
        <input
          className="border p-2"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Student name"
        />
        <button className="bg-blue-600 text-white px-4 py-2">
          Add
        </button>
      </form>
    </div>
  )
}