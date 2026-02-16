/**
 * 텍스트에서 날짜 표현을 파싱하여 Date 객체를 반환
 * 매칭되지 않으면 null 반환
 */
export function parseDateFromText(text: string): Date | null {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const lower = text.toLowerCase();

  // "오늘"
  if (lower.includes('오늘') || lower.includes('today')) {
    return today;
  }

  // "내일"
  if (lower.includes('내일') || lower.includes('tomorrow')) {
    const d = new Date(today);
    d.setDate(d.getDate() + 1);
    return d;
  }

  // "모레"
  if (lower.includes('모레')) {
    const d = new Date(today);
    d.setDate(d.getDate() + 2);
    return d;
  }

  // "다음주", "다음 주"
  if (lower.includes('다음주') || lower.includes('다음 주') || lower.includes('next week')) {
    const d = new Date(today);
    d.setDate(d.getDate() + 7);
    return d;
  }

  // "다음주 월요일" ~ "다음주 일요일"
  const dayNames = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
  const shortDayNames = ['일', '월', '화', '수', '목', '금', '토'];
  for (let i = 0; i < dayNames.length; i++) {
    if (lower.includes('다음주 ' + shortDayNames[i]) || lower.includes('다음주 ' + dayNames[i]) || lower.includes('다음 주 ' + shortDayNames[i])) {
      const d = new Date(today);
      const currentDay = d.getDay();
      const daysUntilNext = (i - currentDay + 7) % 7 + 7;
      d.setDate(d.getDate() + daysUntilNext);
      return d;
    }
  }

  // "이번주 금요일" 등
  for (let i = 0; i < dayNames.length; i++) {
    if (lower.includes('이번주 ' + shortDayNames[i]) || lower.includes('이번주 ' + dayNames[i]) || lower.includes('이번 주 ' + shortDayNames[i])) {
      const d = new Date(today);
      const currentDay = d.getDay();
      let daysUntil = (i - currentDay + 7) % 7;
      if (daysUntil === 0) daysUntil = 0; // 오늘이면 오늘
      d.setDate(d.getDate() + daysUntil);
      return d;
    }
  }

  // "N일 후", "N일후"
  const daysLaterMatch = text.match(/(\d+)\s*일\s*(?:후|뒤)/);
  if (daysLaterMatch) {
    const d = new Date(today);
    d.setDate(d.getDate() + parseInt(daysLaterMatch[1]));
    return d;
  }

  // "M월 D일" or "M/D"
  const monthDayMatch = text.match(/(\d{1,2})월\s*(\d{1,2})일/) || text.match(/(\d{1,2})\/(\d{1,2})/);
  if (monthDayMatch) {
    const month = parseInt(monthDayMatch[1]) - 1;
    const day = parseInt(monthDayMatch[2]);
    const d = new Date(today.getFullYear(), month, day);
    // 이미 지난 날짜면 내년으로
    if (d < today) {
      d.setFullYear(d.getFullYear() + 1);
    }
    return d;
  }

  return null;
}

/**
 * Date를 상대적 한국어 문자열로 변환
 */
export function formatRelativeDate(date: Date): string {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(date);
  target.setHours(0, 0, 0, 0);

  const diffTime = target.getTime() - today.getTime();
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return '오늘';
  if (diffDays === 1) return '내일';
  if (diffDays === 2) return '모레';
  if (diffDays === -1) return '어제';
  if (diffDays < -1) return `${Math.abs(diffDays)}일 지남`;
  if (diffDays <= 7) return `D-${diffDays}`;

  // 그 외: "3월 15일" 형태
  return `${target.getMonth() + 1}월 ${target.getDate()}일`;
}

/**
 * 마감일이 지났는지 확인
 */
export function isOverdue(date: Date): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(date);
  target.setHours(0, 0, 0, 0);
  return target < today;
}

/**
 * 같은 날짜인지 확인
 */
export function isSameDay(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();
}
