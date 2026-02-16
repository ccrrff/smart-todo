import { useState } from 'react';
import { getCategoryPreview } from '../utils/categorizer';
import { parseDateFromText, formatRelativeDate } from '../utils/dateParser';
import CategoryBadge from './CategoryBadge';
import DatePicker from './DatePicker';

interface Props {
  onAdd: (text: string, dueDate?: Date) => void;
}

export default function TodoInput({ onAdd }: Props) {
  const [text, setText] = useState('');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const preview = text.trim() ? getCategoryPreview(text) : null;
  const parsedDate = text.trim() ? parseDateFromText(text) : null;
  const effectiveDate = selectedDate || parsedDate;

  const handleAdd = () => {
    if (text.trim()) {
      onAdd(text.trim(), effectiveDate || undefined);
      setText('');
      setSelectedDate(null);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAdd();
    }
  };

  return (
    <div className="todo-input">
      <div className="todo-input-row">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="할 일을 입력하세요..."
          className="todo-input-field"
        />
        <DatePicker selectedDate={selectedDate} onSelect={setSelectedDate} />
        <button onClick={handleAdd} className="todo-add-btn">
          추가
        </button>
      </div>
      {(preview || effectiveDate) && (
        <div className="todo-input-preview">
          {preview && (
            <>
              <span className="preview-label">분류:</span>
              <CategoryBadge category={preview} />
            </>
          )}
          {effectiveDate && (
            <>
              <span className="preview-label">날짜:</span>
              <span className="date-preview">{formatRelativeDate(effectiveDate)}</span>
            </>
          )}
        </div>
      )}
    </div>
  );
}
