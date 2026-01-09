import ReminderItem from "./ReminderItem"

export default function ReminderList({ reminders, onChange }) {
  return (
    <table className="w-full border">
      <thead className="bg-gray-200">
        <tr>
          <th className="p-2">Título</th>
          <th>Descripción</th>
          <th>Vencimiento</th>
          <th>Prioridad</th>
          <th>Estado</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {reminders.map(r => (
          <ReminderItem key={r.id} reminder={r} onChange={onChange} />
        ))}
      </tbody>
    </table>
  )
}
