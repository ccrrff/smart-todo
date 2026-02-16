import { CATEGORIES, type CategoryType } from '../types';

interface Props {
  category: CategoryType;
}

export default function CategoryBadge({ category }: Props) {
  const cat = CATEGORIES[category];
  return (
    <span
      className="category-badge"
      style={{
        backgroundColor: cat.color + '20',
        color: cat.color,
      }}
    >
      {cat.icon} {cat.label}
    </span>
  );
}
