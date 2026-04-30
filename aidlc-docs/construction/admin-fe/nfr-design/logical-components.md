# Admin FE - 논리적 컴포넌트

## 1. 논리적 컴포넌트 다이어그램

```
+------------------------------------------------------------------+
|                        Admin FE Application                       |
+------------------------------------------------------------------+
|                                                                    |
|  +------------------+  +------------------+  +------------------+  |
|  |   Auth Layer     |  |   SSE Layer      |  |   i18n Layer     |  |
|  |                  |  |                  |  |                  |  |
|  | - JWT 관리       |  | - EventSource    |  | - react-i18next  |  |
|  | - 토큰 인터셉터  |  | - 재연결 로직    |  | - 언어 감지      |  |
|  | - 자동 로그아웃  |  | - 이벤트 디스패치|  | - ko/en 번역     |  |
|  +------------------+  +------------------+  +------------------+  |
|                                                                    |
|  +------------------+  +------------------+  +------------------+  |
|  |   API Layer      |  |   State Layer    |  |   UI Layer       |  |
|  |                  |  |                  |  |                  |  |
|  | - Axios Client   |  | - authStore      |  | - MUI 컴포넌트   |  |
|  | - 요청 인터셉터  |  | - dashboardStore |  | - 반응형 레이아웃|  |
|  | - 응답 인터셉터  |  | - menuStore      |  | - 페이지 라우팅  |  |
|  | - 에러 핸들링    |  |                  |  | - Error Boundary |  |
|  +------------------+  +------------------+  +------------------+  |
|                                                                    |
|  +------------------+  +------------------+                        |
|  |   Mock Layer     |  |   Test Layer     |                        |
|  |                  |  |                  |                        |
|  | - MSW handlers   |  | - Vitest         |                        |
|  | - Mock SSE       |  | - RTL            |                        |
|  | - Mock Data      |  | - Playwright     |                        |
|  +------------------+  +------------------+                        |
|                                                                    |
+------------------------------------------------------------------+
         |                    |
         v                    v
+------------------+  +------------------+
|   Backend API    |  |   Browser        |
|   (port 8080)    |  |   localStorage   |
+------------------+  +------------------+
```

---

## 2. 레이어별 상세

### 2.1 Auth Layer
| 컴포넌트 | 책임 | 의존성 |
|----------|------|--------|
| authStore | JWT 토큰 저장/삭제, 인증 상태 관리 | Zustand, localStorage |
| ProtectedRoute | 미인증 시 /login 리다이렉트 | authStore, React Router |
| Axios Request Interceptor | 모든 요청에 Bearer 토큰 첨부 | authStore, Axios |
| Axios Response Interceptor | 401 응답 시 자동 로그아웃 | authStore, Axios |
| useAuth Hook | 토큰 만료 체크, 자동 로그아웃 타이머 | authStore |

### 2.2 SSE Layer
| 컴포넌트 | 책임 | 의존성 |
|----------|------|--------|
| sseClient | EventSource 생성/관리 | Browser EventSource API |
| useSSE Hook | SSE 연결 라이프사이클 관리 | sseClient, dashboardStore |
| 재연결 로직 | 3초 간격, 최대 5회 재시도 | useSSE |
| 이벤트 디스패처 | SSE 이벤트 → Zustand 스토어 업데이트 | dashboardStore |

### 2.3 i18n Layer
| 컴포넌트 | 책임 | 의존성 |
|----------|------|--------|
| i18n 설정 | i18next 초기화, 언어 감지 | i18next, react-i18next |
| ko.json | 한국어 번역 리소스 | - |
| en.json | 영어 번역 리소스 | - |
| LanguageSwitcher | 헤더 내 언어 전환 UI | i18next |

### 2.4 API Layer
| 컴포넌트 | 책임 | 의존성 |
|----------|------|--------|
| apiClient | Axios 인스턴스 (baseURL, timeout, 인터셉터) | Axios |
| authApi | 로그인/로그아웃 API 호출 | apiClient |
| tableApi | 테이블 CRUD API 호출 | apiClient |
| orderApi | 주문 조회/상태변경/삭제 API 호출 | apiClient |
| menuApi | 메뉴 CRUD API 호출 | apiClient |
| categoryApi | 카테고리 CRUD API 호출 | apiClient |

### 2.5 State Layer
| 컴포넌트 | 책임 | 의존성 |
|----------|------|--------|
| authStore | 인증 상태, 로그인/로그아웃 액션 | authApi, localStorage |
| dashboardStore | 테이블 목록, 주문 상태, SSE 이벤트 처리 | tableApi, orderApi |
| menuStore | 카테고리/메뉴 목록, CRUD 액션 | menuApi, categoryApi |

### 2.6 UI Layer
| 컴포넌트 | 책임 | 의존성 |
|----------|------|--------|
| AppLayout | 반응형 레이아웃 (사이드바+헤더+콘텐츠) | MUI, React Router |
| ErrorBoundary | 전역/페이지별 에러 캐치 | React |
| 페이지 컴포넌트 | 각 페이지 UI 렌더링 | State Layer, API Layer |
| 공통 컴포넌트 | ConfirmDialog, LoadingSpinner 등 | MUI |

### 2.7 Mock Layer (개발 전용)
| 컴포넌트 | 책임 | 의존성 |
|----------|------|--------|
| MSW handlers | API 요청 가로채기 + Mock 응답 | MSW |
| Mock Data | 테이블, 주문, 메뉴 등 샘플 데이터 | - |
| Mock SSE | setInterval 기반 SSE 이벤트 시뮬레이션 | - |
| 환경 전환 | VITE_USE_MOCK=true로 Mock 모드 활성화 | Vite env |

### 2.8 Test Layer
| 컴포넌트 | 책임 | 의존성 |
|----------|------|--------|
| Vitest 설정 | 단위 테스트 러너 설정 | Vitest, jsdom |
| RTL 유틸 | 컴포넌트 렌더링 테스트 헬퍼 | React Testing Library |
| Playwright 설정 | E2E 테스트 설정 | Playwright |
| 테스트 MSW | 테스트용 API Mock 서버 | MSW |

---

## 3. 컴포넌트 간 데이터 흐름

### 3.1 로그인 플로우
```
LoginPage → authApi.login() → apiClient → Backend
                                    ↓
                              authStore.login()
                                    ↓
                              localStorage (토큰 저장)
                                    ↓
                              ProtectedRoute (인증 확인)
                                    ↓
                              DashboardPage
```

### 3.2 실시간 주문 플로우
```
Backend SSE → EventSource → useSSE Hook
                                ↓
                        dashboardStore.handleNewOrder()
                                ↓
                        TableGrid (리렌더)
                                ↓
                        TableCard (강조 표시)
```

### 3.3 메뉴 관리 플로우
```
MenuManagePage → menuStore.fetchCategories() → categoryApi → apiClient → Backend
                                                                  ↓
                 CategoryPanel ← menuStore (categories 업데이트)
                      ↓
                 카테고리 선택 → menuStore.fetchMenus(categoryId)
                                                  ↓
                 MenuList ← menuStore (menus 업데이트)
```

---

## 4. 환경 설정

### 4.1 환경 변수
| 변수 | 개발 | 프로덕션 | 설명 |
|------|------|----------|------|
| VITE_API_BASE_URL | /api (프록시) | https://api.example.com | API 기본 URL |
| VITE_USE_MOCK | true | false | Mock 모드 활성화 |
| VITE_SSE_RETRY_MAX | 5 | 5 | SSE 최대 재시도 횟수 |
| VITE_SSE_RETRY_INTERVAL | 3000 | 3000 | SSE 재시도 간격 (ms) |

### 4.2 개발 서버 프록시
```typescript
// vite.config.ts
export default defineConfig({
  server: {
    port: 3001,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
});
```
