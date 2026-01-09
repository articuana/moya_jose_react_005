import { useState } from "react"
import { reminderService } from "../services/api"

export default function ReminderForm({ onChange }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    due_at: "",
    priority: "LOW",
    status: "PENDING",
  })

const handleSubmit = async (e) => {
  e.preventDefault()

  try {
    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      due_at: form.due_at + ":00",
      priority: form.priority,
      status: "PENDING", // FORZADO
    }

    await reminderService.create(payload)

    setForm({
      title: "",
      description: "",
      due_at: "",
      priority: "LOW",
      status: "PENDING",
    })

    onChange()

  } catch (error) {
    console.error(
      "Error al crear recordatorio:",
      error.response?.data || error
    )
    alert("La API rechazó el recordatorio (403)")
  }
}

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-4 gap-4 mb-6">
      <input
        className="border p-2"
        placeholder="Título"
        value={form.title}
        onChange={e => setForm({ ...form, title: e.target.value })}
        required
      />

      <input
        className="border p-2"
        placeholder="Descripción"
        value={form.description}
        onChange={e => setForm({ ...form, description: e.target.value })}
      />

      <input
        type="datetime-local"
        className="border p-2"
        value={form.due_at}
        onChange={e => setForm({ ...form, due_at: e.target.value })}
        required
      />

      <select
        className="border p-2"
        value={form.priority}
        onChange={e => setForm({ ...form, priority: e.target.value })}
      >
        <option value="LOW">Baja</option>
        <option value="MEDIUM">Media</option>
        <option value="HIGH">Alta</option>
      </select>

      <button
        type="submit"
        className="col-span-4 bg-purple-600 text-white py-2 rounded"
      >
        + Nuevo Recordatorio
      </button>
    </form>
  )
}
