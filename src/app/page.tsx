'use client';

import { useState } from 'react';
import Link from 'next/link';
import { TOOLS } from '@/utils/constants';
import { 
  MagnifyingGlassIcon, 
  ChartBarIcon, 
  PhotoIcon, 
  PencilIcon,
  SparklesIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

export default function HomePage() {
  const [hoveredTool, setHoveredTool] = useState<string | null>(null);

  return (
    <div className="min-h-screen">
      {/* 히어로 섹션 */}
      <section className="bg-gradient-to-br from-primary-50 to-primary-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-800 text-sm font-medium">
                <SparklesIcon className="h-4 w-4 mr-2" />
                AI 기반 업무 보조 툴
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              <span className="text-gradient">AI Work Assistant</span>
              <br />
              <span className="text-gray-700">Tools</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              AI 기술을 활용하여 웹페이지 분석, SEO 최적화, 콘텐츠 생성 등 
              다양한 업무를 자동화하고 효율성을 높이는 통합 플랫폼입니다.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/page-analyzer"
                className="btn-primary text-lg px-8 py-3 inline-flex items-center"
              >
                <MagnifyingGlassIcon className="h-5 w-5 mr-2" />
                상세페이지 검증 시작하기
                <ArrowRightIcon className="h-5 w-5 ml-2" />
              </Link>
              
              <Link 
                href="/tools"
                className="btn-secondary text-lg px-8 py-3"
              >
                모든 도구 보기
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 주요 기능 섹션 */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              강력한 AI 기반 분석 도구
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              웹페이지의 SEO, 콘텐츠 품질, 사용자 경험을 종합적으로 분석하여 
              구체적인 개선 방안을 제시합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* SEO 분석 */}
            <div className="card p-8 text-center hover:shadow-medium transition-shadow">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <ChartBarIcon className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                SEO 최적화 분석
              </h3>
              <p className="text-gray-600 mb-6">
                메타데이터, 헤딩 구조, 키워드 밀도 등을 분석하여 
                검색 엔진 최적화 상태를 평가합니다.
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li className="flex items-center justify-center">
                  <CheckCircleIcon className="h-4 w-4 text-green-500 mr-2" />
                  메타 태그 최적화
                </li>
                <li className="flex items-center justify-center">
                  <CheckCircleIcon className="h-4 w-4 text-green-500 mr-2" />
                  헤딩 구조 분석
                </li>
                <li className="flex items-center justify-center">
                  <CheckCircleIcon className="h-4 w-4 text-green-500 mr-2" />
                  키워드 밀도 검사
                </li>
              </ul>
            </div>

            {/* 콘텐츠 품질 */}
            <div className="card p-8 text-center hover:shadow-medium transition-shadow">
              <div className="w-16 h-16 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <PencilIcon className="h-8 w-8 text-success-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                콘텐츠 품질 검사
              </h3>
              <p className="text-gray-600 mb-6">
                텍스트 가독성, 구조, 중복 콘텐츠 등을 분석하여 
                콘텐츠의 품질을 평가합니다.
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li className="flex items-center justify-center">
                  <CheckCircleIcon className="h-4 w-4 text-green-500 mr-2" />
                  가독성 점수
                </li>
                <li className="flex items-center justify-center">
                  <CheckCircleIcon className="h-4 w-4 text-green-500 mr-2" />
                  콘텐츠 구조 분석
                </li>
                <li className="flex items-center justify-center">
                  <CheckCircleIcon className="h-4 w-4 text-green-500 mr-2" />
                  중복 콘텐츠 검사
                </li>
              </ul>
            </div>

            {/* 성능 최적화 */}
            <div className="card p-8 text-center hover:shadow-medium transition-shadow">
              <div className="w-16 h-16 bg-warning-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <PhotoIcon className="h-8 w-8 text-warning-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                성능 최적화
              </h3>
              <p className="text-gray-600 mb-6">
                페이지 로딩 속도, 이미지 최적화, 기술적 요소를 분석하여 
                웹사이트 성능을 개선합니다.
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li className="flex items-center justify-center">
                  <CheckCircleIcon className="h-4 w-4 text-green-500 mr-2" />
                  로딩 속도 측정
                </li>
                <li className="flex items-center justify-center">
                  <CheckCircleIcon className="h-4 w-4 text-green-500 mr-2" />
                  이미지 최적화
                </li>
                <li className="flex items-center justify-center">
                  <CheckCircleIcon className="h-4 w-4 text-green-500 mr-2" />
                  기술적 최적화
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 도구 목록 섹션 */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              사용 가능한 도구들
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              다양한 업무 상황에 맞는 AI 기반 도구들을 제공합니다. 
              지금 바로 시작하거나 향후 출시 예정인 도구들을 확인해보세요.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TOOLS.map((tool) => (
              <div
                key={tool.id}
                className={`card p-6 transition-all duration-300 ${
                  tool.isAvailable 
                    ? 'hover:shadow-medium cursor-pointer' 
                    : 'opacity-75'
                }`}
                onMouseEnter={() => setHoveredTool(tool.id)}
                onMouseLeave={() => setHoveredTool(null)}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="text-3xl">{tool.icon}</div>
                  <div className="flex items-center space-x-2">
                    {tool.isAvailable ? (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-success-100 text-success-800">
                        <CheckCircleIcon className="h-3 w-3 mr-1" />
                        사용 가능
                      </span>
                    ) : tool.isComingSoon ? (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-warning-100 text-warning-800">
                        <ClockIcon className="h-3 w-3 mr-1" />
                        출시 예정
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        개발 중
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {tool.name}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4">
                  {tool.description}
                </p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-xs text-gray-500">
                    <ClockIcon className="h-3 w-3 mr-1" />
                    예상 소요 시간: {tool.estimatedTime}
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">주요 기능:</h4>
                  <ul className="text-xs text-gray-600 space-y-1">
                    {tool.features.slice(0, 3).map((feature, index) => (
                      <li key={index} className="flex items-center">
                        <div className="w-1 h-1 bg-primary-500 rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                    {tool.features.length > 3 && (
                      <li className="text-gray-400">
                        +{tool.features.length - 3}개 더
                      </li>
                    )}
                  </ul>
                </div>

                {tool.isAvailable ? (
                  <Link
                    href={`/${tool.id}`}
                    className="btn-primary w-full text-sm py-2"
                  >
                    지금 시작하기
                  </Link>
                ) : (
                  <button
                    disabled
                    className="btn-secondary w-full text-sm py-2 opacity-50 cursor-not-allowed"
                  >
                    {tool.isComingSoon ? '출시 예정' : '개발 중'}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA 섹션 */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            지금 바로 시작해보세요
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            무료로 웹페이지를 분석하고 개선점을 확인해보세요. 
            AI가 제안하는 구체적인 개선 방안으로 웹사이트 성능을 향상시키세요.
          </p>
          <Link
            href="/page-analyzer"
            className="inline-flex items-center px-8 py-3 border border-transparent text-lg font-medium rounded-md text-primary-600 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white transition-colors"
          >
            <MagnifyingGlassIcon className="h-5 w-5 mr-2" />
            무료로 분석 시작하기
          </Link>
        </div>
      </section>
    </div>
  );
}
