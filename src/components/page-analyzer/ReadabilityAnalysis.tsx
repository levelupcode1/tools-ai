'use client';

import { 
  DocumentTextIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';
import { 
  getReadabilityColorClass, 
  getTargetAudienceDescription,
  getPriorityColorClass 
} from '@/utils/helpers';
import type { ReadabilityAnalysis, ContentStructure } from '@/types';

interface ReadabilityAnalysisProps {
  analysis: ReadabilityAnalysis;
  contentStructure?: ContentStructure;
}

export function ReadabilityAnalysisComponent({ analysis, contentStructure }: ReadabilityAnalysisProps) {
  const readabilityColorClass = getReadabilityColorClass(analysis.readabilityLevel);
  const audienceDescription = getTargetAudienceDescription(analysis.targetAudience);

  return (
    <div className="space-y-6">
      {/* 가독성 개요 */}
      <div className="card">
        <div className="card-header">
          <div className="flex items-center">
            <DocumentTextIcon className="h-6 w-6 text-blue-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">
              가독성 분석
            </h3>
          </div>
        </div>
        <div className="card-body">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Flesch Reading Ease 점수 */}
            <div className="text-center">
              <div className={`text-3xl font-bold ${readabilityColorClass.split(' ')[0]}`}>
                {analysis.fleschReadingEase}
              </div>
              <div className="text-sm text-gray-500 mb-2">Flesch Reading Ease</div>
              <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${readabilityColorClass}`}>
                {getReadabilityLevelLabel(analysis.readabilityLevel)}
              </div>
            </div>

            {/* 대상 독자 */}
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">
                {getGradeLevelLabel(analysis.fleschKincaidGrade)}
              </div>
              <div className="text-sm text-gray-500 mb-2">학년 수준</div>
              <div className="text-xs text-gray-600">
                {audienceDescription}
              </div>
            </div>

            {/* 문장 길이 */}
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">
                {analysis.averageSentenceLength}
              </div>
              <div className="text-sm text-gray-500 mb-2">평균 문장 길이</div>
              <div className="text-xs text-gray-600">단어</div>
            </div>
          </div>
        </div>
      </div>

      {/* 상세 지표 */}
      <div className="card">
        <div className="card-header">
          <h4 className="text-md font-semibold text-gray-900">
            상세 가독성 지표
          </h4>
        </div>
        <div className="card-body">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-lg font-semibold text-gray-900">
                {analysis.gunningFogIndex}
              </div>
              <div className="text-xs text-gray-500">Gunning Fog</div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-lg font-semibold text-gray-900">
                {analysis.smogIndex}
              </div>
              <div className="text-xs text-gray-500">SMOG Index</div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-lg font-semibold text-gray-900">
                {analysis.complexWordsPercentage}%
              </div>
              <div className="text-xs text-gray-500">복잡한 단어</div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-lg font-semibold text-gray-900">
                {analysis.passiveVoicePercentage}%
              </div>
              <div className="text-xs text-gray-500">수동태</div>
            </div>
          </div>
        </div>
      </div>

      {/* 문단 구조 분석 */}
      {contentStructure && (
        <div className="card">
          <div className="card-header">
            <div className="flex items-center">
              <DocumentTextIcon className="h-5 w-5 text-purple-600 mr-2" />
              <h4 className="text-md font-semibold text-gray-900">
                문단 구조 분석
              </h4>
            </div>
          </div>
          <div className="card-body">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* 문단 구분 점수 */}
              <div className="text-center">
                <div className={`text-2xl font-bold ${
                  contentStructure.paragraphBreakScore >= 70 ? 'text-green-600' :
                  contentStructure.paragraphBreakScore >= 50 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  {contentStructure.paragraphBreakScore}
                </div>
                <div className="text-xs text-gray-500 mb-1">문단 구분 점수</div>
                <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  contentStructure.hasProperParagraphBreaks ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'
                }`}>
                  {contentStructure.hasProperParagraphBreaks ? '양호' : '개선 필요'}
                </div>
              </div>

              {/* 문단 수 */}
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {contentStructure.paragraphCount}
                </div>
                <div className="text-xs text-gray-500">문단 수</div>
              </div>

              {/* 평균 문장 수 */}
              <div className="text-center">
                <div className="text-2xl font-bold text-indigo-600">
                  {contentStructure.averageSentencesPerParagraph}
                </div>
                <div className="text-xs text-gray-500">문단당 평균 문장</div>
              </div>

              {/* 긴 문단 수 */}
              <div className="text-center">
                <div className={`text-2xl font-bold ${
                  contentStructure.longParagraphCount === 0 ? 'text-green-600' :
                  contentStructure.longParagraphCount <= 2 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  {contentStructure.longParagraphCount}
                </div>
                <div className="text-xs text-gray-500">긴 문단 수 (7문장+)</div>
              </div>
            </div>

            {/* 문단 구조 권장사항 */}
            {!contentStructure.hasProperParagraphBreaks && (
              <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-start">
                  <ExclamationTriangleIcon className="h-5 w-5 text-yellow-600 mr-2 mt-0.5" />
                  <div>
                    <h5 className="font-medium text-yellow-800 mb-1">문단 구조 개선 필요</h5>
                    <p className="text-sm text-yellow-700">
                      문단 구분이 부족하여 가독성이 떨어집니다. 긴 문단을 3-5문장으로 나누어 독자가 내용을 더 쉽게 따라갈 수 있도록 개선하세요.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 가독성 개선 권장사항 */}
      {analysis.recommendations.length > 0 && (
        <div className="card">
          <div className="card-header">
            <div className="flex items-center">
              <ExclamationTriangleIcon className="h-5 w-5 text-yellow-500 mr-2" />
              <h4 className="text-md font-semibold text-gray-900">
                가독성 개선 권장사항
              </h4>
            </div>
          </div>
          <div className="card-body">
            <div className="space-y-4">
              {analysis.recommendations.map((recommendation, index) => {
                const colorClass = getPriorityColorClass(recommendation.priority);
                const icon = getRecommendationIcon(recommendation.type);
                
                return (
                  <div key={index} className={`border rounded-lg p-4 ${colorClass.bg} ${colorClass.border}`}>
                    <div className="flex items-start">
                      <div className="flex-shrink-0 mr-3">
                        {icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h5 className={`font-medium ${colorClass.text}`}>
                            {getRecommendationTypeLabel(recommendation.type)}
                          </h5>
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${colorClass.bg} ${colorClass.text}`}>
                            {recommendation.priority === 'high' ? '높음' : 
                             recommendation.priority === 'medium' ? '보통' : '낮음'}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">
                          {recommendation.description}
                        </p>
                        <div className="text-sm">
                          <div className="font-medium text-gray-700 mb-1">개선 방법:</div>
                          <p className="text-gray-600 mb-2">{recommendation.suggestion}</p>
                          <div className="font-medium text-gray-700 mb-1">기대 효과:</div>
                          <p className="text-gray-600">{recommendation.impact}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 가독성 팁 */}
      <div className="card">
        <div className="card-header">
          <div className="flex items-center">
            <InformationCircleIcon className="h-5 w-5 text-blue-500 mr-2" />
            <h4 className="text-md font-semibold text-gray-900">
              가독성 향상 팁
            </h4>
          </div>
        </div>
        <div className="card-body">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h5 className="font-medium text-gray-900">문장 구조</h5>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• 문장을 20단어 이하로 유지하세요</li>
                <li>• 한 문장에 하나의 아이디어만 담으세요</li>
                <li>• 능동태를 사용하여 명확하게 표현하세요</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h5 className="font-medium text-gray-900">단어 선택</h5>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• 일상적인 단어를 사용하세요</li>
                <li>• 전문용어는 설명과 함께 사용하세요</li>
                <li>• 불필요한 형용사와 부사를 줄이세요</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 가독성 등급 라벨
function getReadabilityLevelLabel(level: ReadabilityAnalysis['readabilityLevel']): string {
  const labels = {
    very_easy: '매우 쉬움',
    easy: '쉬움',
    fairly_easy: '약간 쉬움',
    standard: '보통',
    fairly_difficult: '약간 어려움',
    difficult: '어려움',
    very_difficult: '매우 어려움',
  };
  return labels[level];
}

// 학년 수준 라벨
function getGradeLevelLabel(grade: number): string {
  if (grade <= 6) return '초등학교';
  if (grade <= 9) return '중학교';
  if (grade <= 12) return '고등학교';
  if (grade <= 16) return '대학교';
  return '대학원';
}

// 권장사항 타입별 아이콘
function getRecommendationIcon(type: string) {
  switch (type) {
    case 'sentence_length':
      return <DocumentTextIcon className="h-5 w-5 text-blue-500" />;
    case 'word_complexity':
      return <ExclamationTriangleIcon className="h-5 w-5 text-orange-500" />;
    case 'passive_voice':
      return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
    case 'paragraph_structure':
      return <DocumentTextIcon className="h-5 w-5 text-purple-500" />;
    case 'vocabulary':
      return <InformationCircleIcon className="h-5 w-5 text-indigo-500" />;
    default:
      return <InformationCircleIcon className="h-5 w-5 text-gray-500" />;
  }
}

// 권장사항 타입별 라벨
function getRecommendationTypeLabel(type: string): string {
  const labels = {
    sentence_length: '문장 길이',
    word_complexity: '단어 복잡성',
    passive_voice: '수동태 사용',
    paragraph_structure: '문단 구조',
    vocabulary: '어휘 선택',
  };
  return labels[type as keyof typeof labels] || type;
}
