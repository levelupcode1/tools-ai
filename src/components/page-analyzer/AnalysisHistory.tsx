'use client';

import { useState, useEffect } from 'react';
import { 
  ClockIcon, 
  TrashIcon, 
  EyeIcon,
  ChartBarIcon,
  CalendarIcon
} from '@heroicons/react/24/outline';
import { formatRelativeTime, loadFromLocalStorage, saveToLocalStorage } from '@/utils/helpers';
import { STORAGE_KEYS } from '@/utils/constants';
import { getAnalysisHistory, deleteAnalysisFromHistory } from '@/services/api';
import type { PageAnalysisResult } from '@/types';

interface AnalysisHistoryProps {
  onSelectResult?: (result: PageAnalysisResult) => void;
  compact?: boolean;
}

export function AnalysisHistory({ onSelectResult, compact = false }: AnalysisHistoryProps) {
  const [history, setHistory] = useState<PageAnalysisResult[]>([]);
  const [selectedResult, setSelectedResult] = useState<string | null>(null);

  // 분석 기록 불러오기
  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      // API에서 분석 기록 불러오기
      const apiHistory = await getAnalysisHistory(compact ? 5 : 10, 0);
      setHistory(apiHistory.results);
    } catch (error) {
      console.error('API에서 분석 기록 불러오기 실패, 로컬 스토리지 사용:', error);
      // API 실패 시 로컬 스토리지에서 불러오기
      const savedHistory = loadFromLocalStorage<PageAnalysisResult[]>(STORAGE_KEYS.ANALYSIS_HISTORY, []);
      setHistory(savedHistory);
    }
  };

  // 분석 기록 저장
  const saveHistory = (newHistory: PageAnalysisResult[]) => {
    setHistory(newHistory);
    saveToLocalStorage(STORAGE_KEYS.ANALYSIS_HISTORY, newHistory);
  };

  // 분석 기록 삭제
  const deleteResult = async (resultId: string) => {
    try {
      // API에서 삭제
      await deleteAnalysisFromHistory(resultId);
      
      // 로컬 상태 업데이트
      const newHistory = history.filter(result => result.id !== resultId);
      setHistory(newHistory);
      saveToLocalStorage(STORAGE_KEYS.ANALYSIS_HISTORY, newHistory);
      
      if (selectedResult === resultId) {
        setSelectedResult(null);
      }
    } catch (error) {
      console.error('분석 기록 삭제 실패:', error);
      // API 실패 시 로컬에서만 삭제
      const newHistory = history.filter(result => result.id !== resultId);
      saveHistory(newHistory);
      
      if (selectedResult === resultId) {
        setSelectedResult(null);
      }
    }
  };

  // 모든 기록 삭제
  const clearAllHistory = () => {
    if (window.confirm('모든 분석 기록을 삭제하시겠습니까?')) {
      saveHistory([]);
      setSelectedResult(null);
    }
  };

  // 결과 선택
  const handleSelectResult = (result: PageAnalysisResult) => {
    setSelectedResult(result.id);
    onSelectResult?.(result);
  };

  // 점수 등급에 따른 색상 클래스
  const getScoreColorClass = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-50';
    if (score >= 80) return 'text-blue-600 bg-blue-50';
    if (score >= 70) return 'text-yellow-600 bg-yellow-50';
    if (score >= 60) return 'text-orange-600 bg-orange-50';
    return 'text-red-600 bg-red-50';
  };

  if (history.length === 0) {
    return (
      <div className="text-center py-8">
        <ChartBarIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          분석 기록이 없습니다
        </h3>
        <p className="text-gray-600">
          페이지를 분석하면 여기에 기록이 저장됩니다.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* 헤더 */}
      {!compact && (
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">
            분석 기록
          </h3>
          <button
            onClick={clearAllHistory}
            className="text-sm text-red-600 hover:text-red-700 flex items-center"
          >
            <TrashIcon className="h-4 w-4 mr-1" />
            전체 삭제
          </button>
        </div>
      )}

      {/* 기록 목록 */}
      <div className="space-y-3">
        {history.slice(0, compact ? 5 : 10).map((result) => {
          const isSelected = selectedResult === result.id;
          const scoreColorClass = getScoreColorClass(result.overallScore);
          
          return (
            <div
              key={result.id}
              className={`border rounded-lg p-4 cursor-pointer transition-all ${
                isSelected 
                  ? 'border-primary-500 bg-primary-50' 
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
              onClick={() => handleSelectResult(result)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  {/* URL */}
                  <div className="flex items-center mb-2">
                    <div className="text-sm font-medium text-gray-900 truncate">
                      {result.url}
                    </div>
                    {isSelected && (
                      <EyeIcon className="h-4 w-4 text-primary-600 ml-2 flex-shrink-0" />
                    )}
                  </div>

                  {/* 메타데이터 */}
                  <div className="flex items-center text-xs text-gray-500 mb-2">
                    <CalendarIcon className="h-3 w-3 mr-1" />
                    {formatRelativeTime(result.timestamp)}
                  </div>

                  {/* 점수 */}
                  <div className="flex items-center space-x-2">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${scoreColorClass}`}>
                      {result.overallScore}점
                    </span>
                    <span className="text-xs text-gray-500">
                      {result.issues.length}개 문제점
                    </span>
                  </div>
                </div>

                {/* 액션 버튼 */}
                <div className="flex items-center space-x-2 ml-4">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteResult(result.id);
                    }}
                    className="text-gray-400 hover:text-red-600 p-1"
                    title="삭제"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* 카테고리별 점수 (컴팩트 모드가 아닐 때만) */}
              {!compact && (
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <div className="grid grid-cols-5 gap-2 text-xs">
                    {Object.entries(result.categoryScores).map(([category, score]) => (
                      <div key={category} className="text-center">
                        <div className="font-medium text-gray-700">
                          {category === 'seo' ? 'SEO' :
                           category === 'content' ? '콘텐츠' :
                           category === 'userExperience' ? 'UX' :
                           category === 'technical' ? '기술' :
                           '접근성'}
                        </div>
                        <div className={`font-semibold ${getScoreColorClass(score).split(' ')[0]}`}>
                          {score}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 더 보기 버튼 (컴팩트 모드일 때) */}
      {compact && history.length > 5 && (
        <div className="text-center">
          <button className="text-sm text-primary-600 hover:text-primary-700">
            더 많은 기록 보기 ({history.length - 5}개 더)
          </button>
        </div>
      )}

      {/* 통계 정보 (컴팩트 모드가 아닐 때만) */}
      {!compact && history.length > 0 && (
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {history.length}
              </div>
              <div className="text-sm text-gray-500">총 분석</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {Math.round(history.reduce((sum, result) => sum + result.overallScore, 0) / history.length)}
              </div>
              <div className="text-sm text-gray-500">평균 점수</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">
                {history.reduce((sum, result) => sum + result.issues.length, 0)}
              </div>
              <div className="text-sm text-gray-500">총 문제점</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
