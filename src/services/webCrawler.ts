import puppeteer, { Browser, Page } from 'puppeteer';
import * as cheerio from 'cheerio';
import { analyzeReadability } from '@/utils/helpers';
import type { 
  PageMetadata, 
  SEOAnalysis, 
  ContentAnalysis, 
  TechnicalAnalysis,
  AccessibilityAnalysis,
  HeadingStructure,
  ImageAnalysis,
  LinkAnalysis,
  MetaTagAnalysis,
  ContentStructure,
  ProductConversionAnalysis,
  ProductImageAnalysis,
  ProductDetailsAnalysis,
  PricingAnalysis,
  SocialProofAnalysis,
  UrgencyAnalysis,
  TrustSignalAnalysis
} from '@/types';

export interface CrawledPageData {
  url: string;
  title: string;
  html: string;
  text: string;
  metadata: PageMetadata;
  seoAnalysis: SEOAnalysis;
  contentAnalysis: ContentAnalysis;
  technicalAnalysis: TechnicalAnalysis;
  accessibilityAnalysis: AccessibilityAnalysis;
  productConversion?: ProductConversionAnalysis;
  loadTime: number;
  pageSize: number;
}

export class WebCrawler {
  private browser: Browser | null = null;

  async initialize(): Promise<void> {
    if (!this.browser) {
      this.browser = await puppeteer.launch({
        headless: true,
        args: [
          '--no-sandbox',
          '--disable-setuid-sandbox',
          '--disable-dev-shm-usage',
          '--disable-accelerated-2d-canvas',
          '--no-first-run',
          '--no-zygote',
          '--disable-gpu'
        ]
      });
    }
  }

  async crawlPage(url: string): Promise<CrawledPageData> {
    if (!this.browser) {
      await this.initialize();
    }

    const page = await this.browser!.newPage();
    
    try {
      // 페이지 로딩 시간 측정
      const startTime = Date.now();
      
      // User-Agent 설정
      await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36');
      
      // 페이지 로드
      await page.goto(url, { 
        waitUntil: 'networkidle2',
        timeout: 30000 
      });

      const loadTime = Date.now() - startTime;

      // HTML 콘텐츠 가져오기
      const html = await page.content();
      const $ = cheerio.load(html);

      // 텍스트 콘텐츠 추출
      const text = this.extractTextContent($);

      // 메타데이터 추출
      const metadata = this.extractMetadata($, url);

      // SEO 분석
      const seoAnalysis = this.analyzeSEO($, text);

      // 콘텐츠 분석
      const contentAnalysis = this.analyzeContent($, text);

      // 기술적 분석
      const technicalAnalysis = this.analyzeTechnical($, html, loadTime);

      // 접근성 분석
      const accessibilityAnalysis = this.analyzeAccessibility($);

      // 제품 전환 분석 (제품 페이지인 경우)
      const productConversion = this.analyzeProductConversion($, html);

      // 페이지 크기 계산
      const pageSize = Buffer.byteLength(html, 'utf8');

      return {
        url,
        title: metadata.title || '',
        html,
        text,
        metadata,
        seoAnalysis,
        contentAnalysis,
        technicalAnalysis,
        accessibilityAnalysis,
        productConversion,
        loadTime,
        pageSize,
      };

    } finally {
      await page.close();
    }
  }

  private extractTextContent($: cheerio.Root): string {
    // 스크립트와 스타일 태그 제거
    $('script, style, nav, header, footer, aside').remove();
    
    // 텍스트 추출
    const text = $('body').text()
      .replace(/\s+/g, ' ')
      .trim();
    
    return text;
  }

  private extractMetadata($: cheerio.Root, url: string): PageMetadata {
    const title = $('title').text().trim();
    const description = $('meta[name="description"]').attr('content') || '';
    const keywords = $('meta[name="keywords"]').attr('content')?.split(',').map(k => k.trim()) || [];
    const ogTitle = $('meta[property="og:title"]').attr('content') || '';
    const ogDescription = $('meta[property="og:description"]').attr('content') || '';
    const ogImage = $('meta[property="og:image"]').attr('content') || '';
    const canonicalUrl = $('link[rel="canonical"]').attr('href') || '';
    const robots = $('meta[name="robots"]').attr('content') || '';
    const viewport = $('meta[name="viewport"]').attr('content') || '';
    const language = $('html').attr('lang') || '';
    const charset = $('meta[charset]').attr('charset') || '';

    return {
      title,
      description,
      keywords,
      ogTitle,
      ogDescription,
      ogImage,
      canonicalUrl,
      robots,
      viewport,
      language,
      charset,
    };
  }

  private analyzeSEO($: cheerio.Root, text: string): SEOAnalysis {
    const title = $('title').text().trim();
    const description = $('meta[name="description"]').attr('content') || '';

    // 헤딩 구조 분석
    const headingStructure = this.analyzeHeadingStructure($);

    // 이미지 분석
    const imageAnalysis = this.analyzeImages($);

    // 링크 분석
    const linkAnalysis = this.analyzeLinks($);

    // 메타 태그 분석
    const metaTags = this.analyzeMetaTags($);

    return {
      titleLength: title.length,
      descriptionLength: description.length,
      headingStructure,
      imageAnalysis,
      linkAnalysis,
      metaTags,
    };
  }

  private analyzeHeadingStructure($: cheerio.Root): HeadingStructure {
    const h1Count = $('h1').length;
    const h2Count = $('h2').length;
    const h3Count = $('h3').length;
    const h4Count = $('h4').length;
    const h5Count = $('h5').length;
    const h6Count = $('h6').length;
    const hasH1 = h1Count > 0;
    const h1Text = $('h1').first().text().trim();

    // 헤딩 구조 점수 계산
    let structureScore = 0;
    if (hasH1 && h1Count === 1) structureScore += 40;
    if (h2Count > 0) structureScore += 20;
    if (h3Count > 0) structureScore += 15;
    if (h4Count > 0) structureScore += 10;
    if (h5Count > 0) structureScore += 10;
    if (h6Count > 0) structureScore += 5;

    return {
      h1Count,
      h2Count,
      h3Count,
      h4Count,
      h5Count,
      h6Count,
      hasH1,
      h1Text,
      structureScore,
    };
  }

  private analyzeImages($: cheerio.Root): ImageAnalysis {
    const images = $('img');
    const totalImages = images.length;
    const imagesWithAlt = images.filter((_, img) => !!$(img).attr('alt')).length;
    const imagesWithoutAlt = totalImages - imagesWithAlt;

    // 이미지 크기 분석 (간단한 버전)
    const largeImages = images.filter((_, img) => {
      const src = $(img).attr('src');
      return !!(src && (src.includes('large') || src.includes('big') || src.includes('high')));
    }).length;

    const optimizedImages = images.filter((_, img) => {
      const src = $(img).attr('src');
      return !!(src && (src.includes('webp') || src.includes('avif')));
    }).length;

    const altTextQuality = totalImages > 0 ? (imagesWithAlt / totalImages) * 100 : 100;

    return {
      totalImages,
      imagesWithAlt,
      imagesWithoutAlt,
      largeImages,
      optimizedImages,
      altTextQuality,
    };
  }

  private analyzeLinks($: cheerio.Root): LinkAnalysis {
    const links = $('a[href]');
    const internalLinks = links.filter((_, link) => {
      const href = $(link).attr('href');
      return !!(href && !href.startsWith('http') && !href.startsWith('//'));
    }).length;

    const externalLinks = links.filter((_, link) => {
      const href = $(link).attr('href');
      return !!(href && (href.startsWith('http') || href.startsWith('//')));
    }).length;

    const noFollowLinks = links.filter((_, link) => {
      const rel = $(link).attr('rel');
      return !!(rel && rel.includes('nofollow'));
    }).length;

    const linkDensity = links.length / Math.max($('body').text().length / 100, 1);

    return {
      internalLinks,
      externalLinks,
      brokenLinks: 0, // 실제로는 링크 상태를 확인해야 함
      noFollowLinks,
      linkDensity,
    };
  }

  private analyzeMetaTags($: cheerio.Root): MetaTagAnalysis {
    return {
      hasTitle: $('title').length > 0,
      hasDescription: $('meta[name="description"]').length > 0,
      hasKeywords: $('meta[name="keywords"]').length > 0,
      hasOpenGraph: $('meta[property^="og:"]').length > 0,
      hasTwitterCard: $('meta[name^="twitter:"]').length > 0,
      hasCanonical: $('link[rel="canonical"]').length > 0,
      hasRobots: $('meta[name="robots"]').length > 0,
    };
  }

  private analyzeContent($: cheerio.Root, text: string): ContentAnalysis {
    const words = text.split(/\s+/).filter(word => word.length > 0);
    const wordCount = words.length;

    // 가독성 분석
    const readabilityAnalysis = analyzeReadability(text);

    // 키워드 밀도 분석 (간단한 버전)
    const keywordDensity: Record<string, number> = {};
    const commonWords = ['the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by'];
    
    words.forEach(word => {
      const cleanWord = word.toLowerCase().replace(/[^\w]/g, '');
      if (cleanWord.length > 3 && !commonWords.includes(cleanWord)) {
        keywordDensity[cleanWord] = (keywordDensity[cleanWord] || 0) + 1;
      }
    });

    // 콘텐츠 구조 분석
    const contentStructure = this.analyzeContentStructure($);

    return {
      wordCount,
      readabilityScore: readabilityAnalysis.fleschReadingEase,
      readabilityAnalysis,
      keywordDensity,
      contentStructure,
      duplicateContent: false, // 실제로는 중복 콘텐츠 검사 필요
      thinContent: wordCount < 300,
    };
  }

  private analyzeContentStructure($: cheerio.Root): ContentStructure {
    const paragraphs = $('p');
    const lists = $('ul, ol');
    const bulletPoints = $('li').length;

    const hasIntroduction = paragraphs.first().text().length > 100;
    const hasConclusion = paragraphs.last().text().length > 100;
    const paragraphCount = paragraphs.length;
    const averageParagraphLength = paragraphCount > 0 ? 
      paragraphs.get().reduce((sum, p) => sum + $(p).text().length, 0) / paragraphCount : 0;

    // 문단 구조 분석
    const paragraphAnalysis = this.analyzeParagraphStructure(paragraphs, $);

    return {
      hasIntroduction,
      hasConclusion,
      paragraphCount,
      averageParagraphLength,
      bulletPoints,
      numberedLists: $('ol').length,
      hasProperParagraphBreaks: paragraphAnalysis.hasProperBreaks,
      paragraphBreakScore: paragraphAnalysis.breakScore,
      longParagraphCount: paragraphAnalysis.longParagraphCount,
      averageSentencesPerParagraph: paragraphAnalysis.averageSentencesPerParagraph,
    };
  }

  /**
   * 문단 구조 분석
   */
  private analyzeParagraphStructure(paragraphs: any, $: cheerio.Root) {
    const paragraphCount = paragraphs.length;
    
    if (paragraphCount === 0) {
      return {
        hasProperBreaks: false,
        breakScore: 0,
        longParagraphCount: 0,
        averageSentencesPerParagraph: 0,
      };
    }

    let totalSentences = 0;
    let longParagraphCount = 0;
    let properBreakCount = 0;

    paragraphs.each((_: number, paragraph: cheerio.Element) => {
      const text = $(paragraph).text().trim();
      if (!text) return;

      // 문장 수 계산 (간단한 방법: 마침표, 느낌표, 물음표로 구분)
      const sentences = text.split(/[.!?]+/).filter((s: string) => s.trim().length > 0);
      const sentenceCount = sentences.length;
      totalSentences += sentenceCount;

      // 긴 문단 체크 (7문장 이상)
      if (sentenceCount >= 7) {
        longParagraphCount++;
      }

      // 적절한 문단 구분 체크 (3-5문장이 이상적)
      if (sentenceCount >= 3 && sentenceCount <= 5) {
        properBreakCount++;
      }
    });

    const averageSentencesPerParagraph = totalSentences / paragraphCount;
    
    // 문단 구분 점수 계산
    let breakScore = 0;
    
    // 문단이 충분히 있는지 (최소 3개 이상)
    if (paragraphCount >= 3) {
      breakScore += 30;
    } else if (paragraphCount >= 2) {
      breakScore += 15;
    }

    // 적절한 문단 구분 비율
    const properBreakRatio = properBreakCount / paragraphCount;
    breakScore += properBreakRatio * 40;

    // 긴 문단이 적은지 (20% 이하)
    const longParagraphRatio = longParagraphCount / paragraphCount;
    if (longParagraphRatio <= 0.2) {
      breakScore += 20;
    } else if (longParagraphRatio <= 0.4) {
      breakScore += 10;
    }

    // 평균 문장 수가 적절한지 (3-5문장)
    if (averageSentencesPerParagraph >= 3 && averageSentencesPerParagraph <= 5) {
      breakScore += 10;
    } else if (averageSentencesPerParagraph >= 2 && averageSentencesPerParagraph <= 6) {
      breakScore += 5;
    }

    return {
      hasProperBreaks: breakScore >= 70,
      breakScore: Math.round(breakScore),
      longParagraphCount,
      averageSentencesPerParagraph: Math.round(averageSentencesPerParagraph * 100) / 100,
    };
  }

  private analyzeTechnical($: cheerio.Root, html: string, loadTime: number): TechnicalAnalysis {
    const pageSize = Buffer.byteLength(html, 'utf8');
    
    // CSS 크기 분석
    const cssSize = $('style').get().reduce((size, style) => 
      size + $(style).html()?.length || 0, 0);

    // JS 크기 분석
    const jsSize = $('script').get().reduce((size, script) => 
      size + $(script).html()?.length || 0, 0);

    // 이미지 최적화 분석
    const images = $('img');
    const optimizedImages = images.filter((_, img) => {
      const src = $(img).attr('src');
      return !!(src && (src.includes('webp') || src.includes('avif')));
    }).length;

    const imageOptimization = images.length > 0 ? (optimizedImages / images.length) * 100 : 100;

    return {
      pageSize,
      imageOptimization,
      cssOptimization: cssSize < 100000 ? 100 : 50, // 100KB 기준
      jsOptimization: jsSize < 200000 ? 100 : 50, // 200KB 기준
      cachingEnabled: $('meta[http-equiv="Cache-Control"]').length > 0,
      compressionEnabled: false, // 실제로는 헤더 확인 필요
      httpsEnabled: false, // URL에서 확인
      sitemapExists: false, // robots.txt에서 확인 필요
      robotsTxtExists: false, // 실제 확인 필요
    };
  }

  private analyzeAccessibility($: cheerio.Root): AccessibilityAnalysis {
    const images = $('img');
    const imagesWithAlt = images.filter((_, img) => !!$(img).attr('alt')).length;
    const altTextCoverage = images.length > 0 ? (imagesWithAlt / images.length) * 100 : 100;

    // 색상 대비 분석 (간단한 버전)
    const colorContrast = 4.5; // 실제로는 색상 분석 필요

    // 키보드 네비게이션 지원
    const keyboardNavigation = $('a, button, input, select, textarea').length > 0;

    // 스크린 리더 호환성
    const screenReaderCompatible = $('[aria-label], [aria-labelledby], [role]').length > 0;

    // 헤딩 구조
    const headingStructure = $('h1, h2, h3, h4, h5, h6').length > 0;

    // 폼 라벨
    const formLabels = $('input, select, textarea').filter((_, input) => {
      const id = $(input).attr('id');
      return !!(id && $(`label[for="${id}"]`).length > 0);
    }).length;

    return {
      wcagCompliance: 70, // 실제로는 WCAG 가이드라인 확인 필요
      colorContrast,
      keyboardNavigation,
      screenReaderCompatible,
      altTextCoverage,
      headingStructure,
      formLabels: formLabels > 0,
    };
  }

  /**
   * 제품 전환 분석 (구매 유혹 요소 분석)
   */
  private analyzeProductConversion($: cheerio.Root, html: string): ProductConversionAnalysis | undefined {
    // 제품 페이지인지 확인 (가격, 구매 버튼, 제품 이미지 등이 있는지)
    const hasPrice = this.hasPriceElements($);
    const hasBuyButton = this.hasBuyButtons($);
    const hasProductImages = this.hasProductImages($);
    
    // 제품 페이지가 아닌 경우 undefined 반환
    if (!hasPrice && !hasBuyButton && !hasProductImages) {
      return undefined;
    }

    // 각 요소별 분석
    const productImages = this.analyzeProductImages($);
    const productDetails = this.analyzeProductDetails($);
    const pricingInfo = this.analyzePricingInfo($);
    const socialProof = this.analyzeSocialProof($);
    const urgencyElements = this.analyzeUrgencyElements($);
    const trustSignals = this.analyzeTrustSignals($);

    // 전체 전환 점수 계산
    const overallConversionScore = this.calculateConversionScore({
      productImages,
      productDetails,
      pricingInfo,
      socialProof,
      urgencyElements,
      trustSignals,
    });

    return {
      productImages,
      productDetails,
      pricingInfo,
      socialProof,
      urgencyElements,
      trustSignals,
      overallConversionScore,
    };
  }

  /**
   * 제품 페이지 여부 확인
   */
  private hasPriceElements($: cheerio.Root): boolean {
    const priceSelectors = [
      '.price', '.product-price', '.cost', '.amount',
      '[class*="price"]', '[class*="cost"]', '[class*="amount"]',
      '[data-price]', '[data-cost]'
    ];
    
    return priceSelectors.some(selector => $(selector).length > 0);
  }

  private hasBuyButtons($: cheerio.Root): boolean {
    const buyButtonTexts = ['구매', '장바구니', '주문', '결제', 'buy', 'cart', 'order', 'checkout'];
    const buttons = $('button, input[type="button"], input[type="submit"], a');
    
    return buttons.toArray().some(button => {
      const text = $(button).text().toLowerCase();
      return buyButtonTexts.some(buyText => text.includes(buyText));
    });
  }

  private hasProductImages($: cheerio.Root): boolean {
    const productImageSelectors = [
      '.product-image', '.product-photo', '.item-image',
      '[class*="product"] img', '[class*="item"] img'
    ];
    
    return productImageSelectors.some(selector => $(selector).length > 0);
  }

  /**
   * 제품 이미지 분석
   */
  private analyzeProductImages($: cheerio.Root): ProductImageAnalysis {
    const images = $('img');
    const productImages = images.filter((_, img) => {
      const src = $(img).attr('src') || '';
      const alt = $(img).attr('alt') || '';
      return src.includes('product') || src.includes('item') || 
             alt.includes('product') || alt.includes('상품');
    });

    const imageCount = productImages.length;
    const hasMainImage = imageCount > 0;
    const hasMultipleAngles = imageCount >= 3;
    const hasZoomFeature = $('[class*="zoom"], [data-zoom]').length > 0;
    
    // 이미지 품질 추정 (크기 기반)
    let imageQuality: 'high' | 'medium' | 'low' = 'low';
    if (imageCount >= 5) imageQuality = 'high';
    else if (imageCount >= 2) imageQuality = 'medium';

    // 이미지 점수 계산
    let imageScore = 0;
    if (hasMainImage) imageScore += 30;
    if (hasMultipleAngles) imageScore += 25;
    if (hasZoomFeature) imageScore += 20;
    if (imageQuality === 'high') imageScore += 15;
    if (imageCount >= 3) imageScore += 10;

    return {
      imageCount,
      hasMainImage,
      hasMultipleAngles,
      hasZoomFeature,
      imageQuality,
      imageSize: 0, // 실제로는 이미지 크기 계산 필요
      imageScore: Math.min(imageScore, 100),
    };
  }

  /**
   * 제품 상세 정보 분석
   */
  private analyzeProductDetails($: cheerio.Root): ProductDetailsAnalysis {
    const hasProductTitle = $('h1, .product-title, .item-title').length > 0;
    const hasProductDescription = $('.product-description, .item-description, .description').length > 0;
    const hasSpecifications = $('.specifications, .specs, .details').length > 0;
    const hasFeatures = $('.features, .benefits, .highlights').length > 0;
    const hasBenefits = $('.benefits, .advantages').length > 0;
    const hasSizeGuide = $('.size-guide, .size-chart').length > 0;
    const hasCareInstructions = $('.care, .instructions, .guide').length > 0;

    // 상세 정보 완성도 계산
    const details = [hasProductTitle, hasProductDescription, hasSpecifications, 
                    hasFeatures, hasBenefits, hasSizeGuide, hasCareInstructions];
    const detailCompleteness = (details.filter(Boolean).length / details.length) * 100;

    return {
      hasProductTitle,
      hasProductDescription,
      hasSpecifications,
      hasFeatures,
      hasBenefits,
      hasSizeGuide,
      hasCareInstructions,
      detailCompleteness: Math.round(detailCompleteness),
    };
  }

  /**
   * 가격 정보 분석
   */
  private analyzePricingInfo($: cheerio.Root): PricingAnalysis {
    const hasPrice = this.hasPriceElements($);
    const hasOriginalPrice = $('.original-price, .old-price, .was-price').length > 0;
    const hasDiscount = $('.discount, .sale, .off').length > 0;
    const hasShippingInfo = $('.shipping, .delivery, .배송').length > 0;
    const hasPaymentOptions = $('.payment, .결제').length > 0;
    const hasInstallmentInfo = $('.installment, .할부').length > 0;

    // 가격 투명도 계산
    let priceTransparency = 0;
    if (hasPrice) priceTransparency += 40;
    if (hasOriginalPrice) priceTransparency += 15;
    if (hasDiscount) priceTransparency += 15;
    if (hasShippingInfo) priceTransparency += 15;
    if (hasPaymentOptions) priceTransparency += 10;
    if (hasInstallmentInfo) priceTransparency += 5;

    return {
      hasPrice,
      hasOriginalPrice,
      hasDiscount,
      hasShippingInfo,
      hasPaymentOptions,
      hasInstallmentInfo,
      priceTransparency: Math.min(priceTransparency, 100),
    };
  }

  /**
   * 사회적 증명 분석
   */
  private analyzeSocialProof($: cheerio.Root): SocialProofAnalysis {
    const hasReviews = $('.reviews, .review, .리뷰').length > 0;
    const hasRatings = $('.rating, .stars, .점수').length > 0;
    const hasTestimonials = $('.testimonial, .추천').length > 0;
    const hasUserPhotos = $('.user-photo, .customer-photo').length > 0;
    const hasInfluencerEndorsement = $('.influencer, .인플루언서').length > 0;
    const hasMediaMentions = $('.media, .언론').length > 0;

    // 리뷰 수 추정
    const reviewCount = $('.review-item, .review').length;
    const averageRating = this.extractAverageRating($);

    // 사회적 증명 점수 계산
    let socialProofScore = 0;
    if (hasReviews) socialProofScore += 30;
    if (hasRatings) socialProofScore += 25;
    if (hasTestimonials) socialProofScore += 20;
    if (hasUserPhotos) socialProofScore += 10;
    if (hasInfluencerEndorsement) socialProofScore += 10;
    if (hasMediaMentions) socialProofScore += 5;

    return {
      hasReviews,
      hasRatings,
      hasTestimonials,
      hasUserPhotos,
      hasInfluencerEndorsement,
      hasMediaMentions,
      reviewCount,
      averageRating,
      socialProofScore: Math.min(socialProofScore, 100),
    };
  }

  /**
   * 긴급성 요소 분석
   */
  private analyzeUrgencyElements($: cheerio.Root): UrgencyAnalysis {
    const hasLimitedStock = $('.limited, .stock, .재고').length > 0;
    const hasTimeLimit = $('.time-limit, .deadline, .마감').length > 0;
    const hasCountdown = $('.countdown, .timer, .타이머').length > 0;
    const hasExclusiveOffer = $('.exclusive, .특별').length > 0;
    const hasFlashSale = $('.flash, .번개').length > 0;

    // 긴급성 점수 계산
    let urgencyScore = 0;
    if (hasLimitedStock) urgencyScore += 30;
    if (hasTimeLimit) urgencyScore += 25;
    if (hasCountdown) urgencyScore += 20;
    if (hasExclusiveOffer) urgencyScore += 15;
    if (hasFlashSale) urgencyScore += 10;

    return {
      hasLimitedStock,
      hasTimeLimit,
      hasCountdown,
      hasExclusiveOffer,
      hasFlashSale,
      urgencyScore: Math.min(urgencyScore, 100),
    };
  }

  /**
   * 신뢰 신호 분석
   */
  private analyzeTrustSignals($: cheerio.Root): TrustSignalAnalysis {
    const hasSecurityBadges = $('.security, .ssl, .보안').length > 0;
    const hasGuarantee = $('.guarantee, .보장').length > 0;
    const hasReturnPolicy = $('.return, .반품').length > 0;
    const hasCustomerService = $('.customer-service, .고객센터').length > 0;
    const hasCompanyInfo = $('.company, .회사').length > 0;
    const hasCertifications = $('.certification, .인증').length > 0;

    // 신뢰도 점수 계산
    let trustScore = 0;
    if (hasSecurityBadges) trustScore += 25;
    if (hasGuarantee) trustScore += 20;
    if (hasReturnPolicy) trustScore += 20;
    if (hasCustomerService) trustScore += 15;
    if (hasCompanyInfo) trustScore += 10;
    if (hasCertifications) trustScore += 10;

    return {
      hasSecurityBadges,
      hasGuarantee,
      hasReturnPolicy,
      hasCustomerService,
      hasCompanyInfo,
      hasCertifications,
      trustScore: Math.min(trustScore, 100),
    };
  }

  /**
   * 평균 평점 추출
   */
  private extractAverageRating($: cheerio.Root): number {
    const ratingElements = $('.rating, .stars, .점수');
    if (ratingElements.length === 0) return 0;

    // 간단한 평점 추출 (실제로는 더 정교한 로직 필요)
    const ratingText = ratingElements.first().text();
    const ratingMatch = ratingText.match(/(\d+\.?\d*)/);
    return ratingMatch ? parseFloat(ratingMatch[1]) : 0;
  }

  /**
   * 전체 전환 점수 계산
   */
  private calculateConversionScore(analysis: {
    productImages: ProductImageAnalysis;
    productDetails: ProductDetailsAnalysis;
    pricingInfo: PricingAnalysis;
    socialProof: SocialProofAnalysis;
    urgencyElements: UrgencyAnalysis;
    trustSignals: TrustSignalAnalysis;
  }): number {
    const weights = {
      productImages: 0.20,    // 20% - 제품 이미지
      productDetails: 0.15,   // 15% - 제품 상세 정보
      pricingInfo: 0.20,      // 20% - 가격 정보
      socialProof: 0.20,      // 20% - 사회적 증명
      urgencyElements: 0.15,  // 15% - 긴급성 요소
      trustSignals: 0.10,     // 10% - 신뢰 신호
    };

    const score = 
      analysis.productImages.imageScore * weights.productImages +
      analysis.productDetails.detailCompleteness * weights.productDetails +
      analysis.pricingInfo.priceTransparency * weights.pricingInfo +
      analysis.socialProof.socialProofScore * weights.socialProof +
      analysis.urgencyElements.urgencyScore * weights.urgencyElements +
      analysis.trustSignals.trustScore * weights.trustSignals;

    return Math.round(score);
  }

  async close(): Promise<void> {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
    }
  }
}

// 싱글톤 인스턴스
export const webCrawler = new WebCrawler();
