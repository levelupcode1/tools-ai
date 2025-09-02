# AI Work Assistant Tools

AI 기술을 활용한 회사 업무 보조 툴 플랫폼입니다. 웹페이지 분석, SEO 최적화, 콘텐츠 품질 검사 등 다양한 기능을 제공합니다.

## 🚀 주요 기능

### 상세페이지 검증 도구 (현재 구현됨)
- **SEO 최적화 분석**: 메타데이터, 헤딩 구조, 키워드 밀도 분석
- **콘텐츠 품질 검사**: 가독성, 구조, 중복 콘텐츠 분석
- **사용자 경험 평가**: 페이지 로딩 속도, 모바일 최적화, 네비게이션 구조
- **기술적 최적화**: 이미지 최적화, 코드 압축, 캐싱 분석
- **접근성 검사**: WCAG 준수, 색상 대비, 키보드 네비게이션

### 향후 추가 예정 기능
- 🖼️ **이미지 최적화 도구**: 이미지 압축 및 포맷 변환
- 📊 **키워드 분석기**: 키워드 밀도 및 경쟁사 분석
- ✍️ **콘텐츠 생성 도구**: AI 기반 제품 설명 자동 생성
- 📱 **소셜미디어 최적화**: 소셜미디어 공유 최적화
- 📈 **성능 모니터링**: 웹사이트 성능 지속적 모니터링

## 🛠️ 기술 스택

### 프론트엔드
- **Next.js 14** - React 기반 풀스택 프레임워크
- **TypeScript** - 타입 안전성
- **Tailwind CSS** - 유틸리티 우선 CSS 프레임워크
- **Headless UI** - 접근성 중심 UI 컴포넌트
- **Heroicons** - 아이콘 라이브러리

### 백엔드 (Next.js API Routes)
- **Next.js API Routes** - 풀스택 백엔드
- **MongoDB** - 분석 결과 저장 (향후 구현)
- **Redis** - 캐싱 시스템 (향후 구현)
- **Puppeteer** - 웹 크롤링 (향후 구현)
- **OpenAI GPT API** - AI 분석 (향후 구현)

### 개발 도구
- **ESLint** - 코드 품질 관리
- **Prettier** - 코드 포맷팅
- **TypeScript** - 정적 타입 검사

## 📁 프로젝트 구조

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes (백엔드)
│   │   ├── analyze-page/      # 페이지 분석 API
│   │   ├── analysis-history/  # 분석 기록 API
│   │   └── save-analysis/     # 분석 저장 API
│   ├── globals.css        # 전역 스타일
│   ├── layout.tsx         # 루트 레이아웃
│   ├── page.tsx           # 메인 페이지
│   └── page-analyzer/     # 상세페이지 검증 도구
├── components/            # 재사용 가능한 컴포넌트
│   ├── common/           # 공통 컴포넌트
│   ├── page-analyzer/    # 페이지 분석 관련 컴포넌트
│   └── future-tools/     # 향후 추가될 도구들
├── services/             # API 서비스 클라이언트
├── types/                # TypeScript 타입 정의
└── utils/                # 유틸리티 함수
│   ├── constants.ts      # 상수 정의
│   └── helpers.ts        # 헬퍼 함수
```

## 🚀 시작하기

### 필수 요구사항
- Node.js 18.0.0 이상
- npm 또는 yarn

### 설치 및 실행

1. **저장소 클론**
   ```bash
   git clone <repository-url>
   cd tools-ai
   ```

2. **의존성 설치**
   ```bash
   npm install
   # 또는
   yarn install
   ```

3. **개발 서버 실행**
   ```bash
   npm run dev
   # 또는
   yarn dev
   ```

4. **브라우저에서 확인**
   ```
   http://localhost:3000
   ```

### 빌드 및 배포

```bash
# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start

# 타입 체크
npm run type-check

# 린트 검사
npm run lint
```

## 📊 분석 기준

### 점수 체계 (100점 만점)
- **SEO 최적화**: 30점
- **콘텐츠 품질**: 25점
- **사용자 경험**: 20점
- **기술적 최적화**: 15점
- **접근성**: 10점

### 점수 등급
- **90-100점**: 우수 (Excellent)
- **80-89점**: 양호 (Good)
- **70-79점**: 보통 (Fair)
- **60-69점**: 미흡 (Poor)
- **0-59점**: 나쁨 (Bad)

## 🎯 사용 방법

### 상세페이지 검증 도구

1. **URL 입력**: 분석하고자 하는 웹페이지의 URL을 입력
2. **분석 옵션 선택**: 이미지, 링크, 성능, 접근성 분석 옵션 선택
3. **분석 실행**: "페이지 분석 시작" 버튼 클릭
4. **결과 확인**: 
   - 전체 점수 및 카테고리별 점수 확인
   - 문제점 및 개선사항 검토
   - 구체적인 해결방안 확인

### 분석 결과 해석

- **개요 탭**: 전체 점수, 카테고리별 점수, 페이지 메타데이터
- **문제점 탭**: 우선순위별 문제점과 해결방안
- **개선사항 탭**: 우선순위별 권장사항과 기대효과

## 🔧 개발 가이드

### 컴포넌트 개발
- TypeScript를 사용하여 타입 안전성 확보
- Tailwind CSS로 일관된 디자인 시스템 적용
- 접근성(a11y) 고려한 컴포넌트 설계

### 코드 스타일
- ESLint + Prettier로 코드 품질 관리
- 의미있는 변수명과 함수명 사용
- 한글 주석으로 코드 설명 추가

### 상태 관리
- React hooks를 활용한 로컬 상태 관리
- 로컬 스토리지를 활용한 데이터 영속성
- 향후 Redux Toolkit 도입 예정

## 📈 향후 계획

### Phase 1 (4주) - MVP 개발 ✅
- [x] 기본 웹사이트 구조 설정
- [x] 상세페이지 검증 도구 개발
- [x] 기본 UI/UX 구현
- [ ] AI 분석 엔진 통합

### Phase 2 (2주) - 개선 및 최적화
- [ ] 성능 최적화
- [ ] 사용자 피드백 반영
- [ ] 에러 처리 강화
- [ ] 모바일 반응형 최적화

### Phase 3 (4주) - 확장 기능
- [ ] 사용자 계정 시스템
- [ ] 분석 결과 저장/관리
- [ ] 대시보드 기능
- [ ] API 문서화

### Phase 4 (지속적) - 추가 도구 개발
- [ ] 이미지 최적화 도구
- [ ] SEO 키워드 분석기
- [ ] 콘텐츠 생성 도구
- [ ] 기타 업무 보조 도구

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 `LICENSE` 파일을 참조하세요.

## 📞 문의

프로젝트에 대한 문의사항이나 제안사항이 있으시면 언제든지 연락주세요.

- 이메일: contact@aiworkassistant.com
- GitHub Issues: [Issues 페이지](https://github.com/your-username/tools-ai/issues)

## 🙏 감사의 말

이 프로젝트는 다음과 같은 오픈소스 프로젝트들의 도움을 받아 개발되었습니다:

- [Next.js](https://nextjs.org/)
- [React](https://reactjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [Heroicons](https://heroicons.com/)

---

**AI Work Assistant Tools** - AI 기술로 업무 효율성을 높이는 통합 플랫폼
