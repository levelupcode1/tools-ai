import axios from 'axios';
import type { 
  PageAnalysisResult, 
  AnalysisRequest, 
  ApiResponse 
} from '@/types';

// API 기본 설정
const api = axios.create({
  baseURL: '/api',
  timeout: 30000, // 30초 타임아웃
  headers: {
    'Content-Type': 'application/json',
  },
});

// 요청 인터셉터
api.interceptors.request.use(
  (config) => {
    // 요청 로깅
    console.log(`API 요청: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('API 요청 오류:', error);
    return Promise.reject(error);
  }
);

// 응답 인터셉터
api.interceptors.response.use(
  (response) => {
    // 응답 로깅
    console.log(`API 응답: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('API 응답 오류:', error);
    
    // 에러 메시지 처리
    if (error.response?.data?.error) {
      error.message = error.response.data.error;
    } else if (error.code === 'ECONNABORTED') {
      error.message = '요청 시간이 초과되었습니다.';
    } else if (!navigator.onLine) {
      error.message = '인터넷 연결을 확인해주세요.';
    }
    
    return Promise.reject(error);
  }
);

// 페이지 분석 API
export const analyzePage = async (
  request: AnalysisRequest
): Promise<PageAnalysisResult> => {
  try {
    const response = await api.post<ApiResponse<PageAnalysisResult>>(
      '/analyze-page',
      request
    );

    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || '분석에 실패했습니다.');
    }

    return response.data.data;
  } catch (error: any) {
    console.error('페이지 분석 오류:', error);
    throw new Error(error.message || '페이지 분석에 실패했습니다.');
  }
};

// 분석 기록 조회 API
export const getAnalysisHistory = async (
  limit: number = 10,
  offset: number = 0
): Promise<{
  results: PageAnalysisResult[];
  total: number;
  limit: number;
  offset: number;
}> => {
  try {
    const response = await api.get<ApiResponse<{
      results: PageAnalysisResult[];
      total: number;
      limit: number;
      offset: number;
    }>>('/analysis-history', {
      params: { limit, offset },
    });

    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || '분석 기록 조회에 실패했습니다.');
    }

    return response.data.data;
  } catch (error: any) {
    console.error('분석 기록 조회 오류:', error);
    throw new Error(error.message || '분석 기록을 불러오는데 실패했습니다.');
  }
};

// 분석 결과 저장 API
export const saveAnalysis = async (
  analysisResult: PageAnalysisResult,
  userId?: string
): Promise<{ id: string }> => {
  try {
    const response = await api.post<ApiResponse<{ id: string }>>(
      '/save-analysis',
      { analysisResult, userId }
    );

    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || '분석 결과 저장에 실패했습니다.');
    }

    return response.data.data;
  } catch (error: any) {
    console.error('분석 결과 저장 오류:', error);
    throw new Error(error.message || '분석 결과 저장에 실패했습니다.');
  }
};

// 분석 결과 업데이트 API
export const updateAnalysis = async (
  id: string,
  updates: Partial<PageAnalysisResult>,
  userId?: string
): Promise<PageAnalysisResult> => {
  try {
    const response = await api.put<ApiResponse<PageAnalysisResult>>(
      '/save-analysis',
      { id, updates, userId }
    );

    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || '분석 결과 업데이트에 실패했습니다.');
    }

    return response.data.data;
  } catch (error: any) {
    console.error('분석 결과 업데이트 오류:', error);
    throw new Error(error.message || '분석 결과 업데이트에 실패했습니다.');
  }
};

// 분석 결과 삭제 API
export const deleteAnalysis = async (
  id: string,
  userId?: string
): Promise<void> => {
  try {
    const response = await api.delete<ApiResponse<null>>('/save-analysis', {
      params: { id, userId },
    });

    if (!response.data.success) {
      throw new Error(response.data.error || '분석 결과 삭제에 실패했습니다.');
    }
  } catch (error: any) {
    console.error('분석 결과 삭제 오류:', error);
    throw new Error(error.message || '분석 결과 삭제에 실패했습니다.');
  }
};

// 분석 기록 삭제 API (analysis-history 엔드포인트)
export const deleteAnalysisFromHistory = async (
  id: string
): Promise<void> => {
  try {
    const response = await api.delete<ApiResponse<null>>('/analysis-history', {
      params: { id },
    });

    if (!response.data.success) {
      throw new Error(response.data.error || '분석 기록 삭제에 실패했습니다.');
    }
  } catch (error: any) {
    console.error('분석 기록 삭제 오류:', error);
    throw new Error(error.message || '분석 기록 삭제에 실패했습니다.');
  }
};

// API 상태 확인
export const checkApiHealth = async (): Promise<boolean> => {
  try {
    const response = await api.get('/health');
    return response.status === 200;
  } catch (error) {
    console.error('API 상태 확인 오류:', error);
    return false;
  }
};

// 에러 타입 정의
export class ApiError extends Error {
  constructor(
    message: string,
    public status?: number,
    public code?: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

// API 클라이언트 인스턴스 내보내기
export default api;
