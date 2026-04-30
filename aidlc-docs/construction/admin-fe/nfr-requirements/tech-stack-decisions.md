# Admin FE - 기술 스택 결정

## 1. 핵심 기술 스택

| 카테고리 | 기술 | 버전 | 근거 |
|----------|------|------|------|
| 런타임 | Node.js | 20 LTS | 안정적 LTS, Vite 호환 |
| 언어 | TypeScript | 5.4+ | strict 모드, 타입 안전성 |
| 프레임워크 | React | 18.3+ | 최신 안정 버전, Concurrent 기능 |
| 빌드 도구 | Vite | 5.4+ | 빠른 HMR, 최적화된 빌드 |
| UI 라이브러리 | MUI (Material UI) | 5.16+ | 풍부한 컴포넌트, 반응형 지원 |
| 상태 관리 | Zustand | 4.5+ | 경량, 간단한 API |
| 라우팅 | React Router | 6.26+ | 표준적, 중첩 라우팅 |
| HTTP 클라이언트 | Axios | 1.7+ | 인터셉터, 에러 핸들링 |
| 국제화 | react-i18next | 14+ | React 통합, 표준적 |
| i18n 코어 | i18next | 23+ | react-i18next 의존성 |
| 날짜 처리 | dayjs | 1.11+ | 경량, MUI DatePicker 호환 |

## 2. 테스트 스택

| 카테고리 | 기술 | 버전 | 근거 |
|----------|------|------|------|
| 단위 테스트 러너 | Vitest | 2.0+ | Vite 네이티브, Jest 호환 API |
| 컴포넌트 테스트 | React Testing Library | 16+ | 사용자 관점 테스트 |
| E2E 테스트 | Playwright | 1.45+ | 크로스 브라우저, 안정적 |
| Mock API | MSW (Mock Service Worker) | 2.3+ | 네트워크 레벨 Mock |

## 3. 개발 도구

| 카테고리 | 기술 | 버전 | 근거 |
|----------|------|------|------|
| 린터 | ESLint | 9+ | 코드 품질 |
| 포맷터 | Prettier | 3.3+ | 코드 스타일 통일 |
| Git 훅 | (선택) lint-staged + husky | - | 커밋 전 린트/포맷 |

## 4. 의존성 트리 요약

### dependencies
```json
{
  "react": "^18.3.0",
  "react-dom": "^18.3.0",
  "react-router-dom": "^6.26.0",
  "@mui/material": "^5.16.0",
  "@mui/icons-material": "^5.16.0",
  "@emotion/react": "^11.13.0",
  "@emotion/styled": "^11.13.0",
  "@mui/x-date-pickers": "^7.12.0",
  "zustand": "^4.5.0",
  "axios": "^1.7.0",
  "react-i18next": "^14.0.0",
  "i18next": "^23.0.0",
  "i18next-browser-languagedetector": "^8.0.0",
  "dayjs": "^1.11.0"
}
```

### devDependencies
```json
{
  "typescript": "^5.4.0",
  "vite": "^5.4.0",
  "@vitejs/plugin-react": "^4.3.0",
  "vitest": "^2.0.0",
  "@testing-library/react": "^16.0.0",
  "@testing-library/jest-dom": "^6.5.0",
  "@testing-library/user-event": "^14.5.0",
  "jsdom": "^24.0.0",
  "msw": "^2.3.0",
  "playwright": "^1.45.0",
  "@playwright/test": "^1.45.0",
  "eslint": "^9.0.0",
  "prettier": "^3.3.0",
  "@types/react": "^18.3.0",
  "@types/react-dom": "^18.3.0"
}
```

## 5. 프로젝트 설정 파일

### vite.config.ts 주요 설정
```
- React 플러그인
- 개발 서버 포트: 3001
- 프록시: /api → http://localhost:8080 (Backend)
- 빌드 타겟: esnext (Chrome 최신만)
```

### tsconfig.json 주요 설정
```
- strict: true
- target: ES2022
- module: ESNext
- jsx: react-jsx
- paths: @/* → src/*
```

## 6. 기술 결정 근거 요약

| 결정 | 대안 | 선택 이유 |
|------|------|-----------|
| MUI | Ant Design, Chakra UI | 반응형 그리드 내장, 한국어 locale, 풍부한 컴포넌트 |
| Zustand | Redux Toolkit, Context | 보일러플레이트 최소, 프로토타입에 적합한 경량 |
| Vitest | Jest | Vite 네이티브 통합, 빠른 실행 |
| Playwright | Cypress | 크로스 브라우저, 안정적 API, 병렬 실행 |
| MSW | json-server, Mirage | 네트워크 레벨 Mock, 테스트와 개발 모두 활용 |
| react-i18next | FormatJS | React 생태계 표준, 간단한 API |
| Axios | fetch | 인터셉터(토큰 자동 첨부, 401 처리), 에러 핸들링 편의 |
