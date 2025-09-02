import { NextRequest, NextResponse } from 'next/server';
import type { PageAnalysisResult, ApiResponse } from '@/types';

// 분석 기록 조회 API
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '10');
    const offset = parseInt(searchParams.get('offset') || '0');

    // 실제 구현에서는 데이터베이스에서 조회
    // 현재는 모의 데이터를 반환
    const mockHistory: PageAnalysisResult[] = generateMockHistory();

    const paginatedHistory = mockHistory.slice(offset, offset + limit);

    return NextResponse.json<ApiResponse<{
      results: PageAnalysisResult[];
      total: number;
      limit: number;
      offset: number;
    }>>({
      success: true,
      data: {
        results: paginatedHistory,
        total: mockHistory.length,
        limit,
        offset,
      },
    });

  } catch (error) {
    console.error('분석 기록 조회 오류:', error);
    
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: '분석 기록을 불러오는데 실패했습니다.',
    }, { status: 500 });
  }
}

// 분석 기록 저장 API
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { analysisResult } = body;

    if (!analysisResult) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: '분석 결과가 필요합니다.',
      }, { status: 400 });
    }

    // 실제 구현에서는 데이터베이스에 저장
    // 현재는 성공 응답만 반환
    console.log('분석 결과 저장:', analysisResult.id);

    return NextResponse.json<ApiResponse<{ id: string }>>({
      success: true,
      data: { id: analysisResult.id },
      message: '분석 결과가 저장되었습니다.',
    });

  } catch (error) {
    console.error('분석 기록 저장 오류:', error);
    
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: '분석 결과 저장에 실패했습니다.',
    }, { status: 500 });
  }
}

// 분석 기록 삭제 API
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: '삭제할 분석 ID가 필요합니다.',
      }, { status: 400 });
    }

    // 실제 구현에서는 데이터베이스에서 삭제
    console.log('분석 결과 삭제:', id);

    return NextResponse.json<ApiResponse<null>>({
      success: true,
      message: '분석 결과가 삭제되었습니다.',
    });

  } catch (error) {
    console.error('분석 기록 삭제 오류:', error);
    
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: '분석 결과 삭제에 실패했습니다.',
    }, { status: 500 });
  }
}

// 모의 분석 기록 생성
function generateMockHistory(): PageAnalysisResult[] {
  const urls = [
    'https://example.com/product/123',
    'https://example.com/about',
    'https://example.com/contact',
    'https://example.com/blog/post-1',
    'https://example.com/services',
  ];

  return urls.map((url, index) => ({
    id: `analysis-${index + 1}`,
    url,
    timestamp: new Date(Date.now() - index * 24 * 60 * 60 * 1000), // 최근 5일
    overallScore: Math.floor(Math.random() * 40) + 60,
    categoryScores: {
      seo: Math.floor(Math.random() * 40) + 60,
      content: Math.floor(Math.random() * 40) + 60,
      userExperience: Math.floor(Math.random() * 40) + 60,
      technical: Math.floor(Math.random() * 40) + 60,
      accessibility: Math.floor(Math.random() * 40) + 60,
    },
    issues: [],
    recommendations: [],
    metadata: {
      title: `샘플 페이지 ${index + 1}`,
      description: `이것은 샘플 페이지 ${index + 1}의 설명입니다.`,
    },
  }));
}
