import { useState, useEffect, useCallback, useMemo } from 'react';
import type { Todo, CategoryType, ViewMode } from '../types';
import { categorizeWithSub } from '../utils/categorizer';
import { isSameDay } from '../utils/dateParser';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

const STORAGE_KEY = 'smart-todos';

// DB row → Todo 변환
function rowToTodo(row: any): Todo {
  return {
    id: row.id,
    text: row.text,
    category: row.category as CategoryType,
    subCategory: row.sub_category || undefined,
    completed: row.completed,
    createdAt: new Date(row.created_at),
    completedAt: row.completed_at ? new Date(row.completed_at) : undefined,
    dueDate: row.due_date ? new Date(row.due_date) : undefined,
  };
}

// localStorage 폴백
function loadFromLocalStorage(): Todo[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return parsed.map((t: any) => ({
      ...t,
      createdAt: new Date(t.createdAt),
      completedAt: t.completedAt ? new Date(t.completedAt) : undefined,
      dueDate: t.dueDate ? new Date(t.dueDate) : undefined,
    }));
  } catch {
    return [];
  }
}

function saveToLocalStorage(todos: Todo[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | 'all'>('all');
  const [selectedSubCategory, setSelectedSubCategory] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());
  const [showCompleted, setShowCompleted] = useState(false);

  // 초기 로딩
  useEffect(() => {
    async function loadTodos() {
      if (isSupabaseConfigured && supabase) {
        const { data, error } = await supabase
          .from('todos')
          .select('*')
          .order('created_at', { ascending: false });

        if (!error && data) {
          setTodos(data.map(rowToTodo));
        } else {
          // Supabase 에러 시 localStorage 폴백
          console.warn('Supabase load failed, using localStorage:', error);
          setTodos(loadFromLocalStorage());
        }
      } else {
        setTodos(loadFromLocalStorage());
      }
      setLoading(false);
    }
    loadTodos();
  }, []);

  // localStorage 동기화 (폴백용)
  useEffect(() => {
    if (!loading) {
      saveToLocalStorage(todos);
    }
  }, [todos, loading]);

  const addTodo = useCallback(async (text: string, dueDate?: Date) => {
    const { category, subCategory } = categorizeWithSub(text);
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      category,
      subCategory,
      completed: false,
      createdAt: new Date(),
      dueDate,
    };

    // 낙관적 업데이트
    setTodos((prev) => [newTodo, ...prev]);

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('todos').insert({
        id: newTodo.id,
        text: newTodo.text,
        category: newTodo.category,
        sub_category: newTodo.subCategory || null,
        completed: newTodo.completed,
        created_at: newTodo.createdAt.toISOString(),
        due_date: newTodo.dueDate ? newTodo.dueDate.toISOString() : null,
      });
      if (error) {
        console.error('Failed to insert todo:', error);
      }
    }
  }, []);

  const toggleTodo = useCallback(async (id: string) => {
    const current = todos.find(t => t.id === id);
    if (!current) return;

    const newCompleted = !current.completed;
    const completedAt = newCompleted ? new Date() : undefined;

    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: newCompleted, completedAt } : todo
      )
    );

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase
        .from('todos')
        .update({
          completed: newCompleted,
          completed_at: completedAt ? completedAt.toISOString() : null
        })
        .eq('id', id);
      if (error) console.error('Failed to toggle todo:', error);
    }
  }, [todos]);

  const deleteTodo = useCallback(async (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase
        .from('todos')
        .delete()
        .eq('id', id);
      if (error) console.error('Failed to delete todo:', error);
    }
  }, []);

  const filteredTodos = useMemo(() => {
    let result = todos;
    if (selectedCategory !== 'all') {
      result = result.filter((todo) => todo.category === selectedCategory);
    }
    if (selectedSubCategory) {
      result = result.filter((todo) => todo.subCategory === selectedSubCategory);
    }
    if (selectedDate) {
      result = result.filter((todo) => todo.dueDate && isSameDay(new Date(todo.dueDate), selectedDate));
    }
    return result;
  }, [todos, selectedCategory, selectedSubCategory, selectedDate]);

  const todoCounts = useMemo(() => {
    const counts: Record<string, number> = { all: todos.length };
    for (const todo of todos) {
      counts[todo.category] = (counts[todo.category] || 0) + 1;
    }
    return counts as Record<CategoryType | 'all', number>;
  }, [todos]);

  const categoryStats = useMemo(() => {
    const stats: Record<string, { completed: number; total: number }> = {};
    for (const todo of todos) {
      if (!stats[todo.category]) {
        stats[todo.category] = { completed: 0, total: 0 };
      }
      stats[todo.category].total++;
      if (todo.completed) stats[todo.category].completed++;
    }
    return stats;
  }, [todos]);

  const activeTodos = useMemo(() => {
    return filteredTodos.filter((todo) => !todo.completed);
  }, [filteredTodos]);

  const completedTodos = useMemo(() => {
    return filteredTodos.filter((todo) => todo.completed);
  }, [filteredTodos]);

  return {
    todos,
    filteredTodos,
    loading,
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
    categoryStats,
    showCompleted,
    setShowCompleted,
    activeTodos,
    completedTodos,
  };
}
