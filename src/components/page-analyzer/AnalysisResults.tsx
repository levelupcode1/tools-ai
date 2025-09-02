'use client';

import { useState } from 'react';
import { 
  ChartBarIcon, 
  ExclamationTriangleIcon, 
  CheckCircleIcon,
  InformationCircleIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  EyeIcon,
  DocumentTextIcon,
  CogIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline';
import { 
  calculateOverallScore, 
  getScoreGrade, 
  getPriorityColorClass,
  groupIssuesByPriority,
  groupRecommendationsByPriority,
  formatDate
} from '@/utils/helpers';
import { ReadabilityAnalysisComponent } from './ReadabilityAnalysis';
import { ProductConversionAnalysisComponent } from './ProductConversionAnalysis';
import type { PageAnalysisResult } from '@/types';

interface AnalysisResultsProps {
  result: PageAnalysisResult;
}

export function AnalysisResults({ result }: AnalysisResultsProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'issues' | 'recommendations' | 'readability' | 'conversion'>('overview');
  
  const overallScore = calculateOverallScore(result.categoryScores);
  const scoreGrade = getScoreGrade(overallScore);
  const issuesByPriority = groupIssuesByPriority(result.issues);
  const recommendationsByPriority = groupRecommendationsByPriority(result.recommendations);

  const categoryIcons = {
    seo: ChartBarIcon,
    content: DocumentTextIcon,
    userExperience: EyeIcon,
    technical: CogIcon,
    accessibility: ShieldCheckIcon,
  };

  const categoryLabels = {
    seo: 'SEO 최적화',
    content: '콘텐츠 품질',
    userExperience: '사용자 경험',
    technical: '기술적 최적화',
    accessibility: '접근성',
  };

  const categoryWeights = {
    seo: 30,
    content: 25,
    userExperience: 20,
    technical: 15,
    accessibility: 10,
  };

  return (
    <div className="space-y-6">
      {/* 전체 점수 카드 */}
      <div className="card">
        <div className="card-body">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                분석 결과
              </h2>
              <p className="text-gray-600">
                {result.url} • {formatDate(result.timestamp)}
              </p>
            </div>
            <div className="text-right">
              <div className={`text-4xl font-bold ${scoreGrade.color}`}>
                {overallScore}
              </div>
              <div className="text-sm text-gray-500">/ 100점</div>
              <div className={`text-sm font-medium ${scoreGrade.color}`}>
                {scoreGrade.label}
              </div>
            </div>
          </div>

          {/* 점수 프로그레스 바 */}
          <div className="mb-6">
            <div className="progress-bar">
              <div 
                className={`progress-fill ${scoreGrade.color.replace('text-', 'bg-')}`}
                style={{ width: `${overallScore}%` }}
              ></div>
            </div>
          </div>

          {/* 카테고리별 점수 */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {Object.entries(result.categoryScores).map(([category, score]) => {
              const Icon = categoryIcons[category as keyof typeof categoryIcons];
              const grade = getScoreGrade(score);
              const weight = categoryWeights[category as keyof typeof categoryWeights];
              
              return (
                <div key={category} className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <Icon className="h-6 w-6 text-gray-400" />
                  </div>
                  <div className={`text-2xl font-bold ${grade.color}`}>
                    {score}
                  </div>
                  <div className="text-xs text-gray-500 mb-1">
                    {categoryLabels[category as keyof typeof categoryLabels]}
                  </div>
                  <div className="text-xs text-gray-400">
                    ({weight}점)
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 탭 네비게이션 */}
      <div className="card">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 px-6">
            {[
              { id: 'overview', label: '개요', count: null },
              { id: 'issues', label: '문제점', count: result.issues.length },
              { id: 'recommendations', label: '개선사항', count: result.recommendations.length },
              ...(result.contentAnalysis?.readabilityAnalysis ? [{ id: 'readability', label: '가독성', count: null }] : []),
              ...(result.productConversion ? [{ id: 'conversion', label: '제품 전환', count: null }] : []),
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
                {tab.count !== null && (
                  <span className={`ml-2 py-0.5 px-2 rounded-full text-xs ${
                    activeTab === tab.id
                      ? 'bg-primary-100 text-primary-600'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="card-body">
          {/* 개요 탭 */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* 페이지 메타데이터 */}
              {result.metadata && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    페이지 정보
                  </h3>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    {result.metadata.title && (
                      <div>
                        <span className="font-medium text-gray-700">제목:</span>
                        <span className="ml-2 text-gray-900">{result.metadata.title}</span>
                      </div>
                    )}
                    {result.metadata.description && (
                      <div>
                        <span className="font-medium text-gray-700">설명:</span>
                        <span className="ml-2 text-gray-900">{result.metadata.description}</span>
                      </div>
                    )}
                    {result.metadata.keywords && result.metadata.keywords.length > 0 && (
                      <div>
                        <span className="font-medium text-gray-700">키워드:</span>
                        <span className="ml-2 text-gray-900">{result.metadata.keywords.join(', ')}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* 점수 요약 */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  점수 요약
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(result.categoryScores).map(([category, score]) => {
                    const grade = getScoreGrade(score);
                    const isGood = score >= 80;
                    const isBad = score < 60;
                    
                    return (
                      <div key={category} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <span className="font-medium text-gray-700">
                          {categoryLabels[category as keyof typeof categoryLabels]}
                        </span>
                        <div className="flex items-center space-x-2">
                          {isGood && <ArrowUpIcon className="h-4 w-4 text-green-500" />}
                          {isBad && <ArrowDownIcon className="h-4 w-4 text-red-500" />}
                          <span className={`font-semibold ${grade.color}`}>
                            {score}점
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* 문제점 탭 */}
          {activeTab === 'issues' && (
            <div className="space-y-6">
              {Object.entries(issuesByPriority).map(([priority, issues]) => {
                if (issues.length === 0) return null;
                
                const colorClass = getPriorityColorClass(priority as any);
                const priorityLabels = {
                  high: '높음',
                  medium: '보통',
                  low: '낮음',
                };

                return (
                  <div key={priority}>
                    <h3 className={`text-lg font-semibold mb-4 ${colorClass.text}`}>
                      <ExclamationTriangleIcon className="h-5 w-5 inline mr-2" />
                      {priorityLabels[priority as keyof typeof priorityLabels]} 우선순위
                      <span className="ml-2 text-sm font-normal text-gray-500">
                        ({issues.length}개)
                      </span>
                    </h3>
                    
                    <div className="space-y-3">
                      {issues.map((issue) => (
                        <div key={issue.id} className={`border rounded-lg p-4 ${colorClass.bg} ${colorClass.border}`}>
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h4 className="font-medium text-gray-900 mb-2">
                                {issue.title}
                              </h4>
                              <p className="text-sm text-gray-600 mb-3">
                                {issue.description}
                              </p>
                              <div className="text-sm">
                                <span className="font-medium text-gray-700">영향도:</span>
                                <span className="ml-1 text-gray-600">{issue.impact}</span>
                              </div>
                              {issue.solution && (
                                <div className="mt-2 text-sm">
                                  <span className="font-medium text-gray-700">해결방법:</span>
                                  <span className="ml-1 text-gray-600">{issue.solution}</span>
                                </div>
                              )}
                            </div>
                            <div className="ml-4">
                              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${colorClass.bg} ${colorClass.text}`}>
                                {categoryLabels[issue.category as keyof typeof categoryLabels]}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* 개선사항 탭 */}
          {activeTab === 'recommendations' && (
            <div className="space-y-6">
              {Object.entries(recommendationsByPriority).map(([priority, recommendations]) => {
                if (recommendations.length === 0) return null;
                
                const colorClass = getPriorityColorClass(priority as any);
                const priorityLabels = {
                  high: '높음',
                  medium: '보통',
                  low: '낮음',
                };

                return (
                  <div key={priority}>
                    <h3 className={`text-lg font-semibold mb-4 ${colorClass.text}`}>
                      <CheckCircleIcon className="h-5 w-5 inline mr-2" />
                      {priorityLabels[priority as keyof typeof priorityLabels]} 우선순위
                      <span className="ml-2 text-sm font-normal text-gray-500">
                        ({recommendations.length}개)
                      </span>
                    </h3>
                    
                    <div className="space-y-3">
                      {recommendations.map((recommendation) => (
                        <div key={recommendation.id} className={`border rounded-lg p-4 ${colorClass.bg} ${colorClass.border}`}>
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h4 className="font-medium text-gray-900 mb-2">
                                {recommendation.title}
                              </h4>
                              <p className="text-sm text-gray-600 mb-3">
                                {recommendation.description}
                              </p>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                <div>
                                  <span className="font-medium text-gray-700">기대 효과:</span>
                                  <span className="ml-1 text-gray-600">{recommendation.benefit}</span>
                                </div>
                                <div>
                                  <span className="font-medium text-gray-700">구현 난이도:</span>
                                  <span className={`ml-1 px-2 py-1 rounded-full text-xs font-medium ${
                                    recommendation.effort === 'low' ? 'bg-green-100 text-green-800' :
                                    recommendation.effort === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                                    'bg-red-100 text-red-800'
                                  }`}>
                                    {recommendation.effort === 'low' ? '쉬움' :
                                     recommendation.effort === 'medium' ? '보통' : '어려움'}
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div className="ml-4">
                              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${colorClass.bg} ${colorClass.text}`}>
                                {categoryLabels[recommendation.category as keyof typeof categoryLabels]}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* 가독성 분석 탭 */}
          {activeTab === 'readability' && result.contentAnalysis?.readabilityAnalysis && (
            <div className="space-y-6">
              <ReadabilityAnalysisComponent 
                analysis={result.contentAnalysis.readabilityAnalysis}
                contentStructure={result.contentAnalysis.contentStructure}
              />
            </div>
          )}

          {/* 제품 전환 분석 탭 */}
          {activeTab === 'conversion' && result.productConversion && (
            <div className="space-y-6">
              <ProductConversionAnalysisComponent 
                analysis={result.productConversion}
                readabilityAnalysis={result.contentAnalysis?.readabilityAnalysis}
                contentStructure={result.contentAnalysis?.contentStructure}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
