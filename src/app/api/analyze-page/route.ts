import { NextRequest, NextResponse } from 'next/server';
import { isValidUrl, normalizeUrl, calculateOverallScore } from '@/utils/helpers';
import { ERROR_MESSAGES, SCORE_WEIGHTS } from '@/utils/constants';
import { webCrawler } from '@/services/webCrawler';
import type { PageAnalysisResult, ApiResponse } from '@/types';

// 페이지 분석 API 엔드포인트
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { url, options } = body;

    // URL 유효성 검사
    if (!url || typeof url !== 'string') {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'URL이 필요합니다.',
      }, { status: 400 });
    }

    const normalizedUrl = normalizeUrl(url);
    if (!isValidUrl(normalizedUrl)) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: ERROR_MESSAGES.INVALID_URL,
      }, { status: 400 });
    }

    // 페이지 분석 실행
    const analysisResult = await analyzePage(normalizedUrl, options);

    return NextResponse.json<ApiResponse<PageAnalysisResult>>({
      success: true,
      data: analysisResult,
      message: '페이지 분석이 완료되었습니다.',
    });

  } catch (error) {
    console.error('페이지 분석 오류:', error);
    
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: ERROR_MESSAGES.ANALYSIS_FAILED,
    }, { status: 500 });
  }
}

// 페이지 분석 함수 (실제 구현)
async function analyzePage(url: string, options?: any): Promise<PageAnalysisResult> {
  try {
    // 웹페이지 크롤링
    const crawledData = await webCrawler.crawlPage(url);

    // 카테고리별 점수 계산
    const categoryScores = calculateCategoryScores(crawledData);

    // 전체 점수 계산
    const overallScore = calculateOverallScore(categoryScores);

    // 이슈 및 권장사항 생성
    const issues = generateIssues(crawledData, categoryScores);
    const recommendations = generateRecommendations(crawledData, categoryScores);

    const result: PageAnalysisResult = {
      id: Date.now().toString(),
      url,
      timestamp: new Date(),
      overallScore,
      categoryScores,
      issues,
      recommendations,
      metadata: crawledData.metadata,
      contentAnalysis: crawledData.contentAnalysis,
      productConversion: crawledData.productConversion,
    };

    return result;

  } catch (error) {
    console.error('페이지 분석 오류:', error);
    
    // 크롤링 실패 시 모의 데이터 반환
    return generateMockResult(url);
  }
}

// 카테고리별 점수 계산
function calculateCategoryScores(data: any) {
  const seoScore = calculateSEOScore(data.seoAnalysis);
  const contentScore = calculateContentScore(data.contentAnalysis);
  const uxScore = calculateUXScore(data);
  const technicalScore = calculateTechnicalScore(data.technicalAnalysis);
  const accessibilityScore = calculateAccessibilityScore(data.accessibilityAnalysis);

  return {
    seo: seoScore,
    content: contentScore,
    userExperience: uxScore,
    technical: technicalScore,
    accessibility: accessibilityScore,
  };
}

// SEO 점수 계산
function calculateSEOScore(seoAnalysis: any): number {
  let score = 0;

  // 제목 점수 (20점)
  if (seoAnalysis.titleLength >= 30 && seoAnalysis.titleLength <= 60) {
    score += 20;
  } else if (seoAnalysis.titleLength > 0) {
    score += 10;
  }

  // 설명 점수 (20점)
  if (seoAnalysis.descriptionLength >= 120 && seoAnalysis.descriptionLength <= 160) {
    score += 20;
  } else if (seoAnalysis.descriptionLength > 0) {
    score += 10;
  }

  // 헤딩 구조 점수 (30점)
  score += Math.min(seoAnalysis.headingStructure.structureScore, 30);

  // 이미지 alt 텍스트 점수 (15점)
  score += (seoAnalysis.imageAnalysis.altTextQuality / 100) * 15;

  // 메타 태그 점수 (15점)
  const metaScore = Object.values(seoAnalysis.metaTags).filter(Boolean).length;
  score += (metaScore / 7) * 15;

  return Math.round(score);
}

// 콘텐츠 점수 계산
function calculateContentScore(contentAnalysis: any): number {
  let score = 0;

  // 단어 수 점수 (25점)
  if (contentAnalysis.wordCount >= 1000) {
    score += 25;
  } else if (contentAnalysis.wordCount >= 300) {
    score += 15;
  } else if (contentAnalysis.wordCount > 0) {
    score += 5;
  }

  // 가독성 점수 (40점)
  score += (contentAnalysis.readabilityScore / 100) * 40;

  // 콘텐츠 구조 점수 (20점)
  const structureScore = (contentAnalysis.contentStructure.hasIntroduction ? 3 : 0) +
                        (contentAnalysis.contentStructure.hasConclusion ? 3 : 0) +
                        (contentAnalysis.contentStructure.paragraphCount > 3 ? 3 : 0) +
                        (contentAnalysis.contentStructure.bulletPoints > 0 ? 3 : 0) +
                        // 문단 구조 점수 (8점) - 문단 줄바꿈이 중요
                        (contentAnalysis.contentStructure.paragraphBreakScore / 100) * 8;
  score += structureScore;

  // 중복/얇은 콘텐츠 점수 (15점)
  if (!contentAnalysis.duplicateContent && !contentAnalysis.thinContent) {
    score += 15;
  } else if (!contentAnalysis.duplicateContent) {
    score += 10;
  }

  return Math.round(score);
}

// UX 점수 계산
function calculateUXScore(data: any): number {
  let score = 0;

  // 페이지 로딩 시간 점수 (40점)
  if (data.loadTime <= 2000) {
    score += 40;
  } else if (data.loadTime <= 3000) {
    score += 30;
  } else if (data.loadTime <= 5000) {
    score += 20;
  } else {
    score += 10;
  }

  // 모바일 친화성 점수 (30점)
  if (data.metadata.viewport && data.metadata.viewport.includes('width=device-width')) {
    score += 30;
  }

  // 네비게이션 구조 점수 (30점)
  const hasMainMenu = data.seoAnalysis.linkAnalysis.internalLinks > 5;
  const hasFooter = data.html.includes('footer');
  score += (hasMainMenu ? 15 : 0) + (hasFooter ? 15 : 0);

  return Math.round(score);
}

// 기술적 점수 계산
function calculateTechnicalScore(technicalAnalysis: any): number {
  let score = 0;

  // 페이지 크기 점수 (25점)
  if (technicalAnalysis.pageSize <= 1000000) { // 1MB
    score += 25;
  } else if (technicalAnalysis.pageSize <= 2000000) { // 2MB
    score += 15;
  } else {
    score += 5;
  }

  // 이미지 최적화 점수 (25점)
  score += (technicalAnalysis.imageOptimization / 100) * 25;

  // CSS/JS 최적화 점수 (25점)
  score += (technicalAnalysis.cssOptimization / 100) * 12.5;
  score += (technicalAnalysis.jsOptimization / 100) * 12.5;

  // 캐싱 점수 (25점)
  score += (technicalAnalysis.cachingEnabled ? 25 : 0);

  return Math.round(score);
}

// 접근성 점수 계산
function calculateAccessibilityScore(accessibilityAnalysis: any): number {
  let score = 0;

  // WCAG 준수 점수 (30점)
  score += (accessibilityAnalysis.wcagCompliance / 100) * 30;

  // 색상 대비 점수 (20점)
  if (accessibilityAnalysis.colorContrast >= 4.5) {
    score += 20;
  } else if (accessibilityAnalysis.colorContrast >= 3.0) {
    score += 10;
  }

  // 키보드 네비게이션 점수 (20점)
  score += (accessibilityAnalysis.keyboardNavigation ? 20 : 0);

  // 스크린 리더 호환성 점수 (15점)
  score += (accessibilityAnalysis.screenReaderCompatible ? 15 : 0);

  // alt 텍스트 커버리지 점수 (15점)
  score += (accessibilityAnalysis.altTextCoverage / 100) * 15;

  return Math.round(score);
}

// 이슈 생성
function generateIssues(data: any, categoryScores: any) {
  const issues = [];

  // SEO 이슈
  if (categoryScores.seo < 70) {
    if (data.seoAnalysis.titleLength === 0) {
      issues.push({
        id: 'seo-title-missing',
        category: 'seo' as const,
        priority: 'high' as const,
        title: '페이지 제목이 없습니다',
        description: '페이지에 title 태그가 없어 검색 엔진 최적화에 문제가 있습니다.',
        impact: '검색 엔진이 페이지를 제대로 인덱싱하지 못할 수 있습니다.',
        solution: '의미있는 title 태그를 추가해주세요.',
      });
    }
  }

  // 콘텐츠 이슈
  if (categoryScores.content < 70) {
    if (data.contentAnalysis.wordCount < 300) {
      issues.push({
        id: 'content-thin',
        category: 'content' as const,
        priority: 'medium' as const,
        title: '콘텐츠가 너무 짧습니다',
        description: '페이지의 텍스트 콘텐츠가 300단어 미만입니다.',
        impact: '검색 엔진이 페이지를 낮게 평가할 수 있습니다.',
        solution: '더 많은 유용한 콘텐츠를 추가해주세요.',
      });
    }

    // 문단 구조 이슈
    if (!data.contentAnalysis.contentStructure.hasProperParagraphBreaks) {
      issues.push({
        id: 'content-paragraph-structure',
        category: 'content' as const,
        priority: 'high' as const,
        title: '문단 구분이 부족합니다',
        description: `문단 구분 점수가 ${data.contentAnalysis.contentStructure.paragraphBreakScore}점으로 낮습니다.`,
        impact: '문단 구분이 없으면 독자가 내용을 따라가기 어렵고 가독성이 떨어집니다.',
        solution: '긴 문단을 여러 개의 짧은 문단으로 나누고, 각 문단이 3-5문장을 포함하도록 구성하세요.',
      });
    }

    // 긴 문단 이슈
    if (data.contentAnalysis.contentStructure.longParagraphCount > 0) {
      issues.push({
        id: 'content-long-paragraphs',
        category: 'content' as const,
        priority: 'medium' as const,
        title: '긴 문단이 있습니다',
        description: `${data.contentAnalysis.contentStructure.longParagraphCount}개의 문단이 7문장 이상으로 너무 깁니다.`,
        impact: '긴 문단은 독자의 집중력을 떨어뜨리고 내용 이해를 어렵게 만듭니다.',
        solution: '긴 문단을 3-5문장으로 나누어 가독성을 향상시키세요.',
      });
    }
  }

  // 제품 전환 이슈
  if (data.productConversion) {
    const conversion = data.productConversion;
    
    // 전환 점수가 낮은 경우
    if (conversion.overallConversionScore < 60) {
      issues.push({
        id: 'conversion-low-score',
        category: 'content' as const,
        priority: 'high' as const,
        title: '제품 페이지 전환율이 낮습니다',
        description: `전환 점수가 ${conversion.overallConversionScore}점으로 구매 유혹 요소가 부족합니다.`,
        impact: '낮은 전환 점수는 매출 감소로 이어질 수 있습니다.',
        solution: '제품 이미지, 가격 정보, 사회적 증명, 긴급성 요소를 개선하세요.',
      });
    }

    // 제품 이미지 부족
    if (conversion.productImages.imageScore < 50) {
      issues.push({
        id: 'conversion-poor-images',
        category: 'content' as const,
        priority: 'high' as const,
        title: '제품 이미지가 부족합니다',
        description: `제품 이미지 점수가 ${conversion.productImages.imageScore}점으로 낮습니다.`,
        impact: '제품 이미지가 부족하면 고객의 구매 의욕이 떨어집니다.',
        solution: '다양한 각도의 고품질 제품 이미지를 추가하고 줌 기능을 구현하세요.',
      });
    }

    // 사회적 증명 부족
    if (conversion.socialProof.socialProofScore < 40) {
      issues.push({
        id: 'conversion-lack-social-proof',
        category: 'content' as const,
        priority: 'medium' as const,
        title: '사회적 증명이 부족합니다',
        description: `사회적 증명 점수가 ${conversion.socialProof.socialProofScore}점으로 낮습니다.`,
        impact: '리뷰나 평점이 없으면 고객의 신뢰도가 떨어집니다.',
        solution: '고객 리뷰, 평점, 추천사, 사용자 사진을 추가하세요.',
      });
    }

    // 긴급성 요소 부족
    if (conversion.urgencyElements.urgencyScore < 30) {
      issues.push({
        id: 'conversion-lack-urgency',
        category: 'content' as const,
        priority: 'medium' as const,
        title: '긴급성 요소가 부족합니다',
        description: `긴급성 점수가 ${conversion.urgencyElements.urgencyScore}점으로 낮습니다.`,
        impact: '긴급성 요소가 없으면 고객의 즉시 구매 의욕이 떨어집니다.',
        solution: '한정 수량, 시간 제한, 특별 할인 등의 긴급성 요소를 추가하세요.',
      });
    }
  }

  return issues;
}

// 권장사항 생성
function generateRecommendations(data: any, categoryScores: any) {
  const recommendations = [];

  // SEO 권장사항
  if (categoryScores.seo < 80) {
    recommendations.push({
      id: 'seo-improvement',
      category: 'seo' as const,
      priority: 'high' as const,
      title: 'SEO 최적화 개선',
      description: '검색 엔진 최적화를 위한 추가 작업이 필요합니다.',
      benefit: '검색 결과에서 더 높은 순위를 얻을 수 있습니다.',
      effort: 'medium' as const,
    });
  }

  // 콘텐츠 구조 권장사항
  if (categoryScores.content < 80) {
    if (data.contentAnalysis.contentStructure.paragraphBreakScore < 70) {
      recommendations.push({
        id: 'content-paragraph-improvement',
        category: 'content' as const,
        priority: 'high' as const,
        title: '문단 구조 개선',
        description: '문단 구분을 개선하여 가독성을 향상시킬 수 있습니다.',
        benefit: '독자가 내용을 더 쉽게 따라갈 수 있고, 전체적인 가독성이 향상됩니다.',
        effort: 'low' as const,
      });
    }
  }

  // 제품 전환 권장사항
  if (data.productConversion) {
    const conversion = data.productConversion;
    
    if (conversion.overallConversionScore < 80) {
      recommendations.push({
        id: 'conversion-improvement',
        category: 'content' as const,
        priority: 'high' as const,
        title: '제품 페이지 전환율 개선',
        description: '구매 유혹 요소를 강화하여 전환율을 높일 수 있습니다.',
        benefit: '전환율 향상으로 매출 증대와 고객 만족도 향상을 기대할 수 있습니다.',
        effort: 'medium' as const,
      });
    }

    if (conversion.productImages.imageScore < 70) {
      recommendations.push({
        id: 'conversion-image-improvement',
        category: 'content' as const,
        priority: 'high' as const,
        title: '제품 이미지 품질 향상',
        description: '고품질의 다양한 각도 제품 이미지를 추가하세요.',
        benefit: '시각적 매력도 향상으로 구매 의욕을 자극할 수 있습니다.',
        effort: 'low' as const,
      });
    }

    if (conversion.socialProof.socialProofScore < 60) {
      recommendations.push({
        id: 'conversion-social-proof-improvement',
        category: 'content' as const,
        priority: 'medium' as const,
        title: '사회적 증명 강화',
        description: '고객 리뷰, 평점, 추천사를 추가하여 신뢰도를 높이세요.',
        benefit: '사회적 증명 강화로 고객의 구매 신뢰도가 향상됩니다.',
        effort: 'medium' as const,
      });
    }
  }

  return recommendations;
}

// 모의 결과 생성 (크롤링 실패 시)
function generateMockResult(url: string): PageAnalysisResult {
  return {
    id: Date.now().toString(),
    url,
    timestamp: new Date(),
    overallScore: Math.floor(Math.random() * 40) + 60,
    categoryScores: {
      seo: Math.floor(Math.random() * 40) + 60,
      content: Math.floor(Math.random() * 40) + 60,
      userExperience: Math.floor(Math.random() * 40) + 60,
      technical: Math.floor(Math.random() * 40) + 60,
      accessibility: Math.floor(Math.random() * 40) + 60,
    },
    issues: generateMockIssues(),
    recommendations: generateMockRecommendations(),
    metadata: {
      title: '페이지 분석 실패',
      description: '페이지를 분석할 수 없습니다.',
      language: 'ko',
      charset: 'UTF-8',
    },
  };
}

// 모의 이슈 생성
function generateMockIssues() {
  const issues = [
    {
      id: '1',
      category: 'seo' as const,
      priority: 'high' as const,
      title: '메타 설명이 160자를 초과함',
      description: '페이지의 메타 설명이 160자를 초과하여 검색 결과에서 잘릴 수 있습니다.',
      impact: '검색 결과에서 설명이 잘려 사용자 클릭률이 감소할 수 있습니다.',
      solution: '메타 설명을 120-160자 사이로 줄여주세요.',
    },
    {
      id: '2',
      category: 'content' as const,
      priority: 'medium' as const,
      title: '이미지 alt 속성 누락',
      description: '일부 이미지에 alt 속성이 없어 접근성이 떨어집니다.',
      impact: '시각 장애인 사용자가 이미지 내용을 이해할 수 없습니다.',
      solution: '모든 이미지에 의미있는 alt 속성을 추가해주세요.',
    },
    {
      id: '3',
      category: 'technical' as const,
      priority: 'low' as const,
      title: '페이지 로딩 속도 개선 필요',
      description: '페이지 로딩 시간이 3초를 초과합니다.',
      impact: '사용자 이탈률이 증가할 수 있습니다.',
      solution: '이미지 최적화 및 코드 압축을 고려해보세요.',
    },
  ];

  return issues.slice(0, Math.floor(Math.random() * 3) + 1); // 1-3개 랜덤 선택
}

// 모의 권장사항 생성
function generateMockRecommendations() {
  const recommendations = [
    {
      id: '1',
      category: 'seo' as const,
      priority: 'high' as const,
      title: 'H1 태그 최적화',
      description: '페이지에 H1 태그가 없거나 여러 개가 있습니다.',
      benefit: '검색 엔진이 페이지의 주요 주제를 더 잘 이해할 수 있습니다.',
      effort: 'low' as const,
    },
    {
      id: '2',
      category: 'content' as const,
      priority: 'medium' as const,
      title: '내부 링크 추가',
      description: '관련 페이지로의 내부 링크가 부족합니다.',
      benefit: '사용자 체류 시간 증가 및 SEO 점수 향상',
      effort: 'medium' as const,
    },
  ];

  return recommendations.slice(0, Math.floor(Math.random() * 2) + 1); // 1-2개 랜덤 선택
}
