// 애플리케이션 상수 정의

// API 엔드포인트
export const API_ENDPOINTS = {
  ANALYZE_PAGE: '/api/analyze-page',
  GET_ANALYSIS_HISTORY: '/api/analysis-history',
  SAVE_ANALYSIS: '/api/save-analysis',
} as const;

// 점수 가중치 (총 100점)
export const SCORE_WEIGHTS = {
  SEO: 30, // SEO 최적화
  CONTENT: 25, // 콘텐츠 품질
  USER_EXPERIENCE: 20, // 사용자 경험
  TECHNICAL: 15, // 기술적 최적화
  ACCESSIBILITY: 10, // 접근성
} as const;

// 점수 등급
export const SCORE_GRADES = {
  EXCELLENT: { min: 90, max: 100, label: '우수', color: 'text-green-600' },
  GOOD: { min: 80, max: 89, label: '양호', color: 'text-blue-600' },
  FAIR: { min: 70, max: 79, label: '보통', color: 'text-yellow-600' },
  POOR: { min: 60, max: 69, label: '미흡', color: 'text-orange-600' },
  BAD: { min: 0, max: 59, label: '나쁨', color: 'text-red-600' },
} as const;

// 우선순위별 색상
export const PRIORITY_COLORS = {
  high: {
    bg: 'bg-red-50',
    border: 'border-red-200',
    text: 'text-red-800',
    icon: 'text-red-500',
  },
  medium: {
    bg: 'bg-yellow-50',
    border: 'border-yellow-200',
    text: 'text-yellow-800',
    icon: 'text-yellow-500',
  },
  low: {
    bg: 'bg-green-50',
    border: 'border-green-200',
    text: 'text-green-800',
    icon: 'text-green-500',
  },
} as const;

// SEO 최적화 기준
export const SEO_STANDARDS = {
  TITLE_LENGTH: { min: 30, max: 60 },
  DESCRIPTION_LENGTH: { min: 120, max: 160 },
  KEYWORD_DENSITY: { min: 1, max: 3 }, // 1-3%
  HEADING_H1_COUNT: 1, // H1은 1개만
  IMAGE_ALT_TEXT: true, // 모든 이미지에 alt 텍스트 필요
  INTERNAL_LINKS: { min: 3 }, // 최소 3개 이상의 내부 링크
} as const;

// 콘텐츠 품질 기준
export const CONTENT_STANDARDS = {
  MIN_WORD_COUNT: 300, // 최소 단어 수
  IDEAL_WORD_COUNT: 1000, // 이상적인 단어 수
  MAX_WORD_COUNT: 3000, // 최대 단어 수
  READABILITY_SCORE: { min: 60 }, // 최소 가독성 점수
  PARAGRAPH_LENGTH: { max: 150 }, // 문단당 최대 단어 수
} as const;

// 가독성 분석 기준
export const READABILITY_STANDARDS = {
  // Flesch Reading Ease 점수 기준
  FLESCH_READING_EASE: {
    VERY_EASY: { min: 90, max: 100 },
    EASY: { min: 80, max: 89 },
    FAIRLY_EASY: { min: 70, max: 79 },
    STANDARD: { min: 60, max: 69 },
    FAIRLY_DIFFICULT: { min: 50, max: 59 },
    DIFFICULT: { min: 30, max: 49 },
    VERY_DIFFICULT: { min: 0, max: 29 },
  },
  // 문장 길이 기준
  SENTENCE_LENGTH: {
    IDEAL: { min: 15, max: 20 }, // 이상적인 문장 길이
    ACCEPTABLE: { min: 10, max: 25 }, // 허용 가능한 범위
    MAX: 30, // 최대 문장 길이
  },
  // 복잡한 단어 기준
  COMPLEX_WORDS: {
    MAX_PERCENTAGE: 15, // 복잡한 단어 최대 비율 (%)
    SYLLABLE_THRESHOLD: 3, // 복잡한 단어 기준 (3음절 이상)
  },
  // 수동태 기준
  PASSIVE_VOICE: {
    MAX_PERCENTAGE: 10, // 수동태 최대 비율 (%)
  },
  // 문단 길이 기준
  PARAGRAPH_LENGTH: {
    IDEAL: { min: 3, max: 5 }, // 이상적인 문단 수 (문장 기준)
    MAX: 7, // 최대 문단 길이
  },
} as const;

// 가독성 등급별 색상
export const READABILITY_COLORS = {
  very_easy: 'text-green-600 bg-green-50',
  easy: 'text-green-500 bg-green-50',
  fairly_easy: 'text-blue-600 bg-blue-50',
  standard: 'text-yellow-600 bg-yellow-50',
  fairly_difficult: 'text-orange-600 bg-orange-50',
  difficult: 'text-red-600 bg-red-50',
  very_difficult: 'text-red-700 bg-red-100',
} as const;

// 대상 독자별 설명
export const TARGET_AUDIENCE_DESCRIPTIONS = {
  general: '일반 대중 (초등학교 5-6학년 수준)',
  high_school: '고등학생 (중학교 2-3학년 수준)',
  college: '대학생 (고등학교 2-3학년 수준)',
  graduate: '대학원생 (대학교 수준)',
  expert: '전문가 (대학원 이상 수준)',
} as const;

// 성능 기준
export const PERFORMANCE_STANDARDS = {
  PAGE_LOAD_TIME: { max: 3000 }, // 최대 3초
  IMAGE_OPTIMIZATION: { max: 500 }, // 이미지 최대 500KB
  CSS_SIZE: { max: 100 }, // CSS 최대 100KB
  JS_SIZE: { max: 200 }, // JS 최대 200KB
  TOTAL_PAGE_SIZE: { max: 2000 }, // 전체 페이지 크기 최대 2MB
} as const;

// 접근성 기준
export const ACCESSIBILITY_STANDARDS = {
  MIN_COLOR_CONTRAST: 4.5, // 최소 색상 대비
  KEYBOARD_NAVIGATION: true, // 키보드 네비게이션 지원
  SCREEN_READER: true, // 스크린 리더 지원
  ALT_TEXT_COVERAGE: 100, // alt 텍스트 커버리지 100%
} as const;

// 에러 메시지
export const ERROR_MESSAGES = {
  INVALID_URL: '올바른 URL을 입력해주세요.',
  NETWORK_ERROR: '네트워크 오류가 발생했습니다. 다시 시도해주세요.',
  ANALYSIS_FAILED: '페이지 분석에 실패했습니다.',
  PAGE_NOT_FOUND: '페이지를 찾을 수 없습니다.',
  ACCESS_DENIED: '페이지에 접근할 수 없습니다.',
  TIMEOUT: '분석 시간이 초과되었습니다.',
  UNKNOWN_ERROR: '알 수 없는 오류가 발생했습니다.',
} as const;

// 성공 메시지
export const SUCCESS_MESSAGES = {
  ANALYSIS_COMPLETED: '페이지 분석이 완료되었습니다.',
  ANALYSIS_SAVED: '분석 결과가 저장되었습니다.',
} as const;

// 도구 목록
export const TOOLS = [
  {
    id: 'page-analyzer',
    name: '상세페이지 검증',
    description: '웹페이지의 SEO, 콘텐츠, 성능을 종합 분석합니다.',
    category: 'seo' as const,
    icon: '🔍',
    isAvailable: true,
    isComingSoon: false,
    features: ['SEO 분석', '콘텐츠 품질 검사', '성능 최적화', '접근성 검사'],
    estimatedTime: '30초',
  },
  {
    id: 'image-optimizer',
    name: '이미지 최적화',
    description: '이미지를 압축하고 최적화하여 웹 성능을 향상시킵니다.',
    category: 'performance' as const,
    icon: '🖼️',
    isAvailable: false,
    isComingSoon: true,
    features: ['이미지 압축', '포맷 변환', '반응형 이미지', 'WebP 변환'],
    estimatedTime: '1분',
  },
  {
    id: 'keyword-analyzer',
    name: '키워드 분석기',
    description: '키워드 밀도와 경쟁사 분석을 통해 SEO 전략을 수립합니다.',
    category: 'seo' as const,
    icon: '📊',
    isAvailable: false,
    isComingSoon: true,
    features: ['키워드 밀도 분석', '경쟁사 분석', '키워드 제안', 'SEO 점수'],
    estimatedTime: '2분',
  },
  {
    id: 'content-generator',
    name: '콘텐츠 생성기',
    description: 'AI를 활용하여 제품 설명과 마케팅 콘텐츠를 자동 생성합니다.',
    category: 'content' as const,
    icon: '✍️',
    isAvailable: false,
    isComingSoon: true,
    features: ['제품 설명 생성', '마케팅 카피', 'SEO 최적화', '다국어 지원'],
    estimatedTime: '1분',
  },
] as const;

// 로컬 스토리지 키
export const STORAGE_KEYS = {
  ANALYSIS_HISTORY: 'ai-tools-analysis-history',
  USER_PREFERENCES: 'ai-tools-user-preferences',
  RECENT_URLS: 'ai-tools-recent-urls',
} as const;

// 애니메이션 지속 시간
export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
} as const;

// 페이지네이션 설정
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 50,
} as const;
