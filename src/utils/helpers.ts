import { 
  SCORE_GRADES, 
  PRIORITY_COLORS, 
  READABILITY_STANDARDS, 
  READABILITY_COLORS,
  TARGET_AUDIENCE_DESCRIPTIONS 
} from './constants';
import type { 
  CategoryScores, 
  AnalysisIssue, 
  Recommendation, 
  ReadabilityAnalysis,
  ReadabilityRecommendation 
} from '@/types';

/**
 * URL 유효성 검사
 */
export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * URL 정규화 (프로토콜 추가)
 */
export function normalizeUrl(url: string): string {
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    return `https://${url}`;
  }
  return url;
}

/**
 * 점수에 따른 등급 반환
 */
export function getScoreGrade(score: number): typeof SCORE_GRADES[keyof typeof SCORE_GRADES] {
  for (const grade of Object.values(SCORE_GRADES)) {
    if (score >= grade.min && score <= grade.max) {
      return grade;
    }
  }
  return SCORE_GRADES.BAD;
}

/**
 * 카테고리별 점수 계산
 */
export function calculateCategoryScore(
  category: keyof CategoryScores,
  score: number
): { score: number; grade: string; color: string } {
  const grade = getScoreGrade(score);
  return {
    score,
    grade: grade.label,
    color: grade.color,
  };
}

/**
 * 전체 점수 계산
 */
export function calculateOverallScore(categoryScores: CategoryScores): number {
  const weights = {
    seo: 30,
    content: 25,
    userExperience: 20,
    technical: 15,
    accessibility: 10,
  };

  let totalScore = 0;
  let totalWeight = 0;

  for (const [category, score] of Object.entries(categoryScores)) {
    const weight = weights[category as keyof CategoryScores];
    totalScore += score * weight;
    totalWeight += weight;
  }

  return Math.round(totalScore / totalWeight);
}

/**
 * 우선순위별 색상 클래스 반환
 */
export function getPriorityColorClass(priority: 'high' | 'medium' | 'low') {
  return PRIORITY_COLORS[priority];
}

/**
 * 이슈를 우선순위별로 그룹화
 */
export function groupIssuesByPriority(issues: AnalysisIssue[]) {
  return {
    high: issues.filter(issue => issue.priority === 'high'),
    medium: issues.filter(issue => issue.priority === 'medium'),
    low: issues.filter(issue => issue.priority === 'low'),
  };
}

/**
 * 권장사항을 우선순위별로 그룹화
 */
export function groupRecommendationsByPriority(recommendations: Recommendation[]) {
  return {
    high: recommendations.filter(rec => rec.priority === 'high'),
    medium: recommendations.filter(rec => rec.priority === 'medium'),
    low: recommendations.filter(rec => rec.priority === 'low'),
  };
}

/**
 * 텍스트 길이 검증
 */
export function validateTextLength(text: string, min: number, max: number): {
  isValid: boolean;
  length: number;
  message: string;
} {
  const length = text.length;
  let message = '';

  if (length < min) {
    message = `최소 ${min}자 이상 입력해주세요.`;
  } else if (length > max) {
    message = `최대 ${max}자까지 입력 가능합니다.`;
  } else {
    message = '적절한 길이입니다.';
  }

  return {
    isValid: length >= min && length <= max,
    length,
    message,
  };
}

/**
 * 키워드 밀도 계산
 */
export function calculateKeywordDensity(text: string, keyword: string): number {
  const words = text.toLowerCase().split(/\s+/);
  const keywordCount = words.filter(word => word.includes(keyword.toLowerCase())).length;
  return (keywordCount / words.length) * 100;
}

/**
 * 가독성 점수 계산 (간단한 버전)
 */
export function calculateReadabilityScore(text: string): number {
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const words = text.split(/\s+/).filter(w => w.length > 0);
  const syllables = words.reduce((total, word) => total + countSyllables(word), 0);

  if (sentences.length === 0 || words.length === 0) return 0;

  const avgWordsPerSentence = words.length / sentences.length;
  const avgSyllablesPerWord = syllables / words.length;

  // 간단한 Flesch Reading Ease 공식
  const score = 206.835 - (1.015 * avgWordsPerSentence) - (84.6 * avgSyllablesPerWord);
  return Math.max(0, Math.min(100, Math.round(score)));
}

/**
 * 상세 가독성 분석
 */
export function analyzeReadability(text: string): ReadabilityAnalysis {
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const words = text.split(/\s+/).filter(w => w.length > 0);
  
  if (sentences.length === 0 || words.length === 0) {
    return getEmptyReadabilityAnalysis();
  }

  const syllables = words.reduce((total, word) => total + countSyllables(word), 0);
  const avgWordsPerSentence = words.length / sentences.length;
  const avgSyllablesPerWord = syllables / words.length;

  // Flesch Reading Ease 점수
  const fleschReadingEase = 206.835 - (1.015 * avgWordsPerSentence) - (84.6 * avgSyllablesPerWord);
  
  // Flesch-Kincaid Grade Level
  const fleschKincaidGrade = 0.39 * avgWordsPerSentence + 11.8 * avgSyllablesPerWord - 15.59;
  
  // Gunning Fog Index
  const complexWords = words.filter(word => countSyllables(word) >= 3);
  const gunningFogIndex = 0.4 * (avgWordsPerSentence + (complexWords.length / words.length * 100));
  
  // SMOG Index
  const smogIndex = 1.043 * Math.sqrt(complexWords.length * (30 / sentences.length)) + 3.1291;
  
  // 수동태 분석 (간단한 버전)
  const passiveVoiceCount = sentences.filter(sentence => 
    /\b(was|were|been|being|am|is|are)\s+\w+ed\b/i.test(sentence)
  ).length;
  const passiveVoicePercentage = (passiveVoiceCount / sentences.length) * 100;
  
  // 가독성 등급 결정
  const readabilityLevel = getReadabilityLevel(fleschReadingEase);
  
  // 대상 독자 결정
  const targetAudience = getTargetAudience(fleschKincaidGrade);
  
  // 개선 권장사항 생성
  const recommendations = generateReadabilityRecommendations({
    fleschReadingEase,
    avgWordsPerSentence,
    complexWordsPercentage: (complexWords.length / words.length) * 100,
    passiveVoicePercentage,
  });

  return {
    fleschReadingEase: Math.round(fleschReadingEase * 100) / 100,
    fleschKincaidGrade: Math.round(fleschKincaidGrade * 100) / 100,
    gunningFogIndex: Math.round(gunningFogIndex * 100) / 100,
    smogIndex: Math.round(smogIndex * 100) / 100,
    averageSentenceLength: Math.round(avgWordsPerSentence * 100) / 100,
    averageSyllablesPerWord: Math.round(avgSyllablesPerWord * 100) / 100,
    complexWordsCount: complexWords.length,
    complexWordsPercentage: Math.round((complexWords.length / words.length) * 100 * 100) / 100,
    passiveVoiceCount,
    passiveVoicePercentage: Math.round(passiveVoicePercentage * 100) / 100,
    readabilityLevel,
    targetAudience,
    recommendations,
  };
}

/**
 * 가독성 등급 결정
 */
function getReadabilityLevel(fleschScore: number): ReadabilityAnalysis['readabilityLevel'] {
  if (fleschScore >= 90) return 'very_easy';
  if (fleschScore >= 80) return 'easy';
  if (fleschScore >= 70) return 'fairly_easy';
  if (fleschScore >= 60) return 'standard';
  if (fleschScore >= 50) return 'fairly_difficult';
  if (fleschScore >= 30) return 'difficult';
  return 'very_difficult';
}

/**
 * 대상 독자 결정
 */
function getTargetAudience(gradeLevel: number): ReadabilityAnalysis['targetAudience'] {
  if (gradeLevel <= 6) return 'general';
  if (gradeLevel <= 9) return 'high_school';
  if (gradeLevel <= 12) return 'college';
  if (gradeLevel <= 16) return 'graduate';
  return 'expert';
}

/**
 * 가독성 개선 권장사항 생성
 */
function generateReadabilityRecommendations(metrics: {
  fleschReadingEase: number;
  avgWordsPerSentence: number;
  complexWordsPercentage: number;
  passiveVoicePercentage: number;
}): ReadabilityRecommendation[] {
  const recommendations: ReadabilityRecommendation[] = [];

  // 문장 길이 권장사항
  if (metrics.avgWordsPerSentence > READABILITY_STANDARDS.SENTENCE_LENGTH.MAX) {
    recommendations.push({
      type: 'sentence_length',
      priority: 'high',
      description: `평균 문장 길이가 ${metrics.avgWordsPerSentence.toFixed(1)}단어로 너무 깁니다.`,
      suggestion: '긴 문장을 짧은 문장으로 나누어 가독성을 향상시키세요.',
      impact: '문장을 20단어 이하로 줄이면 독자의 이해도가 크게 향상됩니다.',
    });
  } else if (metrics.avgWordsPerSentence > READABILITY_STANDARDS.SENTENCE_LENGTH.ACCEPTABLE.max) {
    recommendations.push({
      type: 'sentence_length',
      priority: 'medium',
      description: `평균 문장 길이가 ${metrics.avgWordsPerSentence.toFixed(1)}단어입니다.`,
      suggestion: '일부 긴 문장을 짧게 나누는 것을 고려해보세요.',
      impact: '문장 길이를 줄이면 더 많은 독자가 쉽게 읽을 수 있습니다.',
    });
  }

  // 복잡한 단어 권장사항
  if (metrics.complexWordsPercentage > READABILITY_STANDARDS.COMPLEX_WORDS.MAX_PERCENTAGE) {
    recommendations.push({
      type: 'word_complexity',
      priority: 'high',
      description: `복잡한 단어 비율이 ${metrics.complexWordsPercentage.toFixed(1)}%로 높습니다.`,
      suggestion: '3음절 이상의 복잡한 단어를 더 간단한 단어로 바꿔보세요.',
      impact: '간단한 단어 사용으로 독자의 이해도가 향상됩니다.',
    });
  }

  // 수동태 권장사항
  if (metrics.passiveVoicePercentage > READABILITY_STANDARDS.PASSIVE_VOICE.MAX_PERCENTAGE) {
    recommendations.push({
      type: 'passive_voice',
      priority: 'medium',
      description: `수동태 비율이 ${metrics.passiveVoicePercentage.toFixed(1)}%로 높습니다.`,
      suggestion: '수동태 문장을 능동태로 바꿔서 더 명확하게 표현하세요.',
      impact: '능동태 사용으로 문장이 더 생동감 있고 이해하기 쉬워집니다.',
    });
  }

  // 문단 구조 권장사항 (새로 추가)
  if (metrics.avgWordsPerSentence > 25) {
    recommendations.push({
      type: 'paragraph_structure',
      priority: 'high',
      description: '문장이 너무 길어서 문단 구분이 어렵습니다.',
      suggestion: '긴 문장을 여러 개의 짧은 문장으로 나누고, 적절한 문단 구분을 추가하세요.',
      impact: '문단 구분이 명확하면 독자가 내용을 더 쉽게 따라갈 수 있습니다.',
    });
  }

  // 전체 가독성 권장사항
  if (metrics.fleschReadingEase < 60) {
    recommendations.push({
      type: 'vocabulary',
      priority: 'high',
      description: '전체적인 가독성이 낮습니다.',
      suggestion: '일상적인 단어를 사용하고, 문장을 짧게 나누어 작성하세요.',
      impact: '가독성 향상으로 더 많은 독자가 콘텐츠를 완독할 수 있습니다.',
    });
  }

  return recommendations;
}

/**
 * 빈 가독성 분석 결과 반환
 */
function getEmptyReadabilityAnalysis(): ReadabilityAnalysis {
  return {
    fleschReadingEase: 0,
    fleschKincaidGrade: 0,
    gunningFogIndex: 0,
    smogIndex: 0,
    averageSentenceLength: 0,
    averageSyllablesPerWord: 0,
    complexWordsCount: 0,
    complexWordsPercentage: 0,
    passiveVoiceCount: 0,
    passiveVoicePercentage: 0,
    readabilityLevel: 'very_difficult',
    targetAudience: 'expert',
    recommendations: [],
  };
}

/**
 * 가독성 등급별 색상 클래스 반환
 */
export function getReadabilityColorClass(level: ReadabilityAnalysis['readabilityLevel']): string {
  return READABILITY_COLORS[level];
}

/**
 * 대상 독자 설명 반환
 */
export function getTargetAudienceDescription(audience: ReadabilityAnalysis['targetAudience']): string {
  return TARGET_AUDIENCE_DESCRIPTIONS[audience];
}

/**
 * 음절 수 계산 (간단한 버전)
 */
function countSyllables(word: string): number {
  const vowels = 'aeiouy';
  let count = 0;
  let previousWasVowel = false;

  for (let i = 0; i < word.length; i++) {
    const isVowel = vowels.includes(word[i].toLowerCase());
    if (isVowel && !previousWasVowel) {
      count++;
    }
    previousWasVowel = isVowel;
  }

  // 마지막 'e'는 보통 발음하지 않음
  if (word.endsWith('e')) {
    count--;
  }

  return Math.max(1, count);
}

/**
 * 파일 크기 포맷팅
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

/**
 * 시간 포맷팅
 */
export function formatDuration(milliseconds: number): string {
  if (milliseconds < 1000) {
    return `${milliseconds}ms`;
  } else if (milliseconds < 60000) {
    return `${(milliseconds / 1000).toFixed(1)}초`;
  } else {
    const minutes = Math.floor(milliseconds / 60000);
    const seconds = Math.floor((milliseconds % 60000) / 1000);
    return `${minutes}분 ${seconds}초`;
  }
}

/**
 * 날짜 포맷팅
 */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
}

/**
 * 상대 시간 포맷팅
 */
export function formatRelativeTime(date: Date): string {
  const now = new Date();
  const targetDate = new Date(date);
  const diffInSeconds = Math.floor((now.getTime() - targetDate.getTime()) / 1000);

  if (diffInSeconds < 60) {
    return '방금 전';
  } else if (diffInSeconds < 3600) {
    const minutes = Math.floor(diffInSeconds / 60);
    return `${minutes}분 전`;
  } else if (diffInSeconds < 86400) {
    const hours = Math.floor(diffInSeconds / 3600);
    return `${hours}시간 전`;
  } else if (diffInSeconds < 2592000) {
    const days = Math.floor(diffInSeconds / 86400);
    return `${days}일 전`;
  } else {
    return formatDate(date);
  }
}

/**
 * 로컬 스토리지에 데이터 저장
 */
export function saveToLocalStorage<T>(key: string, data: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error('로컬 스토리지 저장 실패:', error);
  }
}

/**
 * 로컬 스토리지에서 데이터 불러오기
 */
export function loadFromLocalStorage<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error('로컬 스토리지 불러오기 실패:', error);
    return defaultValue;
  }
}

/**
 * 디바운스 함수
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

/**
 * 스로틀 함수
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/**
 * 클래스명 조합 유틸리티
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

/**
 * 랜덤 ID 생성
 */
export function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}

/**
 * URL에서 도메인 추출
 */
export function extractDomain(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return '';
  }
}

/**
 * 페이지 제목에서 사이트명 제거
 */
export function cleanPageTitle(title: string, siteName?: string): string {
  if (!siteName) return title;
  
  const separators = [' | ', ' - ', ' :: ', ' : '];
  for (const separator of separators) {
    if (title.includes(separator + siteName)) {
      return title.replace(separator + siteName, '').trim();
    }
  }
  
  return title;
}
