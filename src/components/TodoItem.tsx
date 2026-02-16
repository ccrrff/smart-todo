import type { Todo } from '../types';
import { CATEGORIES } from '../types';
import CategoryBadge from './CategoryBadge';
import DateBadge from './DateBadge';

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

function formatTimestamp(date: Date): string {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${month}/${day} ${hours}:${minutes}`;
}

function formatDuration(startDate: Date, endDate: Date): string {
  const diffMs = endDate.getTime() - startDate.getTime();
  const diffMinutes = Math.floor(diffMs / 60000);

  if (diffMinutes < 60) {
    return `${diffMinutes}분`;
  }

  const hours = Math.floor(diffMinutes / 60);
  const minutes = diffMinutes % 60;

  if (hours < 24) {
    return minutes > 0 ? `${hours}시간 ${minutes}분` : `${hours}시간`;
  }

  const days = Math.floor(hours / 24);
  const remainingHours = hours % 24;
  return remainingHours > 0 ? `${days}일 ${remainingHours}시간` : `${days}일`;
}

export default function TodoItem({ todo, onToggle, onDelete }: Props) {
  return (
    <div
      className={`todo-item ${todo.completed ? 'completed' : ''}`}
      style={{ borderLeft: `4px solid ${CATEGORIES[todo.category].color}` }}
    >
      <label className="todo-checkbox">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span className="checkmark" />
      </label>

      <div className="todo-content">
        <span className={`todo-text ${todo.completed ? 'completed' : ''}`}>
          {todo.text}
        </span>
        <div className="todo-info">
          <span className="todo-info-item">
            등록: {formatTimestamp(todo.createdAt)}
          </span>
          {todo.completed && todo.completedAt && (
            <span className="todo-info-item">
              완료: {formatTimestamp(todo.completedAt)} (소요: {formatDuration(todo.createdAt, todo.completedAt)})
            </span>
          )}
        </div>
      </div>

      {todo.dueDate && <DateBadge dueDate={new Date(todo.dueDate)} />}
      <CategoryBadge category={todo.category} />
      <button className="todo-delete-btn" onClick={() => onDelete(todo.id)}>
        &times;
      </button>
    </div>
  );
}
