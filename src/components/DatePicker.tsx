import { useState, useRef, useEffect, useMemo } from 'react';
import { isSameDay } from '../utils/dateParser';

interface Props {
  selectedDate: Date | null;
  onSelect: (date: Date | null) => void;
}

const DAY_LABELS = ['일', '월', '화', '수', '목', '금', '토'];

export default function DatePicker({ selectedDate, onSelect }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(() => {
    if (selectedDate) return new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
    return new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  });
  const containerRef = useRef<HTMLDivElement>(null);

  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  // 바깥 클릭 시 닫기
  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const calendarDays = useMemo(() => {
    const firstDay = new Date(year, month, 1);
    const startDayOfWeek = firstDay.getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const days: Date[] = [];

    for (let i = startDayOfWeek - 1; i >= 0; i--) {
      days.push(new Date(year, month - 1, daysInPrevMonth - i));
    }

    for (let d = 1; d <= daysInMonth; d++) {
      days.push(new Date(year, month, d));
    }

    const remaining = 42 - days.length;
    for (let d = 1; d <= remaining; d++) {
      days.push(new Date(year, month + 1, d));
    }

    return days;
  }, [year, month]);

  const handleDateClick = (date: Date) => {
    onSelect(date);
    setIsOpen(false);
  };

  const handleToggle = () => {
    if (!isOpen && selectedDate) {
      setCurrentMonth(new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1));
    }
    setIsOpen(!isOpen);
  };

  const formatDate = (date: Date) => {
    return `${date.getMonth() + 1}/${date.getDate()}`;
  };

  return (
    <div className="date-picker" ref={containerRef}>
      <button className="date-picker-trigger" onClick={handleToggle} type="button">
        <span className="date-picker-icon">📅</span>
        {selectedDate && (
          <span className="date-picker-value">{formatDate(selectedDate)}</span>
        )}
      </button>

      {isOpen && (
        <div className="date-picker-dropdown">
          <div className="mini-calendar-header">
            <button
              className="mini-calendar-nav"
              onClick={() => setCurrentMonth(new Date(year, month - 1, 1))}
              type="button"
            >
              ←
            </button>
            <span className="mini-calendar-title">
              {year}년 {month + 1}월
            </span>
            <button
              className="mini-calendar-nav"
              onClick={() => setCurrentMonth(new Date(year, month + 1, 1))}
              type="button"
            >
              →
            </button>
          </div>

          <div className="mini-calendar-day-labels">
            {DAY_LABELS.map((label) => (
              <div key={label} className="mini-calendar-day-label">
                {label}
              </div>
            ))}
          </div>

          <div className="mini-calendar-grid">
            {calendarDays.map((date, index) => {
              const isCurrentMonth = date.getMonth() === month;
              const isToday = isSameDay(date, today);
              const isSelected = selectedDate !== null && isSameDay(date, selectedDate);

              const cellClasses = [
                'mini-calendar-cell',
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
                  {date.getDate()}
                </div>
              );
            })}
          </div>

          {selectedDate && (
            <button
              className="date-picker-clear"
              onClick={() => {
                onSelect(null);
                setIsOpen(false);
              }}
              type="button"
            >
              날짜 해제
            </button>
          )}
        </div>
      )}
    </div>
  );
}
