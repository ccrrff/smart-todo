import { useState } from 'react';
import { CATEGORIES, type CategoryType } from '../types';
import type { ViewMode } from '../types';

interface Props {
  selectedCategory: CategoryType | 'all';
  selectedSubCategory: string | null;
  onSelect: (category: CategoryType | 'all') => void;
  onSelectSubCategory: (sub: string | null) => void;
  onViewChange: (mode: ViewMode) => void;
  todoCounts: Record<CategoryType | 'all', number>;
  collapsed?: boolean;
}

const categoryKeys = Object.keys(CATEGORIES) as CategoryType[];

export default function CategoryFilter({ selectedCategory, selectedSubCategory, onSelect, onSelectSubCategory, onViewChange, todoCounts, collapsed }: Props) {
  const [expandedCategory, setExpandedCategory] = useState<CategoryType | null>(null);

  const handleCategoryClick = (type: CategoryType) => {
    onSelect(type);
    onSelectSubCategory(null);
    onViewChange('list');
  };

  const handleExpandToggle = (e: React.MouseEvent, type: CategoryType) => {
    e.stopPropagation();
    setExpandedCategory(expandedCategory === type ? null : type);
  };

  const handleSubCategoryClick = (category: CategoryType, sub: string) => {
    onSelect(category);
    onSelectSubCategory(sub);
    onViewChange('list');
  };

  return (
    <div className="category-filter">
      <button
        className={`filter-btn ${selectedCategory === 'all' ? 'active' : ''}`}
        onClick={() => { onSelect('all'); onSelectSubCategory(null); }}
        title="전체"
      >
        <span className="filter-icon">📋</span>
        {!collapsed && <span className="filter-label">전체</span>}
        {!collapsed && <span className="filter-count">{todoCounts.all || 0}</span>}
      </button>
      {categoryKeys.map((type) => {
        const cat = CATEGORIES[type];
        const isActive = selectedCategory === type;
        const isExpanded = expandedCategory === type;
        const hasSubCategories = cat.subCategories.length > 0;
        return (
          <div key={type} className="category-filter-group">
            <button
              className={`filter-btn ${isActive && !selectedSubCategory ? 'active' : ''}`}
              onClick={() => handleCategoryClick(type)}
              style={isActive && !selectedSubCategory ? { backgroundColor: cat.color, borderColor: cat.color, color: '#fff' } : {}}
              title={cat.label}
            >
              <span className="filter-icon">{cat.icon}</span>
              {!collapsed && <span className="filter-label">{cat.label}</span>}
              {!collapsed && <span className="filter-count">{todoCounts[type] || 0}</span>}
              {!collapsed && hasSubCategories && (
                <span
                  className="filter-expand-btn"
                  onClick={(e) => handleExpandToggle(e, type)}
                >
                  {isExpanded ? '▼' : '▶'}
                </span>
              )}
            </button>
            {!collapsed && isExpanded && hasSubCategories && (
              <div className="sub-category-list">
                {cat.subCategories.map((sub) => (
                  <button
                    key={sub}
                    className={`sub-filter-btn ${selectedCategory === type && selectedSubCategory === sub ? 'active' : ''}`}
                    onClick={() => handleSubCategoryClick(type, sub)}
                    style={selectedCategory === type && selectedSubCategory === sub ? { backgroundColor: cat.color + '30', color: cat.color } : {}}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
