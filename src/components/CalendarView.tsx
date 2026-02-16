import { useMemo } from 'react';
import type { Todo } from '../types';
import { CATEGORIES } from '../types';
import { isSameDay } from '../utils/dateParser';

interface Props {
  todos: Todo[];
  selectedDate: Date | null;
  onSelectDate: (date: Date | null) => void;
  currentMonth: Date;
  onMonthChange: (date: Date) => void;
}

const DAY_LABELS = ['일', '월', '화', '수', '목', '금', '토'];

export default function CalendarView({
  todos,
  selectedDate,
  onSelectDate,
  currentMonth,
  onMonthChange,
}: Props) {
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const calendarDays = useMemo(() => {
    const firstDay = new Date(year, month, 1);
    const startDayOfWeek = firstDay.getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const days: Date[] = [];

    // 이전 달 마지막 며칠
    for (let i = startDayOfWeek - 1; i >= 0; i--) {
      days.push(new Date(year, month - 1, daysInPrevMonth - i));
    }

    // 현재 달
    for (let d = 1; d <= daysInMonth; d++) {
      days.push(new Date(year, month, d));
    }

    // 다음 달 처음 며칠 (총 42칸 = 6주)
    const remaining = 42 - days.length;
    for (let d = 1; d <= remaining; d++) {
      days.push(new Date(year, month + 1, d));
    }

    return days;
  }, [year, month]);

  // 각 날짜별 할 일 배열 맵 (dueDate 우선, 없으면 createdAt)
  const todoMap = useMemo(() => {
    const map = new Map<string, Todo[]>();
    for (const todo of todos) {
      const dateToUse = todo.dueDate ? new Date(todo.dueDate) : new Date(todo.createdAt);
      const key = `${dateToUse.getFullYear()}-${dateToUse.getMonth()}-${dateToUse.getDate()}`;
      const existing = map.get(key) || [];
      map.set(key, [...existing, todo]);
    }
    return map;
  }, [todos]);

  const handlePrevMonth = () => {
    onMonthChange(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    onMonthChange(new Date(year, month + 1, 1));
  };

  const handleDateClick = (date: Date) => {
    if (selectedDate && isSameDay(selectedDate, date)) {
      onSelectDate(null);
    } else {
      onSelectDate(date);
    }
  };

  return (
    <div className="calendar-view">
      <div className="calendar-header">
        <button className="calendar-nav-btn" onClick={handlePrevMonth}>
          ←
        </button>
        <span className="calendar-title">
          {year}년 {month + 1}월
        </span>
        <button className="calendar-nav-btn" onClick={handleNextMonth}>
          →
        </button>
      </div>

      <div className="calendar-day-labels">
        {DAY_LABELS.map((label) => (
          <div key={label} className="calendar-day-label">
            {label}
          </div>
        ))}
      </div>

      <div className="calendar-grid">
        {calendarDays.map((date, index) => {
          const isCurrentMonth = date.getMonth() === month;
          const isToday = isSameDay(date, today);
          const isSelected = selectedDate !== null && isSameDay(date, selectedDate);
          const key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
          const todosForDate = todoMap.get(key) || [];

          const cellClasses = [
            'calendar-cell',
            !isCurrentMonth && 'other-month',
            isToday && 'today',
            isSelected && 'selected',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <div
              key={index}
              className={cellClasses}
              onClick={() => handleDateClick(date)}
            >
              <span className="calendar-date-number">{date.getDate()}</span>
              {todosForDate.length > 0 && (
                <div className="calendar-todo-previews">
                  {todosForDate.slice(0, 2).map((todo) => {
                    const categoryColor = CATEGORIES[todo.category].color;
                    const isCreatedAtBased = !todo.dueDate;
                    const truncatedText = todo.text.length > 8
                      ? todo.text.slice(0, 8) + '...'
                      : todo.text;
                    return (
                      <div key={todo.id} className={`calendar-todo-preview ${isCreatedAtBased ? 'created-date' : ''}`}>
                        <span
                          className="calendar-todo-dot"
                          style={{ background: categoryColor }}
                        />
                        <span>{truncatedText}</span>
                      </div>
                    );
                  })}
                  {todosForDate.length > 2 && (
                    <div className="calendar-todo-more">
                      +{todosForDate.length - 2}개 더
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
