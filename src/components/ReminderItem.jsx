import { reminderService } from "../services/api"

export default function ReminderItem({ reminder, onChange }) {
  return (
    <tr className="border-t text-center">
      <td>{reminder.title}</td>
      <td>{reminder.description}</td>
      <td>{reminder.due_at?.replace("T", " ")}</td>
      <td className="font-bold">{reminder.priority}</td>
      <td>{reminder.status}</td>

      <td className="flex gap-2 justify-center p-2">
        <button
          className="text-green-600"
          onClick={async () => {
            await reminderService.update(reminder.id, {
              ...reminder,
              status: "DONE",
            })
            onChange()
          }}
        >
          ✔
        </button>

        <button
          className="text-red-600"
          onClick={async () => {
            await reminderService.delete(reminder.id)
            onChange()
          }}
        >
          ✖
        </button>
      </td>
    </tr>
  )
}

