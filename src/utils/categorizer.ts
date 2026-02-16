import type { CategoryType } from '../types';

interface CategoryMatch {
  category: CategoryType;
  subCategory?: string;
}

const KEYWORD_MAP: Record<Exclude<CategoryType, 'etc'>, { keywords: string[]; subKeywords: Record<string, string[]> }> = {
  work: {
    keywords: ['회의', '미팅', '보고서', '프레젠테이션', '이메일', '출근', '퇴근', '업무', '프로젝트', '클라이언트', '상사', '팀', '마감', 'deadline', 'meeting', 'report', 'presentation', 'email', 'work', 'project', 'client', 'boss', 'team', 'office'],
    subKeywords: { '회의': ['회의', '미팅', 'meeting'], '보고서': ['보고서', 'report', '문서'], '이메일': ['이메일', 'email', '메일'], '마감': ['마감', 'deadline', '기한'], '출장': ['출장', '방문', '외근'] }
  },
  personal: {
    keywords: ['개인', '나만의', '혼자', '자기', '일기'],
    subKeywords: { '약속': ['약속'], '취미': ['취미', '그림', '음악', '사진'], '자기계발': ['자기계발', '명상', '목표'] }
  },
  shopping: {
    keywords: ['구매', '주문', '배송', '쇼핑', '마트', '세일', '할인', '옷', '신발', '가방', 'buy', 'order', 'delivery', 'shopping', 'mall', 'sale', 'discount', 'clothes', 'shoes'],
    subKeywords: { '온라인': ['온라인', '인터넷', '쿠팡', '네이버'], '오프라인': ['마트', '백화점', '매장'], '식료품': ['장보기', '식료품', '마트'] }
  },
  health: {
    keywords: ['운동', '헬스', '병원', '약', '다이어트', '건강검진', '조깅', '요가', '필라테스', '수영', 'exercise', 'gym', 'hospital', 'medicine', 'diet', 'yoga', 'pilates', 'swimming', 'running', 'workout'],
    subKeywords: { '운동': ['운동', '헬스', '조깅', '요가', '필라테스', '수영', 'gym', 'workout'], '병원': ['병원', '진료', '검진', '치과', '안과'], '식단': ['식단', '다이어트', '칼로리'] }
  },
  study: {
    keywords: ['공부', '시험', '독서', '강의', '수업', '과제', '학원', '자격증', '영어', '코딩', 'study', 'exam', 'book', 'lecture', 'class', 'assignment', 'certification', 'english', 'coding', 'learn'],
    subKeywords: { '독서': ['독서', '책', 'book'], '강의': ['강의', '수업', '인강', 'lecture'], '시험': ['시험', '자격증', 'exam', '토익'], '코딩': ['코딩', '프로그래밍', 'coding', '개발'] }
  },
  home: {
    keywords: ['청소', '빨래', '설거지', '요리', '장보기', '분리수거', '인테리어', '이사', '수리', 'clean', 'laundry', 'dishes', 'cook', 'grocery', 'recycle', 'interior', 'repair', 'home'],
    subKeywords: { '청소': ['청소', '정리', 'clean'], '요리': ['요리', '반찬', 'cook'], '수리': ['수리', '고장', 'repair'], '빨래': ['빨래', '세탁', 'laundry'] }
  },
  finance: {
    keywords: ['이체', '입금', '출금', '저축', '투자', '보험', '세금', '월급', '카드', '대출', 'transfer', 'deposit', 'savings', 'invest', 'insurance', 'tax', 'salary', 'card', 'loan', 'payment', 'bill'],
    subKeywords: { '이체': ['이체', '송금', 'transfer'], '투자': ['투자', '주식', '코인', 'invest'], '보험': ['보험', 'insurance'], '세금': ['세금', '연말정산', 'tax'] }
  },
  social: {
    keywords: ['인스타', 'SNS', '페이스북', '트위터', '모임', '동창', '번개', '파티', '연락', '전화', '카톡', '문자'],
    subKeywords: { 'SNS': ['인스타', 'SNS', '페이스북', '트위터', '틱톡'], '모임': ['모임', '동창', '번개', '파티', '회식'], '연락': ['연락', '전화', '카톡', '문자'] }
  },
  travel: {
    keywords: ['여행', '비행기', '호텔', '숙소', '관광', '티켓', '패키지', '캠핑', '펜션', 'travel', 'flight', 'hotel', 'trip', 'vacation', '휴가'],
    subKeywords: { '국내': ['국내', '제주', '부산', '강원'], '해외': ['해외', '일본', '유럽', '미국', '동남아'], '예약': ['예약', '티켓', '숙소', '호텔'], '준비물': ['준비물', '짐', '여권', '환전'] }
  },
  food: {
    keywords: ['맛집', '레스토랑', '카페', '배달', '레시피', '식당', '메뉴', '점심', '저녁', '브런치', '디저트'],
    subKeywords: { '요리': ['요리', '레시피', '만들기'], '외식': ['외식', '맛집', '레스토랑', '식당'], '배달': ['배달', '배민', '쿠팡이츠'], '레시피': ['레시피', '재료'] }
  },
  culture: {
    keywords: ['영화', '공연', '전시', '뮤지컬', '콘서트', '미술관', '박물관', '연극', '갤러리', '넷플릭스', '드라마'],
    subKeywords: { '영화': ['영화', '넷플릭스', '영화관', '극장'], '공연': ['공연', '뮤지컬', '콘서트', '연극'], '전시': ['전시', '미술관', '박물관', '갤러리'], '독서': ['독서', '도서관'] }
  },
  transport: {
    keywords: ['차', '자동차', '주차', '주유', '세차', '타이어', '버스', '지하철', '택시', '운전면허', '교통'],
    subKeywords: { '운전': ['운전', '주차', '주유'], '정비': ['정비', '세차', '타이어', '엔진오일'], '대중교통': ['버스', '지하철', '택시', '교통카드'] }
  },
  pet: {
    keywords: ['강아지', '고양이', '반려동물', '펫', '산책', '사료', '간식', '동물병원', '미용', '목욕'],
    subKeywords: { '산책': ['산책', '놀이'], '병원': ['동물병원', '예방접종', '검진'], '사료': ['사료', '간식', '영양제'] }
  },
  beauty: {
    keywords: ['피부', '화장', '메이크업', '헤어', '미용실', '네일', '스킨케어', '향수', '에스테틱'],
    subKeywords: { '피부': ['피부', '스킨케어', '화장품', '에스테틱'], '헤어': ['헤어', '미용실', '파마', '염색'], '네일': ['네일', '매니큐어'] }
  },
  tech: {
    keywords: ['코딩', '프로그래밍', '서버', '배포', '깃', '디자인', 'API', '데이터베이스', '앱', '웹', '보안', '업데이트', '백업'],
    subKeywords: { '개발': ['코딩', '프로그래밍', '개발', 'API', '깃'], '디자인': ['디자인', 'UI', 'UX', '피그마'], '서버': ['서버', '배포', '클라우드', 'AWS'], '보안': ['보안', '백업', '비밀번호', '업데이트'] }
  },
  appointment: {
    keywords: ['약속', '만남', '데이트', '가족모임', '동창회', '미팅', '점심약속', '저녁약속', '소개팅'],
    subKeywords: { '미팅': ['미팅', '비즈니스미팅'], '데이트': ['데이트', '소개팅', '커플'], '가족모임': ['가족모임', '명절', '제사', '생일파티'] }
  },
  urgent: {
    keywords: ['긴급', '급함', '중요', 'ASAP', '지금당장', '빨리', '마감임박', '오늘까지', '즉시', '시급'],
    subKeywords: { '마감임박': ['마감임박', '오늘까지', '내일까지'], '중요': ['중요', '필수', '반드시'], '긴급처리': ['긴급', '급함', 'ASAP', '즉시', '시급'] }
  },
};

export function categorize(text: string): CategoryType {
  const lower = text.toLowerCase();
  let bestCategory: CategoryType = 'etc';
  let bestCount = 0;

  for (const [category, { keywords }] of Object.entries(KEYWORD_MAP)) {
    const count = keywords.filter((kw) => lower.includes(kw.toLowerCase())).length;
    if (count > bestCount) {
      bestCount = count;
      bestCategory = category as CategoryType;
    }
  }

  return bestCategory;
}

export function categorizeWithSub(text: string): CategoryMatch {
  const category = categorize(text);
  if (category === 'etc') return { category };

  const lower = text.toLowerCase();
  const { subKeywords } = KEYWORD_MAP[category];
  let bestSub: string | undefined;
  let bestCount = 0;

  for (const [sub, keywords] of Object.entries(subKeywords)) {
    const count = keywords.filter((kw) => lower.includes(kw.toLowerCase())).length;
    if (count > bestCount) {
      bestCount = count;
      bestSub = sub;
    }
  }

  return { category, subCategory: bestSub };
}

export function getCategoryPreview(text: string): CategoryType | null {
  if (!text || text.trim() === '') return null;
  return categorize(text);
}

export default categorize;
