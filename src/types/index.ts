// 페이지 분석 결과 타입 정의
export interface PageAnalysisResult {
  id: string;
  url: string;
  timestamp: Date;
  overallScore: number; // 전체 점수 (0-100)
  categoryScores: CategoryScores;
  issues: AnalysisIssue[];
  recommendations: Recommendation[];
  metadata: PageMetadata;
  contentAnalysis?: ContentAnalysis; // 콘텐츠 분석 (선택적)
  productConversion?: ProductConversionAnalysis; // 제품 전환 분석 (선택적)
}

// 카테고리별 점수
export interface CategoryScores {
  seo: number; // SEO 최적화 (30점)
  content: number; // 콘텐츠 품질 (25점)
  userExperience: number; // 사용자 경험 (20점)
  technical: number; // 기술적 최적화 (15점)
  accessibility: number; // 접근성 (10점)
}

// 분석 이슈
export interface AnalysisIssue {
  id: string;
  category: keyof CategoryScores;
  priority: 'high' | 'medium' | 'low';
  title: string;
  description: string;
  impact: string; // 영향도 설명
  solution?: string; // 해결 방법
  codeExample?: string; // 코드 예시
}

// 개선 권장사항
export interface Recommendation {
  id: string;
  category: keyof CategoryScores;
  priority: 'high' | 'medium' | 'low';
  title: string;
  description: string;
  benefit: string; // 기대 효과
  effort: 'low' | 'medium' | 'high'; // 구현 난이도
}

// 페이지 메타데이터
export interface PageMetadata {
  title?: string;
  description?: string;
  keywords?: string[];
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  canonicalUrl?: string;
  robots?: string;
  viewport?: string;
  language?: string;
  charset?: string;
}

// SEO 분석 결과
export interface SEOAnalysis {
  titleLength: number;
  descriptionLength: number;
  headingStructure: HeadingStructure;
  imageAnalysis: ImageAnalysis;
  linkAnalysis: LinkAnalysis;
  metaTags: MetaTagAnalysis;
}

// 헤딩 구조 분석
export interface HeadingStructure {
  h1Count: number;
  h2Count: number;
  h3Count: number;
  h4Count: number;
  h5Count: number;
  h6Count: number;
  hasH1: boolean;
  h1Text?: string;
  structureScore: number;
}

// 이미지 분석
export interface ImageAnalysis {
  totalImages: number;
  imagesWithAlt: number;
  imagesWithoutAlt: number;
  largeImages: number;
  optimizedImages: number;
  altTextQuality: number;
}

// 링크 분석
export interface LinkAnalysis {
  internalLinks: number;
  externalLinks: number;
  brokenLinks: number;
  noFollowLinks: number;
  linkDensity: number;
}

// 메타 태그 분석
export interface MetaTagAnalysis {
  hasTitle: boolean;
  hasDescription: boolean;
  hasKeywords: boolean;
  hasOpenGraph: boolean;
  hasTwitterCard: boolean;
  hasCanonical: boolean;
  hasRobots: boolean;
}

// 콘텐츠 품질 분석
export interface ContentAnalysis {
  wordCount: number;
  readabilityScore: number;
  readabilityAnalysis: ReadabilityAnalysis;
  keywordDensity: Record<string, number>;
  contentStructure: ContentStructure;
  duplicateContent: boolean;
  thinContent: boolean;
}

// 가독성 분석
export interface ReadabilityAnalysis {
  fleschReadingEase: number; // Flesch Reading Ease 점수 (0-100)
  fleschKincaidGrade: number; // Flesch-Kincaid Grade Level
  gunningFogIndex: number; // Gunning Fog Index
  smogIndex: number; // SMOG Index
  averageSentenceLength: number; // 평균 문장 길이
  averageSyllablesPerWord: number; // 단어당 평균 음절 수
  complexWordsCount: number; // 복잡한 단어 수 (3음절 이상)
  complexWordsPercentage: number; // 복잡한 단어 비율
  passiveVoiceCount: number; // 수동태 문장 수
  passiveVoicePercentage: number; // 수동태 비율
  readabilityLevel: 'very_easy' | 'easy' | 'fairly_easy' | 'standard' | 'fairly_difficult' | 'difficult' | 'very_difficult';
  targetAudience: 'general' | 'high_school' | 'college' | 'graduate' | 'expert';
  recommendations: ReadabilityRecommendation[];
}

// 가독성 개선 권장사항
export interface ReadabilityRecommendation {
  type: 'sentence_length' | 'word_complexity' | 'passive_voice' | 'paragraph_structure' | 'vocabulary';
  priority: 'high' | 'medium' | 'low';
  description: string;
  suggestion: string;
  impact: string;
}

// 콘텐츠 구조
export interface ContentStructure {
  hasIntroduction: boolean;
  hasConclusion: boolean;
  paragraphCount: number;
  averageParagraphLength: number;
  bulletPoints: number;
  numberedLists: number;
  // 문단 구조 분석
  hasProperParagraphBreaks: boolean; // 적절한 문단 구분이 있는지
  paragraphBreakScore: number; // 문단 구분 점수 (0-100)
  longParagraphCount: number; // 긴 문단 수 (7문장 이상)
  averageSentencesPerParagraph: number; // 문단당 평균 문장 수
}

// 사용자 경험 분석
export interface UXAnalysis {
  pageLoadTime: number;
  mobileFriendly: boolean;
  responsiveDesign: boolean;
  navigationStructure: NavigationStructure;
  callToAction: CallToActionAnalysis;
}

// 네비게이션 구조
export interface NavigationStructure {
  hasMainMenu: boolean;
  hasBreadcrumb: boolean;
  hasFooter: boolean;
  menuItems: number;
  navigationScore: number;
}

// CTA 분석
export interface CallToActionAnalysis {
  ctaCount: number;
  ctaVisibility: number;
  ctaClarity: number;
  ctaPlacement: number;
}

// 제품 상세 페이지 구매 유혹 분석
export interface ProductConversionAnalysis {
  // 제품 정보 요소
  productImages: ProductImageAnalysis;
  productDetails: ProductDetailsAnalysis;
  pricingInfo: PricingAnalysis;
  socialProof: SocialProofAnalysis;
  urgencyElements: UrgencyAnalysis;
  trustSignals: TrustSignalAnalysis;
  overallConversionScore: number; // 전체 전환 점수 (0-100)
}

// 제품 이미지 분석
export interface ProductImageAnalysis {
  imageCount: number;
  hasMainImage: boolean;
  hasMultipleAngles: boolean;
  hasZoomFeature: boolean;
  imageQuality: 'high' | 'medium' | 'low';
  imageSize: number; // 총 이미지 크기 (KB)
  imageScore: number; // 이미지 점수 (0-100)
}

// 제품 상세 정보 분석
export interface ProductDetailsAnalysis {
  hasProductTitle: boolean;
  hasProductDescription: boolean;
  hasSpecifications: boolean;
  hasFeatures: boolean;
  hasBenefits: boolean;
  hasSizeGuide: boolean;
  hasCareInstructions: boolean;
  detailCompleteness: number; // 상세 정보 완성도 (0-100)
}

// 가격 정보 분석
export interface PricingAnalysis {
  hasPrice: boolean;
  hasOriginalPrice: boolean;
  hasDiscount: boolean;
  hasShippingInfo: boolean;
  hasPaymentOptions: boolean;
  hasInstallmentInfo: boolean;
  priceTransparency: number; // 가격 투명도 (0-100)
}

// 사회적 증명 분석
export interface SocialProofAnalysis {
  hasReviews: boolean;
  hasRatings: boolean;
  hasTestimonials: boolean;
  hasUserPhotos: boolean;
  hasInfluencerEndorsement: boolean;
  hasMediaMentions: boolean;
  reviewCount: number;
  averageRating: number;
  socialProofScore: number; // 사회적 증명 점수 (0-100)
}

// 긴급성 요소 분석
export interface UrgencyAnalysis {
  hasLimitedStock: boolean;
  hasTimeLimit: boolean;
  hasCountdown: boolean;
  hasExclusiveOffer: boolean;
  hasFlashSale: boolean;
  urgencyScore: number; // 긴급성 점수 (0-100)
}

// 신뢰 신호 분석
export interface TrustSignalAnalysis {
  hasSecurityBadges: boolean;
  hasGuarantee: boolean;
  hasReturnPolicy: boolean;
  hasCustomerService: boolean;
  hasCompanyInfo: boolean;
  hasCertifications: boolean;
  trustScore: number; // 신뢰도 점수 (0-100)
}

// 기술적 최적화 분석
export interface TechnicalAnalysis {
  pageSize: number;
  imageOptimization: number;
  cssOptimization: number;
  jsOptimization: number;
  cachingEnabled: boolean;
  compressionEnabled: boolean;
  httpsEnabled: boolean;
  sitemapExists: boolean;
  robotsTxtExists: boolean;
}

// 접근성 분석
export interface AccessibilityAnalysis {
  wcagCompliance: number;
  colorContrast: number;
  keyboardNavigation: boolean;
  screenReaderCompatible: boolean;
  altTextCoverage: number;
  headingStructure: boolean;
  formLabels: boolean;
}

// API 응답 타입
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// 분석 요청 타입
export interface AnalysisRequest {
  url: string;
  options?: AnalysisOptions;
}

// 분석 옵션
export interface AnalysisOptions {
  includeImages?: boolean;
  includeLinks?: boolean;
  includePerformance?: boolean;
  includeAccessibility?: boolean;
  customRules?: string[];
}

// 도구 카테고리
export type ToolCategory = 
  | 'seo'
  | 'content'
  | 'performance'
  | 'accessibility'
  | 'marketing'
  | 'analytics';

// 도구 정보
export interface ToolInfo {
  id: string;
  name: string;
  description: string;
  category: ToolCategory;
  icon: string;
  isAvailable: boolean;
  isComingSoon: boolean;
  features: string[];
  estimatedTime: string;
}
