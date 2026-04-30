# 테이블오더 서비스 - 컴포넌트 정의

## 1. 백엔드 컴포넌트 (Spring Boot - Feature-Based)

### 1.1 auth 패키지
**목적**: 인증 및 세션 관리
**책임**:
- 관리자 로그인/로그아웃 처리
- 테이블 태블릿 인증 처리
- JWT 토큰 발급 및 검증
- 세션 관리 (16시간 만료)

**구성**:
- `AuthController` — 인증 API 엔드포인트
- `AuthService` — 인증 비즈니스 로직
- `JwtTokenProvider` — JWT 토큰 생성/검증 유틸리티
- `AdminAccount` (Entity) — 관리자 계정 엔티티
- `AdminAccountRepository` — 관리자 계정 데이터 접근

### 1.2 store 패키지
**목적**: 매장 정보 관리
**책임**:
- 매장 기본 정보 관리

**구성**:
- `Store` (Entity) — 매장 엔티티
- `StoreRepository` — 매장 데이터 접근

### 1.3 table 패키지
**목적**: 테이블 관리 및 세션 라이프사이클
**책임**:
- 테이블 CRUD 및 초기 설정
- 테이블 세션 시작/종료 관리
- 이용 완료 처리

**구성**:
- `TableController` — 테이블 관리 API 엔드포인트
- `TableService` — 테이블 비즈니스 로직
- `StoreTable` (Entity) — 테이블 엔티티
- `TableSession` (Entity) — 테이블 세션 엔티티
- `StoreTableRepository` — 테이블 데이터 접근
- `TableSessionRepository` — 테이블 세션 데이터 접근

### 1.4 menu 패키지
**목적**: 메뉴 및 카테고리 관리
**책임**:
- 메뉴 CRUD
- 카테고리 관리
- 메뉴 노출 순서 관리

**구성**:
- `MenuController` — 메뉴 관리 API 엔드포인트
- `MenuService` — 메뉴 비즈니스 로직
- `Menu` (Entity) — 메뉴 엔티티
- `Category` (Entity) — 카테고리 엔티티
- `MenuRepository` — 메뉴 데이터 접근
- `CategoryRepository` — 카테고리 데이터 접근

### 1.5 order 패키지
**목적**: 주문 처리 및 관리
**책임**:
- 주문 생성 및 검증
- 주문 상태 변경
- 주문 삭제 (관리자 직권)
- 주문 내역 조회 (현재 세션 / 과거 이력)
- SSE 실시간 주문 알림

**구성**:
- `OrderController` — 주문 API 엔드포인트
- `OrderService` — 주문 비즈니스 로직
- `OrderSseService` — SSE 실시간 알림 서비스
- `Order` (Entity) — 주문 엔티티
- `OrderItem` (Entity) — 주문 항목 엔티티
- `OrderHistory` (Entity) — 과거 주문 이력 엔티티
- `OrderRepository` — 주문 데이터 접근
- `OrderItemRepository` — 주문 항목 데이터 접근
- `OrderHistoryRepository` — 과거 주문 이력 데이터 접근

### 1.6 common 패키지
**목적**: 공통 유틸리티 및 설정
**책임**:
- 글로벌 예외 처리
- 공통 응답 형식
- CORS 설정
- 보안 필터 설정

**구성**:
- `GlobalExceptionHandler` — 전역 예외 처리
- `ApiResponse` — 공통 API 응답 DTO
- `SecurityConfig` — Spring Security 설정
- `CorsConfig` — CORS 설정

---

## 2. 프론트엔드 컴포넌트 (React - 단일 앱)

### 2.1 고객용 페이지 (Customer Pages)
| 페이지 | 경로 | 목적 |
|--------|------|------|
| `TableSetupPage` | `/setup` | 테이블 초기 설정 (관리자 1회) |
| `MenuPage` | `/customer/menu` | 메뉴 조회 및 탐색 (기본 화면) |
| `CartPage` | `/customer/cart` | 장바구니 관리 |
| `OrderConfirmPage` | `/customer/order/confirm` | 주문 최종 확인 |
| `OrderSuccessPage` | `/customer/order/success` | 주문 성공 (5초 후 리다이렉트) |
| `OrderHistoryPage` | `/customer/orders` | 주문 내역 조회 |

### 2.2 관리자용 페이지 (Admin Pages)
| 페이지 | 경로 | 목적 |
|--------|------|------|
| `AdminLoginPage` | `/admin/login` | 관리자 로그인 |
| `DashboardPage` | `/admin/dashboard` | 실시간 주문 모니터링 대시보드 |
| `TableManagePage` | `/admin/tables` | 테이블 관리 |
| `MenuManagePage` | `/admin/menus` | 메뉴 관리 (CRUD) |
| `OrderHistoryAdminPage` | `/admin/history` | 과거 주문 내역 조회 |

### 2.3 공통 컴포넌트 (Shared Components)
| 컴포넌트 | 목적 |
|----------|------|
| `MenuCard` | 메뉴 카드 UI (이미지, 이름, 가격, 설명) |
| `CartItem` | 장바구니 항목 UI (수량 조절, 삭제) |
| `OrderStatusBadge` | 주문 상태 배지 (대기중/준비중/완료) |
| `TableCard` | 테이블 카드 UI (대시보드용) |
| `ConfirmDialog` | 확인 팝업 다이얼로그 |
| `LoadingSpinner` | 로딩 인디케이터 |
| `ErrorMessage` | 에러 메시지 표시 |
| `CategoryTabs` | 카테고리 탭 네비게이션 |

### 2.4 프론트엔드 상태 관리 및 서비스
| 모듈 | 목적 |
|------|------|
| `cartStore` | 장바구니 상태 관리 (localStorage 연동) |
| `authStore` | 인증 상태 관리 (JWT 토큰, 테이블 세션) |
| `apiClient` | API 호출 클라이언트 (axios 등) |
| `sseClient` | SSE 연결 관리 (관리자 실시간 알림) |
