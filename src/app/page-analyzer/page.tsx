'use client';

import { useState } from 'react';
import { PageAnalyzerForm } from '@/components/page-analyzer/PageAnalyzerForm';
import { AnalysisResults } from '@/components/page-analyzer/AnalysisResults';
import { AnalysisHistory } from '@/components/page-analyzer/AnalysisHistory';
import type { PageAnalysisResult } from '@/types';

export default function PageAnalyzerPage() {
  const [analysisResult, setAnalysisResult] = useState<PageAnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  const handleAnalysisComplete = (result: PageAnalysisResult) => {
    setAnalysisResult(result);
    setIsAnalyzing(false);
  };

  const handleAnalysisStart = () => {
    setIsAnalyzing(true);
    setAnalysisResult(null);
  };

  const handleNewAnalysis = () => {
    setAnalysisResult(null);
    setShowHistory(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 페이지 헤더 */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                상세페이지 검증 도구
              </h1>
              <p className="text-lg text-gray-600">
                웹페이지의 SEO, 콘텐츠 품질, 사용자 경험을 종합적으로 분석합니다
              </p>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowHistory(!showHistory)}
                className="btn-secondary"
              >
                분석 기록
              </button>
              {analysisResult && (
                <button
                  onClick={handleNewAnalysis}
                  className="btn-primary"
                >
                  새 분석
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 메인 콘텐츠 영역 */}
          <div className="lg:col-span-2 space-y-6">
            {/* 분석 폼 */}
            <div className="card">
              <div className="card-header">
                <h2 className="text-xl font-semibold text-gray-900">
                  페이지 URL 입력
                </h2>
                <p className="text-gray-600 mt-1">
                  분석하고자 하는 웹페이지의 URL을 입력해주세요
                </p>
              </div>
              <div className="card-body">
                <PageAnalyzerForm
                  onAnalysisStart={handleAnalysisStart}
                  onAnalysisComplete={handleAnalysisComplete}
                  isAnalyzing={isAnalyzing}
                />
              </div>
            </div>

            {/* 분석 결과 */}
            {analysisResult && (
              <div className="animate-fade-in">
                <AnalysisResults result={analysisResult} />
              </div>
            )}

            {/* 분석 중 상태 */}
            {isAnalyzing && (
              <div className="card">
                <div className="card-body text-center py-12">
                  <div className="loading-spinner mx-auto mb-4"></div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    페이지 분석 중...
                  </h3>
                  <p className="text-gray-600 mb-4">
                    AI가 페이지를 분석하고 있습니다. 잠시만 기다려주세요.
                  </p>
                  <div className="loading-dots justify-center">
                    <div></div>
                    <div></div>
                    <div></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 사이드바 */}
          <div className="space-y-6">
            {/* 분석 가이드 */}
            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-semibold text-gray-900">
                  분석 가이드
                </h3>
              </div>
              <div className="card-body">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">분석 항목</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• SEO 최적화 (30점)</li>
                      <li>• 콘텐츠 품질 (25점)</li>
                      <li>• 사용자 경험 (20점)</li>
                      <li>• 기술적 최적화 (15점)</li>
                      <li>• 접근성 (10점)</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">점수 기준</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• 90-100점: 우수</li>
                      <li>• 80-89점: 양호</li>
                      <li>• 70-79점: 보통</li>
                      <li>• 60-69점: 미흡</li>
                      <li>• 0-59점: 나쁨</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* 빠른 팁 */}
            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-semibold text-gray-900">
                  빠른 팁
                </h3>
              </div>
              <div className="card-body">
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <h4 className="font-medium text-blue-900 mb-1">
                      SEO 최적화
                    </h4>
                    <p className="text-sm text-blue-700">
                      제목은 30-60자, 설명은 120-160자로 작성하세요.
                    </p>
                  </div>
                  
                  <div className="p-3 bg-green-50 rounded-lg">
                    <h4 className="font-medium text-green-900 mb-1">
                      콘텐츠 품질
                    </h4>
                    <p className="text-sm text-green-700">
                      최소 300자 이상의 고품질 콘텐츠를 작성하세요.
                    </p>
                  </div>
                  
                  <div className="p-3 bg-yellow-50 rounded-lg">
                    <h4 className="font-medium text-yellow-900 mb-1">
                      페이지 속도
                    </h4>
                    <p className="text-sm text-yellow-700">
                      페이지 로딩 시간을 3초 이내로 유지하세요.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 분석 기록 (사이드바) */}
            {showHistory && (
              <div className="card">
                <div className="card-header">
                  <h3 className="text-lg font-semibold text-gray-900">
                    최근 분석 기록
                  </h3>
                </div>
                <div className="card-body">
                  <AnalysisHistory 
                    onSelectResult={setAnalysisResult}
                    compact={true}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
