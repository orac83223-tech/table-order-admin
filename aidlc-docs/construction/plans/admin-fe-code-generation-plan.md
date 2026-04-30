# Admin FE - Code Generation Plan

## 유닛 컨텍스트
- **유닛**: Unit 3 — Admin Frontend (table-order-admin)
- **기술 스택**: React 18 + TypeScript + Vite + MUI + Zustand + react-i18next
- **코드 위치**: `table-order-admin/` (워크스페이스 루트)
- **포트**: 3001 (개발 서버)
- **담당 스토리**: 12개 (High 9, Medium 1, Low 2)

## 의존성
- Backend API (Unit 1): Mock API(MSW)로 대체하여 독립 개발
- SSE: Mock SSE 이벤트로 시뮬레이션

## 스토리 매핑
| 스토리 | 구현 대상 | 단계 |
|--------|-----------|------|
| US-A01 | LoginPage, authStore, authApi | Step 5-6 |
| US-A02 | DashboardPage, TableGrid, TableCard, SSE | Step 7-8 |
| US-A03 | OrderDetailModal | Step 7 |
| US-A04 | OrderStatusChip, 상태 변경 버튼 | Step 7 |
| US-A05 | 테이블 필터링 | Step 7 |
| US-A06 | 테이블 설정 Dialog | Step 7 |
| US-A07 | OrderDeleteDialog | Step 7 |
| US-A08 | TableCompleteDialog | Step 7 |
| US-A09 | OrderHistoryPage, HistoryFilter, HistoryTable | Step 9 |
| US-A10 | MenuForm (등록) | Step 10 |
| US-A11 | MenuForm (수정), 메뉴 삭제 | Step 10 |
| US-A12 | MenuOrderEditor | Step 10 |

---

## 실행 계획

### Phase A: 프로젝트 셋업

- [x] **Step 1**: 프로젝트 초기화 및 설정 파일
  - Vite + React + TypeScript 프로젝트 생성 (package.json, vite.config.ts, tsconfig.json)
  - ESLint, Prettier 설정
  - 디렉토리 구조 생성

- [x] **Step 2**: 공통 인프라 코드
  - `src/types/index.ts` — TypeScript 타입 정의
  - `src/services/apiClient.ts` — Axios 인스턴스 + 인터셉터
  - `src/i18n.ts` — i18next 초기화
  - `src/locales/ko.json` — 한국어 번역
  - `src/locales/en.json` — 영어 번역

- [x] **Step 3**: Mock 인프라
  - `src/mocks/data.ts` — Mock 데이터 (테이블, 주문, 메뉴, 카테고리)
  - `src/mocks/handlers.ts` — MSW 핸들러 (전체 API Mock)
  - `src/mocks/browser.ts` — MSW 브라우저 워커 설정

### Phase B: 상태 관리 + API 서비스

- [x] **Step 4**: API 서비스 레이어
  - `src/services/authApi.ts` — 로그인/로그아웃
  - `src/services/tableApi.ts` — 테이블 CRUD
  - `src/services/orderApi.ts` — 주문 조회/상태변경/삭제/과거내역
  - `src/services/menuApi.ts` — 메뉴 CRUD + 순서 변경
  - `src/services/categoryApi.ts` — 카테고리 CRUD
  - `src/services/sseClient.ts` — SSE 클라이언트

- [x] **Step 4-T**: API 서비스 단위 테스트
  - `src/services/__tests__/authApi.test.ts`
  - `src/services/__tests__/tableApi.test.ts`
  - `src/services/__tests__/orderApi.test.ts`
  - `src/services/__tests__/menuApi.test.ts`
  - `src/services/__tests__/categoryApi.test.ts`

- [x] **Step 5**: Zustand 스토어 (US-A01)
  - `src/stores/authStore.ts` — 인증 상태 관리
  - `src/stores/dashboardStore.ts` — 대시보드 상태 + SSE 이벤트 핸들러
  - `src/stores/menuStore.ts` — 메뉴/카테고리 상태 관리

- [x] **Step 5-T**: Zustand 스토어 단위 테스트
  - `src/stores/__tests__/authStore.test.ts`
  - `src/stores/__tests__/dashboardStore.test.ts`
  - `src/stores/__tests__/menuStore.test.ts`

### Phase C: 공통 컴포넌트 + 레이아웃

- [x] **Step 6**: 공통 컴포넌트 + 레이아웃
  - `src/components/common/ConfirmDialog.tsx`
  - `src/components/common/LoadingSpinner.tsx`
  - `src/components/common/ErrorMessage.tsx`
  - `src/components/common/ErrorBoundary.tsx`
  - `src/components/common/ProtectedRoute.tsx`
  - `src/components/layout/AppLayout.tsx` — 반응형 사이드바+헤더+콘텐츠
  - `src/components/layout/Sidebar.tsx`
  - `src/components/layout/Header.tsx`
  - `src/hooks/useSSE.ts` — SSE 연결 훅
  - `src/hooks/useAuth.ts` — 인증 확인 훅
  - `src/App.tsx` — 라우팅 + Suspense + ErrorBoundary
  - `src/main.tsx` — 엔트리포인트 + MSW 초기화 + i18n

- [x] **Step 6-T**: 공통 컴포넌트 단위 테스트
  - `src/components/common/__tests__/ConfirmDialog.test.tsx`
  - `src/components/common/__tests__/LoadingSpinner.test.tsx`
  - `src/components/common/__tests__/ErrorMessage.test.tsx`
  - `src/components/common/__tests__/ProtectedRoute.test.tsx`

### Phase D: 페이지 구현

- [x] **Step 7**: LoginPage (US-A01)
  - `src/pages/LoginPage.tsx` — 로그인 폼 (매장 식별자, 사용자명, 비밀번호)

- [x] **Step 7-T**: LoginPage 단위 테스트
  - `src/pages/__tests__/LoginPage.test.tsx`

- [x] **Step 8**: DashboardPage (US-A02, A03, A04, A05, A06, A07, A08)
  - `src/components/dashboard/TableGrid.tsx` — 테이블 카드 그리드
  - `src/components/dashboard/TableCard.tsx` — 테이블 카드 (강조 애니메이션)
  - `src/components/dashboard/OrderDetailModal.tsx` — 주문 상세 모달
  - `src/components/dashboard/OrderItem.tsx` — 주문 항목
  - `src/components/dashboard/OrderStatusChip.tsx` — 상태 배지
  - `src/components/dashboard/TableCompleteDialog.tsx` — 이용 완료 확인
  - `src/components/dashboard/OrderDeleteDialog.tsx` — 주문 삭제 확인
  - `src/components/dashboard/TableSetupDialog.tsx` — 테이블 설정
  - `src/pages/DashboardPage.tsx` — 대시보드 메인 페이지

- [x] **Step 8-T**: Dashboard 컴포넌트 단위 테스트
  - `src/components/dashboard/__tests__/TableCard.test.tsx`
  - `src/components/dashboard/__tests__/OrderStatusChip.test.tsx`
  - `src/components/dashboard/__tests__/OrderDetailModal.test.tsx`
  - `src/pages/__tests__/DashboardPage.test.tsx`

- [x] **Step 9**: OrderHistoryPage (US-A09)
  - `src/components/history/HistoryFilter.tsx` — 필터 (테이블, 날짜)
  - `src/components/history/HistoryTable.tsx` — 과거 내역 테이블
  - `src/pages/OrderHistoryPage.tsx` — 과거 내역 페이지

- [x] **Step 9-T**: OrderHistory 컴포넌트 단위 테스트
  - `src/pages/__tests__/OrderHistoryPage.test.tsx`

- [x] **Step 10**: MenuManagePage (US-A10, A11, A12)
  - `src/components/menu/CategoryPanel.tsx` — 카테고리 목록 + CRUD
  - `src/components/menu/CategoryForm.tsx` — 카테고리 등록/수정 폼
  - `src/components/menu/MenuList.tsx` — 메뉴 목록
  - `src/components/menu/MenuCard.tsx` — 메뉴 카드
  - `src/components/menu/MenuForm.tsx` — 메뉴 등록/수정 폼
  - `src/components/menu/MenuOrderEditor.tsx` — 메뉴 순서 변경
  - `src/pages/MenuManagePage.tsx` — 메뉴 관리 페이지

- [x] **Step 10-T**: Menu 컴포넌트 단위 테스트
  - `src/components/menu/__tests__/CategoryPanel.test.tsx`
  - `src/components/menu/__tests__/MenuForm.test.tsx`
  - `src/pages/__tests__/MenuManagePage.test.tsx`

### Phase E: E2E 테스트 + 문서화

- [x] **Step 11**: E2E 테스트 (Playwright)
  - `e2e/login.spec.ts` — 로그인 → 대시보드 진입
  - `e2e/dashboard.spec.ts` — 주문 상태 변경
  - `e2e/menu.spec.ts` — 메뉴 등록 → 수정 → 삭제
  - `e2e/table-complete.spec.ts` — 테이블 이용 완료
  - `e2e/history.spec.ts` — 과거 내역 조회
  - `playwright.config.ts` — Playwright 설정

- [x] **Step 12**: 문서화 + 배포 아티팩트
  - `table-order-admin/README.md` — 프로젝트 README (설치, 실행, 테스트)
  - `table-order-admin/Dockerfile` — Docker 빌드 파일
  - `aidlc-docs/construction/admin-fe/code/code-summary.md` — 코드 생성 요약

---

## 총 계획 요약
- **총 Step 수**: 18 (구현 12 + 테스트 6)
- **생성 파일 수**: ~60개 (소스 ~35, 테스트 ~20, 설정/문서 ~5)
- **스토리 커버리지**: 12/12 (100%)
