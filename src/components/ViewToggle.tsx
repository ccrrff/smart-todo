import type { ViewMode } from '../types';

interface Props {
  currentView: ViewMode;
  onViewChange: (view: ViewMode) => void;
  collapsed?: boolean;
}

const VIEW_OPTIONS: { mode: ViewMode; label: string; icon: string }[] = [
  { mode: 'list', label: '목록', icon: '☰' },
  { mode: 'board', label: '보드', icon: '▦' },
  { mode: 'calendar', label: '캘린더', icon: '📅' },
];

export default function ViewToggle({ currentView, onViewChange, collapsed }: Props) {
  if (collapsed) {
    return (
      <div className="view-toggle-collapsed">
        {VIEW_OPTIONS.map(({ mode, icon }) => (
          <button
            key={mode}
            className={`view-toggle-icon-btn ${currentView === mode ? 'active' : ''}`}
            onClick={() => onViewChange(mode)}
            title={VIEW_OPTIONS.find(v => v.mode === mode)?.label}
          >
            {icon}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="view-toggle">
      {VIEW_OPTIONS.map(({ mode, label, icon }) => (
        <button
          key={mode}
          className={`view-toggle-btn ${currentView === mode ? 'active' : ''}`}
          onClick={() => onViewChange(mode)}
        >
          {icon} {label}
        </button>
      ))}
    </div>
  );
}
