import { useState } from 'react';
import { useTodos } from './hooks/useTodos';
import { CATEGORIES } from './types';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import CategoryFilter from './components/CategoryFilter';
import CategorySummary from './components/CategorySummary';
import ViewToggle from './components/ViewToggle';
import CalendarView from './components/CalendarView';
import BoardView from './components/BoardView';
import './styles/App.css';

function App() {
  const {
    todos,
    filteredTodos,
    addTodo,
    toggleTodo,
    deleteTodo,
    selectedCategory,
    setSelectedCategory,
    selectedSubCategory,
    setSelectedSubCategory,
    todoCounts,
    viewMode,
    setViewMode,
    selectedDate,
    setSelectedDate,
    currentMonth,
    setCurrentMonth,
    showCompleted,
    setShowCompleted,
    activeTodos,
    completedTodos,
  } = useTodos();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className={`app-layout ${collapsed ? 'sidebar-collapsed' : ''}`}>
      {/* Mobile hamburger */}
      <button
        className="mobile-menu-btn"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        ☰
      </button>

      {/* Overlay for mobile */}
      {mobileOpen && <div className="sidebar-overlay" onClick={() => setMobileOpen(false)} />}

      {/* Sidebar */}
      <aside className={`sidebar ${mobileOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-header">
          {!collapsed && (
            <>
              <h1 className="sidebar-title">Smart TODO</h1>
              <p className="sidebar-subtitle">자동 분류 할 일 관리</p>
            </>
          )}
          <button
            className="sidebar-collapse-btn"
            onClick={() => setCollapsed(!collapsed)}
            title={collapsed ? '사이드바 펼치기' : '사이드바 접기'}
          >
            {collapsed ? '»' : '«'}
          </button>
        </div>

        <div className="sidebar-section">
          {!collapsed && <h3 className="sidebar-section-title">뷰 모드</h3>}
          <ViewToggle currentView={viewMode} onViewChange={setViewMode} collapsed={collapsed} />
        </div>

        <div className="sidebar-section">
          {!collapsed && <h3 className="sidebar-section-title">카테고리</h3>}
          <CategoryFilter
            selectedCategory={selectedCategory}
            selectedSubCategory={selectedSubCategory}
            onSelect={(cat) => { setSelectedCategory(cat); setMobileOpen(false); }}
            onSelectSubCategory={setSelectedSubCategory}
            onViewChange={setViewMode}
            todoCounts={todoCounts}
            collapsed={collapsed}
          />
        </div>

        {!collapsed && (
          <div className="sidebar-section">
            <h3 className="sidebar-section-title">진행 현황</h3>
            <CategorySummary
              todos={todos}
              onSelectCategory={(cat) => { setSelectedCategory(cat); setMobileOpen(false); }}
            />
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <div className="main-header">
          <h2 className="main-title">
            {viewMode === 'list' && '할 일 목록'}
            {viewMode === 'board' && '보드 뷰'}
            {viewMode === 'calendar' && '캘린더'}
            {selectedCategory !== 'all' && ` — ${CATEGORIES[selectedCategory].label}`}
            {selectedSubCategory && ` > ${selectedSubCategory}`}
          </h2>
          <p className="main-subtitle">글만 입력하면 자동으로 분류됩니다</p>
        </div>

        <TodoInput onAdd={addTodo} />

        {/* Tab bar for list and board views */}
        {(viewMode === 'list' || viewMode === 'board') && (
          <div className="todo-tabs">
            <button
              className={`todo-tab ${!showCompleted ? 'active' : ''}`}
              onClick={() => setShowCompleted(false)}
            >
              진행 중
              <span className="tab-count">{activeTodos.length}</span>
            </button>
            <button
              className={`todo-tab ${showCompleted ? 'active' : ''}`}
              onClick={() => setShowCompleted(true)}
            >
              완료됨
              <span className="tab-count">{completedTodos.length}</span>
            </button>
          </div>
        )}

        {viewMode === 'list' && (
          <TodoList
            todos={showCompleted ? completedTodos : activeTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />
        )}

        {viewMode === 'board' && (
          <BoardView
            todos={showCompleted ? completedTodos : activeTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />
        )}

        {viewMode === 'calendar' && (
          <>
            <CalendarView
              todos={todos}
              selectedDate={selectedDate}
              onSelectDate={setSelectedDate}
              currentMonth={currentMonth}
              onMonthChange={setCurrentMonth}
            />
            {selectedDate && (
              <TodoList todos={filteredTodos} onToggle={toggleTodo} onDelete={deleteTodo} />
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
