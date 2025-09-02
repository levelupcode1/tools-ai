'use client';

import { useState } from 'react';
import { MagnifyingGlassIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { isValidUrl, normalizeUrl } from '@/utils/helpers';
import { ERROR_MESSAGES } from '@/utils/constants';
import { analyzePage } from '@/services/api';
import type { PageAnalysisResult, AnalysisRequest } from '@/types';

interface PageAnalyzerFormProps {
  onAnalysisStart: () => void;
  onAnalysisComplete: (result: PageAnalysisResult) => void;
  isAnalyzing: boolean;
}

export function PageAnalyzerForm({ 
  onAnalysisStart, 
  onAnalysisComplete, 
  isAnalyzing 
}: PageAnalyzerFormProps) {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  const [recentUrls, setRecentUrls] = useState<string[]>([]);

  // URL 유효성 검사
  const validateUrl = (inputUrl: string): boolean => {
    if (!inputUrl.trim()) {
      setError('URL을 입력해주세요.');
      return false;
    }

    const normalizedUrl = normalizeUrl(inputUrl);
    if (!isValidUrl(normalizedUrl)) {
      setError(ERROR_MESSAGES.INVALID_URL);
      return false;
    }

    setError('');
    return true;
  };

  // 분석 시작
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateUrl(url)) {
      return;
    }

    const normalizedUrl = normalizeUrl(url);
    onAnalysisStart();

    try {
      // 최근 URL 목록에 추가
      const newRecentUrls = [normalizedUrl, ...recentUrls.filter(u => u !== normalizedUrl)].slice(0, 5);
      setRecentUrls(newRecentUrls);
      localStorage.setItem('recent-urls', JSON.stringify(newRecentUrls));

      // 실제 분석 API 호출
      const analysisRequest: AnalysisRequest = {
        url: normalizedUrl,
        options: {
          includeImages: true,
          includeLinks: true,
          includePerformance: true,
          includeAccessibility: true,
        },
      };

      const result = await analyzePage(analysisRequest);
      onAnalysisComplete(result);
      
    } catch (error: any) {
      console.error('분석 실패:', error);
      setError(error.message || ERROR_MESSAGES.ANALYSIS_FAILED);
    }
  };



  // 최근 URL 클릭 핸들러
  const handleRecentUrlClick = (recentUrl: string) => {
    setUrl(recentUrl);
    setError('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* URL 입력 필드 */}
      <div>
        <label htmlFor="url" className="block text-sm font-medium text-gray-700 mb-2">
          웹페이지 URL
        </label>
        <div className="relative">
          <input
            type="url"
            id="url"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              if (error) setError('');
            }}
            placeholder="https://example.com/product/123"
            className={`input pr-12 ${error ? 'input-error' : ''}`}
            disabled={isAnalyzing}
          />
          <div className="absolute inset-y-0 right-0 flex items-center pr-3">
            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
          </div>
        </div>
        
        {error && (
          <div className="mt-2 flex items-center text-sm text-error-600">
            <ExclamationTriangleIcon className="h-4 w-4 mr-1" />
            {error}
          </div>
        )}
      </div>

      {/* 최근 URL 목록 */}
      {recentUrls.length > 0 && !isAnalyzing && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            최근 분석한 URL
          </label>
          <div className="space-y-2">
            {recentUrls.map((recentUrl, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleRecentUrlClick(recentUrl)}
                className="w-full text-left px-3 py-2 text-sm text-gray-600 bg-gray-50 hover:bg-gray-100 rounded-md border border-gray-200 transition-colors"
              >
                {recentUrl}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 분석 옵션 */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          분석 옵션
        </label>
        <div className="grid grid-cols-2 gap-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              defaultChecked
              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
            />
            <span className="ml-2 text-sm text-gray-700">이미지 분석</span>
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              defaultChecked
              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
            />
            <span className="ml-2 text-sm text-gray-700">링크 분석</span>
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              defaultChecked
              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
            />
            <span className="ml-2 text-sm text-gray-700">성능 분석</span>
          </label>
          <label className="flex items-center">
            <input
              type="checkbox"
              defaultChecked
              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
            />
            <span className="ml-2 text-sm text-gray-700">접근성 분석</span>
          </label>
        </div>
      </div>

      {/* 분석 시작 버튼 */}
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isAnalyzing || !url.trim()}
          className="btn-primary px-8 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isAnalyzing ? (
            <div className="flex items-center">
              <div className="loading-spinner h-4 w-4 mr-2"></div>
              분석 중...
            </div>
          ) : (
            <div className="flex items-center">
              <MagnifyingGlassIcon className="h-5 w-5 mr-2" />
              페이지 분석 시작
            </div>
          )}
        </button>
      </div>

      {/* 분석 안내 */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-blue-800">
              분석 안내
            </h3>
            <div className="mt-2 text-sm text-blue-700">
              <ul className="list-disc list-inside space-y-1">
                <li>분석에는 약 30초 정도 소요됩니다.</li>
                <li>공개적으로 접근 가능한 웹페이지만 분석 가능합니다.</li>
                <li>분석 결과는 브라우저에 임시 저장됩니다.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
