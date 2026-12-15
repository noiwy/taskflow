import { Link } from 'react-router-dom';

const statusClassMap = {
  'Нужно сделать': 'statusTodo',
  'В работе': 'statusProgress',
  Готово: 'statusDone',
};

const priorityClassMap = {
  Низкий: 'priorityLow',
  Средний: 'priorityMedium',
  Высокий: 'priorityHigh',
};

export default function TaskCard({
  task,
  onEdit,
  onDelete,
  onStatusChange,
}) {
  const statusClass = statusClassMap[task.status] || '';
  const priorityClass = priorityClassMap[task.priority] || '';

  return (
    <article className="taskCard">
      <div className="taskMain">
        <div className="taskHeader">
          <h3>{task.title}</h3>
          <span className="taskProject">{task.project}</span>
        </div>

        {task.description && (
          <p className="taskDescription">{task.description}</p>
        )}

        <div className="taskMeta">
          <span className={`badge ${statusClass}`}>{task.status}</span>
          <span className={`badge ${priorityClass}`}>{task.priority}</span>
          <span className="taskDue">Срок: {task.dueDate || 'Не указан'}</span>
        </div>
      </div>

      <div className="taskActions">
        <Link className="taskActionLink" to={`/tasks/${task.id}`}>
          Открыть
        </Link>

        {onStatusChange && task.status !== 'В работе' && (
          <button
            type="button"
            onClick={() => onStatusChange(task.id, 'В работе')}
          >
            В работу
          </button>
        )}

        {onStatusChange && task.status !== 'Готово' && (
          <button
            type="button"
            onClick={() => onStatusChange(task.id, 'Готово')}
          >
            Готово
          </button>
        )}

        {onEdit && (
          <button type="button" onClick={() => onEdit(task)}>
            Изменить
          </button>
        )}

        {onDelete && (
          <button
            className="dangerAction"
            type="button"
            onClick={() => onDelete(task.id)}
          >
            Удалить
          </button>
        )}
      </div>
    </article>
  );
}
