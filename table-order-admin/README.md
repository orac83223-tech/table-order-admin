# 테이블오더 관리자 (Admin Frontend)

테이블오더 서비스의 관리자용 프론트엔드 애플리케이션입니다.

## 기술 스택

- **React 18** + **TypeScript** + **Vite**
- **MUI (Material UI)** — UI 컴포넌트
- **Zustand** — 상태 관리
- **React Router v6** — 라우팅
- **Axios** — HTTP 클라이언트
- **react-i18next** — 국제화 (한국어/영어)
- **MSW** — Mock API (개발용)
- **Vitest** + **React Testing Library** — 단위 테스트
- **Playwright** — E2E 테스트

## 시작하기

### 설치
```bash
npm install
```

### 개발 서버 (Mock API 모드)
```bash
VITE_USE_MOCK=true npm run dev
```
http://localhost:3001 에서 접속 가능합니다.

Mock 로그인 정보:
- 매장 식별자: `STORE001`
- 사용자명: `admin`
- 비밀번호: `admin`

### 개발 서버 (Backend 연동)
```bash
npm run dev
```
Backend API가 http://localhost:8080 에서 실행 중이어야 합니다.

### 빌드
```bash
npm run build
```

### 테스트
```bash
# 단위 테스트
npm run test

# 단위 테스트 (watch 모드)
npm run test:watch

# E2E 테스트
npm run test:e2e

# E2E 테스트 (UI 모드)
npm run test:e2e:ui
```

## 페이지 구성

| 페이지 | 경로 | 설명 |
|--------|------|------|
| 로그인 | `/login` | 관리자 로그인 |
| 대시보드 | `/dashboard` | 실시간 주문 모니터링 (SSE) |
| 메뉴 관리 | `/menus` | 카테고리/메뉴 CRUD |
| 과거 내역 | `/history` | 과거 주문 내역 조회 |

## 환경 변수

| 변수 | 기본값 | 설명 |
|------|--------|------|
| `VITE_API_BASE_URL` | `/api` | API 기본 URL |
| `VITE_USE_MOCK` | `false` | Mock API 활성화 |
| `VITE_SSE_RETRY_MAX` | `5` | SSE 최대 재시도 횟수 |
| `VITE_SSE_RETRY_INTERVAL` | `3000` | SSE 재시도 간격 (ms) |

## Docker

```bash
docker build -t table-order-admin .
docker run -p 3001:3001 table-order-admin
```
