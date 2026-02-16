import { useMemo } from 'react';
import { CATEGORIES, type CategoryType, type Todo } from '../types';

interface Props {
  todos: Todo[];
  onSelectCategory: (category: CategoryType | 'all') => void;
}

export default function CategorySummary({ todos, onSelectCategory }: Props) {
  const stats = useMemo(() => {
    const entries = Object.entries(CATEGORIES) as [CategoryType, typeof CATEGORIES[CategoryType]][];
    return entries.map(([type, cat]) => {
      const catTodos = todos.filter(t => t.category === type);
      const total = catTodos.length;
      const completed = catTodos.filter(t => t.completed).length;
      return { type, cat, total, completed };
    }).filter(s => s.total > 0);
  }, [todos]);

  if (stats.length === 0) {
    return <p className="sidebar-empty">아직 할 일이 없습니다</p>;
  }

  return (
    <div className="category-summary">
      {stats.map(({ type, cat, total, completed }) => (
        <div
          key={type}
          className="category-summary-card"
          onClick={() => onSelectCategory(type)}
        >
          <div className="category-summary-header">
            <span className="category-summary-icon">{cat.icon}</span>
            <span className="category-summary-label">{cat.label}</span>
            <span className="category-summary-stats">{completed}/{total}</span>
          </div>
          <div className="category-summary-progress-bg">
            <div
              className="category-summary-progress-bar"
              style={{
                width: total > 0 ? `${(completed / total) * 100}%` : '0%',
                backgroundColor: cat.color,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
