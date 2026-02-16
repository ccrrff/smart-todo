import { formatRelativeDate, isOverdue } from '../utils/dateParser';

interface Props {
  dueDate: Date;
}

function getBadgeStyle(dueDate: Date): { backgroundColor: string; color: string } {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dueDate);
  target.setHours(0, 0, 0, 0);

  const diffTime = target.getTime() - today.getTime();
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

  if (isOverdue(dueDate)) {
    return { backgroundColor: '#FF6B6B', color: '#fff' };
  }
  if (diffDays === 0) {
    return { backgroundColor: '#4A90D9', color: '#fff' };
  }
  if (diffDays === 1) {
    return { backgroundColor: '#51CF66', color: '#fff' };
  }
  if (diffDays >= 2 && diffDays <= 7) {
    return { backgroundColor: '#FFD43B', color: '#1a1a2e' };
  }
  return { backgroundColor: '#E9ECEF', color: '#495057' };
}

export default function DateBadge({ dueDate }: Props) {
  const style = getBadgeStyle(dueDate);
  const text = formatRelativeDate(dueDate);

  return (
    <span className="date-badge" style={style}>
      {text}
    </span>
  );
}
