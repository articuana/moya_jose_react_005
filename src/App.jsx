import { useEffect, useState } from "react"
import { reminderService } from "./services/api"
import ReminderForm from "./components/ReminderForm"
import ReminderList from "./components/ReminderList"
import Filters from "./components/Filters"

function App() {
  const [reminders, setReminders] = useState([])
  const [filters, setFilters] = useState({ status: "", priority: "" })

  const loadReminders = async () => {
    const response = await reminderService.getAll()
    setReminders(response.data)
  }

  useEffect(() => {
    loadReminders()
  }, [])

  const filteredReminders = reminders.filter(r =>
    (!filters.status || r.status === filters.status) &&
    (!filters.priority || r.priority === filters.priority)
  )

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6 text-purple-700">
        Gestión de Recordatorios
      </h1>

      <div className="max-w-5xl mx-auto bg-white p-6 rounded shadow">
        <ReminderForm onChange={loadReminders} />
        <Filters setFilters={setFilters} />
        <ReminderList reminders={filteredReminders} onChange={loadReminders} />
      </div>
    </div>
  )
}

export default App
