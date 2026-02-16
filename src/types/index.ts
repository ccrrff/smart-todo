export type CategoryType =
  | 'work' | 'personal' | 'shopping' | 'health' | 'study' | 'home' | 'finance'
  | 'social' | 'travel' | 'food' | 'culture' | 'transport' | 'pet' | 'beauty'
  | 'tech' | 'appointment' | 'urgent' | 'etc';

export type ViewMode = 'list' | 'board' | 'calendar';

export interface Category {
  type: CategoryType;
  label: string;
  color: string;
  icon: string;
  subCategories: string[];
}

export interface Todo {
  id: string;
  text: string;
  category: CategoryType;
  subCategory?: string;
  completed: boolean;
  createdAt: Date;
  completedAt?: Date;
  dueDate?: Date;
}

export const CATEGORIES: Record<CategoryType, Category> = {
  work: { type: 'work', label: '업무', color: '#4A90D9', icon: '💼', subCategories: ['회의', '보고서', '이메일', '마감', '출장'] },
  personal: { type: 'personal', label: '개인', color: '#7B68EE', icon: '👤', subCategories: ['약속', '취미', '자기계발'] },
  shopping: { type: 'shopping', label: '쇼핑', color: '#FF6B6B', icon: '🛒', subCategories: ['온라인', '오프라인', '식료품'] },
  health: { type: 'health', label: '건강', color: '#51CF66', icon: '💪', subCategories: ['운동', '병원', '식단'] },
  study: { type: 'study', label: '학습', color: '#FFD43B', icon: '📚', subCategories: ['독서', '강의', '시험', '코딩'] },
  home: { type: 'home', label: '가정', color: '#FF922B', icon: '🏠', subCategories: ['청소', '요리', '수리', '빨래'] },
  finance: { type: 'finance', label: '금융', color: '#20C997', icon: '💰', subCategories: ['이체', '투자', '보험', '세금'] },
  social: { type: 'social', label: '소셜', color: '#E599F7', icon: '💬', subCategories: ['SNS', '모임', '연락'] },
  travel: { type: 'travel', label: '여행', color: '#66D9E8', icon: '✈️', subCategories: ['국내', '해외', '예약', '준비물'] },
  food: { type: 'food', label: '음식', color: '#FFA94D', icon: '🍽️', subCategories: ['요리', '외식', '배달', '레시피'] },
  culture: { type: 'culture', label: '문화', color: '#DA77F2', icon: '🎭', subCategories: ['영화', '공연', '전시', '독서'] },
  transport: { type: 'transport', label: '교통', color: '#74C0FC', icon: '🚗', subCategories: ['운전', '정비', '대중교통'] },
  pet: { type: 'pet', label: '반려동물', color: '#A9E34B', icon: '🐾', subCategories: ['산책', '병원', '사료'] },
  beauty: { type: 'beauty', label: '뷰티', color: '#F06595', icon: '💄', subCategories: ['피부', '헤어', '네일'] },
  tech: { type: 'tech', label: 'IT/테크', color: '#495057', icon: '💻', subCategories: ['개발', '디자인', '서버', '보안'] },
  appointment: { type: 'appointment', label: '약속', color: '#845EF7', icon: '🤝', subCategories: ['미팅', '데이트', '가족모임'] },
  urgent: { type: 'urgent', label: '긴급', color: '#FA5252', icon: '🔥', subCategories: ['마감임박', '중요', '긴급처리'] },
  etc: { type: 'etc', label: '기타', color: '#ADB5BD', icon: '📌', subCategories: ['미분류'] },
};
