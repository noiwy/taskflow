export default function TaskToolbar({
  search,
  statusFilter,
  priorityFilter,
  onSearchChange,
  onStatusFilterChange,
  onPriorityFilterChange,
  onResetFilters,
}) {
  return (
    <div className="toolbar">
      <input
        type="search"
        placeholder="Поиск по названию или проекту..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />

      <select
        aria-label="Фильтр по статусу"
        value={statusFilter}
        onChange={(event) => onStatusFilterChange(event.target.value)}
      >
        <option value="Все">Все статусы</option>
        <option value="Нужно сделать">Нужно сделать</option>
        <option value="В работе">В работе</option>
        <option value="Готово">Готово</option>
      </select>

      <select
        aria-label="Фильтр по приоритету"
        value={priorityFilter}
        onChange={(event) => onPriorityFilterChange(event.target.value)}
      >
        <option value="Все">Все приоритеты</option>
        <option value="Низкий">Низкий</option>
        <option value="Средний">Средний</option>
        <option value="Высокий">Высокий</option>
      </select>

      <button className="ghostButton" type="button" onClick={onResetFilters}>
        Сбросить
      </button>
    </div>
  );
}
