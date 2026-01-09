export default function Filters({ setFilters }) {
  return (
    <div className="flex gap-4 mb-4">
      <select
        className="border p-2"
        onChange={e => setFilters(f => ({ ...f, status: e.target.value }))}
      >
        <option value="">Todos los estados</option>
        <option value="PENDING">Pendiente</option>
        <option value="DONE">Completado</option>
      </select>

      <select
        className="border p-2"
        onChange={e => setFilters(f => ({ ...f, priority: e.target.value }))}
      >
        <option value="">Todas las prioridades</option>
        <option value="LOW">Baja</option>
        <option value="MEDIUM">Media</option>
        <option value="HIGH">Alta</option>
      </select>
    </div>
  )
}
