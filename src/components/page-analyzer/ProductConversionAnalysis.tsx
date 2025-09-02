'use client';

import { 
  ShoppingCartIcon,
  PhotoIcon,
  CurrencyDollarIcon,
  StarIcon,
  ClockIcon,
  ShieldCheckIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  DocumentTextIcon
} from '@heroicons/react/24/outline';
import { ReadabilityAnalysisComponent } from './ReadabilityAnalysis';
import type { ProductConversionAnalysis, ReadabilityAnalysis, ContentStructure } from '@/types';

interface ProductConversionAnalysisProps {
  analysis: ProductConversionAnalysis;
  readabilityAnalysis?: ReadabilityAnalysis;
  contentStructure?: ContentStructure;
}

export function ProductConversionAnalysisComponent({ 
  analysis, 
  readabilityAnalysis, 
  contentStructure 
}: ProductConversionAnalysisProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-50';
    if (score >= 60) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return '우수';
    if (score >= 60) return '보통';
    return '개선 필요';
  };

  return (
    <div className="space-y-6">
      {/* 전체 전환 점수 */}
      <div className="card">
        <div className="card-header">
          <div className="flex items-center">
            <ShoppingCartIcon className="h-6 w-6 text-purple-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">
              제품 페이지 전환율 분석
            </h3>
          </div>
        </div>
        <div className="card-body">
          <div className="text-center">
            <div className={`text-4xl font-bold ${getScoreColor(analysis.overallConversionScore).split(' ')[0]}`}>
              {analysis.overallConversionScore}
            </div>
            <div className="text-sm text-gray-500 mb-2">전체 전환 점수</div>
            <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getScoreColor(analysis.overallConversionScore)}`}>
              {getScoreLabel(analysis.overallConversionScore)}
            </div>
          </div>
        </div>
      </div>

      {/* 가독성 분석 */}
      {readabilityAnalysis && (
        <div className="card">
          <div className="card-header">
            <div className="flex items-center">
              <DocumentTextIcon className="h-6 w-6 text-blue-600 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900">
                콘텐츠 가독성 분석
              </h3>
            </div>
          </div>
          <div className="card-body">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Flesch Reading Ease 점수 */}
              <div className="text-center">
                <div className={`text-3xl font-bold ${
                  readabilityAnalysis.fleschReadingEase >= 70 ? 'text-green-600' :
                  readabilityAnalysis.fleschReadingEase >= 50 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  {readabilityAnalysis.fleschReadingEase}
                </div>
                <div className="text-sm text-gray-500 mb-2">Flesch Reading Ease</div>
                <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  readabilityAnalysis.readabilityLevel === 'very_easy' || readabilityAnalysis.readabilityLevel === 'easy' ? 'text-green-600 bg-green-50' :
                  readabilityAnalysis.readabilityLevel === 'fairly_easy' || readabilityAnalysis.readabilityLevel === 'standard' ? 'text-blue-600 bg-blue-50' :
                  'text-red-600 bg-red-50'
                }`}>
                  {readabilityAnalysis.readabilityLevel === 'very_easy' ? '매우 쉬움' :
                   readabilityAnalysis.readabilityLevel === 'easy' ? '쉬움' :
                   readabilityAnalysis.readabilityLevel === 'fairly_easy' ? '비교적 쉬움' :
                   readabilityAnalysis.readabilityLevel === 'standard' ? '보통' :
                   readabilityAnalysis.readabilityLevel === 'fairly_difficult' ? '비교적 어려움' :
                   readabilityAnalysis.readabilityLevel === 'difficult' ? '어려움' : '매우 어려움'}
                </div>
              </div>

              {/* 대상 독자 */}
              <div className="text-center">
                <div className="text-2xl font-bold text-indigo-600">
                  {readabilityAnalysis.fleschKincaidGrade.toFixed(1)}
                </div>
                <div className="text-sm text-gray-500 mb-2">학년 수준</div>
                <div className="text-xs text-gray-600">
                  {readabilityAnalysis.targetAudience === 'general' ? '일반 대중 (5-6학년)' :
                   readabilityAnalysis.targetAudience === 'high_school' ? '고등학생 (7-9학년)' :
                   readabilityAnalysis.targetAudience === 'college' ? '대학생 (10-12학년)' :
                   readabilityAnalysis.targetAudience === 'graduate' ? '대학원생 (13-16학년)' : '전문가 (16학년+)'}
                </div>
              </div>

              {/* 문장 길이 */}
              <div className="text-center">
                <div className={`text-2xl font-bold ${
                  readabilityAnalysis.averageSentenceLength <= 20 ? 'text-green-600' :
                  readabilityAnalysis.averageSentenceLength <= 25 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  {readabilityAnalysis.averageSentenceLength}
                </div>
                <div className="text-sm text-gray-500 mb-2">평균 문장 길이</div>
                <div className="text-xs text-gray-600">단어</div>
              </div>
            </div>

            {/* 가독성 세부 지표 */}
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-900">
                  {readabilityAnalysis.complexWordsPercentage}%
                </div>
                <div className="text-xs text-gray-500">복잡한 단어</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-900">
                  {readabilityAnalysis.passiveVoicePercentage}%
                </div>
                <div className="text-xs text-gray-500">수동태</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-900">
                  {readabilityAnalysis.gunningFogIndex.toFixed(1)}
                </div>
                <div className="text-xs text-gray-500">Gunning Fog</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-900">
                  {readabilityAnalysis.smogIndex.toFixed(1)}
                </div>
                <div className="text-xs text-gray-500">SMOG Index</div>
              </div>
            </div>

            {/* 문단 구조 정보 */}
            {contentStructure && (
              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <h5 className="font-medium text-gray-900 mb-3">문단 구조</h5>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div className="text-center">
                    <div className="font-semibold text-gray-900">{contentStructure.paragraphCount}</div>
                    <div className="text-gray-500">문단 수</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-gray-900">{contentStructure.averageSentencesPerParagraph}</div>
                    <div className="text-gray-500">문단당 평균 문장</div>
                  </div>
                  <div className="text-center">
                    <div className={`font-semibold ${
                      contentStructure.paragraphBreakScore >= 70 ? 'text-green-600' :
                      contentStructure.paragraphBreakScore >= 50 ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {contentStructure.paragraphBreakScore}
                    </div>
                    <div className="text-gray-500">문단 구분 점수</div>
                  </div>
                  <div className="text-center">
                    <div className={`font-semibold ${
                      contentStructure.longParagraphCount === 0 ? 'text-green-600' :
                      contentStructure.longParagraphCount <= 2 ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {contentStructure.longParagraphCount}
                    </div>
                    <div className="text-gray-500">긴 문단 수</div>
                  </div>
                </div>
              </div>
            )}

            {/* 가독성 권장사항 */}
            {readabilityAnalysis.recommendations.length > 0 && (
              <div className="mt-6">
                <h5 className="font-medium text-gray-900 mb-3">가독성 개선 권장사항</h5>
                <div className="space-y-3">
                  {readabilityAnalysis.recommendations.slice(0, 3).map((recommendation, index) => (
                    <div key={index} className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-start">
                        <div className="flex-shrink-0 mr-2">
                          {recommendation.priority === 'high' ? (
                            <ExclamationTriangleIcon className="h-4 w-4 text-red-500" />
                          ) : (
                            <CheckCircleIcon className="h-4 w-4 text-blue-500" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-blue-800 font-medium mb-1">
                            {recommendation.type === 'sentence_length' ? '문장 길이' :
                             recommendation.type === 'word_complexity' ? '단어 복잡도' :
                             recommendation.type === 'passive_voice' ? '수동태' :
                             recommendation.type === 'paragraph_structure' ? '문단 구조' : '어휘'}
                          </p>
                          <p className="text-xs text-blue-700">{recommendation.suggestion}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 세부 분석 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* 제품 이미지 */}
        <div className="card">
          <div className="card-header">
            <div className="flex items-center">
              <PhotoIcon className="h-5 w-5 text-blue-600 mr-2" />
              <h4 className="text-md font-semibold text-gray-900">제품 이미지</h4>
            </div>
          </div>
          <div className="card-body">
            <div className="text-center mb-4">
              <div className={`text-2xl font-bold ${getScoreColor(analysis.productImages.imageScore).split(' ')[0]}`}>
                {analysis.productImages.imageScore}
              </div>
              <div className="text-xs text-gray-500">이미지 점수</div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>이미지 수:</span>
                <span className="font-medium">{analysis.productImages.imageCount}개</span>
              </div>
              <div className="flex justify-between">
                <span>메인 이미지:</span>
                <span className="font-medium">
                  {analysis.productImages.hasMainImage ? '✅' : '❌'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>다각도 이미지:</span>
                <span className="font-medium">
                  {analysis.productImages.hasMultipleAngles ? '✅' : '❌'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>줌 기능:</span>
                <span className="font-medium">
                  {analysis.productImages.hasZoomFeature ? '✅' : '❌'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>이미지 품질:</span>
                <span className="font-medium capitalize">{analysis.productImages.imageQuality}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 가격 정보 */}
        <div className="card">
          <div className="card-header">
            <div className="flex items-center">
              <CurrencyDollarIcon className="h-5 w-5 text-green-600 mr-2" />
              <h4 className="text-md font-semibold text-gray-900">가격 정보</h4>
            </div>
          </div>
          <div className="card-body">
            <div className="text-center mb-4">
              <div className={`text-2xl font-bold ${getScoreColor(analysis.pricingInfo.priceTransparency).split(' ')[0]}`}>
                {analysis.pricingInfo.priceTransparency}
              </div>
              <div className="text-xs text-gray-500">가격 투명도</div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>가격 표시:</span>
                <span className="font-medium">
                  {analysis.pricingInfo.hasPrice ? '✅' : '❌'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>원가 표시:</span>
                <span className="font-medium">
                  {analysis.pricingInfo.hasOriginalPrice ? '✅' : '❌'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>할인 정보:</span>
                <span className="font-medium">
                  {analysis.pricingInfo.hasDiscount ? '✅' : '❌'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>배송 정보:</span>
                <span className="font-medium">
                  {analysis.pricingInfo.hasShippingInfo ? '✅' : '❌'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>결제 옵션:</span>
                <span className="font-medium">
                  {analysis.pricingInfo.hasPaymentOptions ? '✅' : '❌'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 사회적 증명 */}
        <div className="card">
          <div className="card-header">
            <div className="flex items-center">
              <StarIcon className="h-5 w-5 text-yellow-600 mr-2" />
              <h4 className="text-md font-semibold text-gray-900">사회적 증명</h4>
            </div>
          </div>
          <div className="card-body">
            <div className="text-center mb-4">
              <div className={`text-2xl font-bold ${getScoreColor(analysis.socialProof.socialProofScore).split(' ')[0]}`}>
                {analysis.socialProof.socialProofScore}
              </div>
              <div className="text-xs text-gray-500">사회적 증명 점수</div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>리뷰:</span>
                <span className="font-medium">
                  {analysis.socialProof.hasReviews ? '✅' : '❌'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>평점:</span>
                <span className="font-medium">
                  {analysis.socialProof.hasRatings ? '✅' : '❌'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>추천사:</span>
                <span className="font-medium">
                  {analysis.socialProof.hasTestimonials ? '✅' : '❌'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>리뷰 수:</span>
                <span className="font-medium">{analysis.socialProof.reviewCount}개</span>
              </div>
              <div className="flex justify-between">
                <span>평균 평점:</span>
                <span className="font-medium">{analysis.socialProof.averageRating.toFixed(1)}점</span>
              </div>
            </div>
          </div>
        </div>

        {/* 긴급성 요소 */}
        <div className="card">
          <div className="card-header">
            <div className="flex items-center">
              <ClockIcon className="h-5 w-5 text-orange-600 mr-2" />
              <h4 className="text-md font-semibold text-gray-900">긴급성 요소</h4>
            </div>
          </div>
          <div className="card-body">
            <div className="text-center mb-4">
              <div className={`text-2xl font-bold ${getScoreColor(analysis.urgencyElements.urgencyScore).split(' ')[0]}`}>
                {analysis.urgencyElements.urgencyScore}
              </div>
              <div className="text-xs text-gray-500">긴급성 점수</div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>한정 수량:</span>
                <span className="font-medium">
                  {analysis.urgencyElements.hasLimitedStock ? '✅' : '❌'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>시간 제한:</span>
                <span className="font-medium">
                  {analysis.urgencyElements.hasTimeLimit ? '✅' : '❌'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>카운트다운:</span>
                <span className="font-medium">
                  {analysis.urgencyElements.hasCountdown ? '✅' : '❌'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>특별 혜택:</span>
                <span className="font-medium">
                  {analysis.urgencyElements.hasExclusiveOffer ? '✅' : '❌'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>번개 할인:</span>
                <span className="font-medium">
                  {analysis.urgencyElements.hasFlashSale ? '✅' : '❌'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 신뢰 신호 */}
        <div className="card">
          <div className="card-header">
            <div className="flex items-center">
              <ShieldCheckIcon className="h-5 w-5 text-indigo-600 mr-2" />
              <h4 className="text-md font-semibold text-gray-900">신뢰 신호</h4>
            </div>
          </div>
          <div className="card-body">
            <div className="text-center mb-4">
              <div className={`text-2xl font-bold ${getScoreColor(analysis.trustSignals.trustScore).split(' ')[0]}`}>
                {analysis.trustSignals.trustScore}
              </div>
              <div className="text-xs text-gray-500">신뢰도 점수</div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>보안 배지:</span>
                <span className="font-medium">
                  {analysis.trustSignals.hasSecurityBadges ? '✅' : '❌'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>보장:</span>
                <span className="font-medium">
                  {analysis.trustSignals.hasGuarantee ? '✅' : '❌'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>반품 정책:</span>
                <span className="font-medium">
                  {analysis.trustSignals.hasReturnPolicy ? '✅' : '❌'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>고객 서비스:</span>
                <span className="font-medium">
                  {analysis.trustSignals.hasCustomerService ? '✅' : '❌'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>회사 정보:</span>
                <span className="font-medium">
                  {analysis.trustSignals.hasCompanyInfo ? '✅' : '❌'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 제품 상세 정보 */}
        <div className="card">
          <div className="card-header">
            <div className="flex items-center">
              <CheckCircleIcon className="h-5 w-5 text-teal-600 mr-2" />
              <h4 className="text-md font-semibold text-gray-900">제품 상세 정보</h4>
            </div>
          </div>
          <div className="card-body">
            <div className="text-center mb-4">
              <div className={`text-2xl font-bold ${getScoreColor(analysis.productDetails.detailCompleteness).split(' ')[0]}`}>
                {analysis.productDetails.detailCompleteness}
              </div>
              <div className="text-xs text-gray-500">상세 정보 완성도</div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>제품 제목:</span>
                <span className="font-medium">
                  {analysis.productDetails.hasProductTitle ? '✅' : '❌'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>제품 설명:</span>
                <span className="font-medium">
                  {analysis.productDetails.hasProductDescription ? '✅' : '❌'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>제품 사양:</span>
                <span className="font-medium">
                  {analysis.productDetails.hasSpecifications ? '✅' : '❌'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>제품 특징:</span>
                <span className="font-medium">
                  {analysis.productDetails.hasFeatures ? '✅' : '❌'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>사이즈 가이드:</span>
                <span className="font-medium">
                  {analysis.productDetails.hasSizeGuide ? '✅' : '❌'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 개선 권장사항 */}
      {analysis.overallConversionScore < 80 && (
        <div className="card">
          <div className="card-header">
            <div className="flex items-center">
              <ExclamationTriangleIcon className="h-5 w-5 text-yellow-500 mr-2" />
              <h4 className="text-md font-semibold text-gray-900">
                전환율 개선 권장사항
              </h4>
            </div>
          </div>
          <div className="card-body">
            <div className="space-y-4">
              {analysis.overallConversionScore < 60 && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <h5 className="font-medium text-red-800 mb-2">🚨 긴급 개선 필요</h5>
                  <p className="text-sm text-red-700">
                    전환 점수가 매우 낮습니다. 제품 이미지, 가격 정보, 사회적 증명, 긴급성 요소를 모두 개선해야 합니다.
                  </p>
                </div>
              )}
              
              {analysis.productImages.imageScore < 70 && (
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <h5 className="font-medium text-yellow-800 mb-2">📸 제품 이미지 개선</h5>
                  <p className="text-sm text-yellow-700">
                    고품질의 다양한 각도 제품 이미지를 추가하고 줌 기능을 구현하세요.
                  </p>
                </div>
              )}

              {analysis.socialProof.socialProofScore < 60 && (
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h5 className="font-medium text-blue-800 mb-2">⭐ 사회적 증명 강화</h5>
                  <p className="text-sm text-blue-700">
                    고객 리뷰, 평점, 추천사, 사용자 사진을 추가하여 신뢰도를 높이세요.
                  </p>
                </div>
              )}

              {analysis.urgencyElements.urgencyScore < 40 && (
                <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                  <h5 className="font-medium text-orange-800 mb-2">⏰ 긴급성 요소 추가</h5>
                  <p className="text-sm text-orange-700">
                    한정 수량, 시간 제한, 특별 할인 등의 긴급성 요소를 추가하여 즉시 구매를 유도하세요.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
