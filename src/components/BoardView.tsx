import { CATEGORIES, type CategoryType, type Todo } from '../types';
import TodoItem from './TodoItem';

interface Props {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function BoardView({ todos, onToggle, onDelete }: Props) {
  const columns = (Object.entries(CATEGORIES) as [CategoryType, typeof CATEGORIES[CategoryType]][])
    .map(([type, cat]) => ({
      type,
      cat,
      items: todos.filter(t => t.category === type),
    }))
    .filter(col => col.items.length > 0);

  if (columns.length === 0) {
    return (
      <div className="todo-list-empty">
        <p className="empty-icon">📝</p>
        <p className="empty-text">할 일이 없습니다</p>
        <p className="empty-subtitle">위에서 새로운 할 일을 추가해보세요!</p>
      </div>
    );
  }

  return (
    <div className="board-view">
      {columns.map(({ type, cat, items }) => (
        <div key={type} className="board-column" style={{ borderTopColor: cat.color }}>
          <div className="board-column-header">
            <span>{cat.icon} {cat.label}</span>
            <span className="board-column-count">{items.length}</span>
          </div>
          <div className="board-column-body">
            {items.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={onToggle}
                onDelete={onDelete}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
