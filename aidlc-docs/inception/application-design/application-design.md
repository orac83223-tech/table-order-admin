# 테이블오더 서비스 - Application Design 통합 문서

## 1. 아키텍처 개요

### 시스템 구성
```
+-------------------+          +-------------------+          +-----------+
|   React SPA       |  REST    |   Spring Boot     |  JPA     |   MySQL   |
|   (TypeScript)    |<-------->|   (Java/Kotlin)   |<-------->|           |
|                   |   SSE    |                   |          |           |
| - 고객 UI         |<---------|  - REST API       |          | - stores  |
| - 관리자 UI       |          |  - SSE 서버       |          | - tables  |
| - 라우팅 분리     |          |  - JWT 인증       |          | - menus   |
+-------------------+          +-------------------+          | - orders  |
                                                              +-----------+
```

### 기술 결정사항
| 항목 | 결정 | 근거 |
|------|------|------|
| 백엔드 구조 | Feature-Based 패키지 | 기능별 응집도 높음, 확장 용이 |
| 프론트엔드 구조 | 단일 React 앱 + 라우팅 분리 | 코드 공유 용이, 배포 단순 |
| API 스타일 | RESTful API | 표준적, 프로토타입에 적합 |
| 실시간 통신 | SSE (Server-Sent Events) | 단방향 알림에 적합, 구현 단순 |
| 인증 | JWT 토큰 | Stateless, 확장성 우수 |
| 데이터 저장 | MySQL + JPA | 관계형 데이터 모델에 적합 |

---

## 2. 백엔드 패키지 구조 (Feature-Based)

```
src/main/java/com/tableorder/
+-- auth/
|   +-- AuthController.java
|   +-- AuthService.java
|   +-- JwtTokenProvider.java
|   +-- AdminAccount.java (Entity)
|   +-- AdminAccountRepository.java
|   +-- dto/ (LoginRequest, TokenResponse 등)
+-- store/
|   +-- Store.java (Entity)
|   +-- StoreRepository.java
+-- table/
|   +-- TableController.java
|   +-- TableService.java
|   +-- StoreTable.java (Entity)
|   +-- TableSession.java (Entity)
|   +-- StoreTableRepository.java
|   +-- TableSessionRepository.java
|   +-- dto/ (TableSetupRequest 등)
+-- menu/
|   +-- MenuController.java
|   +-- MenuService.java
|   +-- Menu.java (Entity)
|   +-- Category.java (Entity)
|   +-- MenuRepository.java
|   +-- CategoryRepository.java
|   +-- dto/ (MenuCreateRequest, MenuUpdateRequest 등)
+-- order/
|   +-- OrderController.java
|   +-- OrderService.java
|   +-- OrderSseService.java
|   +-- Order.java (Entity)
|   +-- OrderItem.java (Entity)
|   +-- OrderHistory.java (Entity)
|   +-- OrderRepository.java
|   +-- OrderItemRepository.java
|   +-- OrderHistoryRepository.java
|   +-- dto/ (OrderCreateRequest, OrderStatusRequest 등)
+-- common/
    +-- GlobalExceptionHandler.java
    +-- ApiResponse.java
    +-- SecurityConfig.java
    +-- CorsConfig.java
```

---

## 3. 프론트엔드 구조

```
src/
+-- pages/
|   +-- customer/
|   |   +-- MenuPage.tsx
|   |   +-- CartPage.tsx
|   |   +-- OrderConfirmPage.tsx
|   |   +-- OrderSuccessPage.tsx
|   |   +-- OrderHistoryPage.tsx
|   +-- admin/
|   |   +-- AdminLoginPage.tsx
|   |   +-- DashboardPage.tsx
|   |   +-- TableManagePage.tsx
|   |   +-- MenuManagePage.tsx
|   |   +-- OrderHistoryAdminPage.tsx
|   +-- setup/
|       +-- TableSetupPage.tsx
+-- components/
|   +-- MenuCard.tsx
|   +-- CartItem.tsx
|   +-- OrderStatusBadge.tsx
|   +-- TableCard.tsx
|   +-- ConfirmDialog.tsx
|   +-- LoadingSpinner.tsx
|   +-- ErrorMessage.tsx
|   +-- CategoryTabs.tsx
+-- stores/
|   +-- cartStore.ts
|   +-- authStore.ts
+-- services/
|   +-- apiClient.ts
|   +-- sseClient.ts
+-- types/
    +-- index.ts
```

---

## 4. API 엔드포인트 요약

### 공개 API (인증 불필요)
| Method | Path | 설명 |
|--------|------|------|
| POST | `/api/table/login` | 테이블 로그인 |
| GET | `/api/menus` | 메뉴 목록 조회 |
| GET | `/api/menus?category={id}` | 카테고리별 메뉴 조회 |
| GET | `/api/categories` | 카테고리 목록 조회 |

### 고객 API (테이블 인증 필요)
| Method | Path | 설명 |
|--------|------|------|
| POST | `/api/orders` | 주문 생성 |
| GET | `/api/orders?sessionId={id}` | 세션별 주문 조회 |

### 관리자 API (관리자 인증 필요)
| Method | Path | 설명 |
|--------|------|------|
| POST | `/api/admin/login` | 관리자 로그인 |
| POST | `/api/admin/logout` | 관리자 로그아웃 |
| POST | `/api/admin/tables` | 테이블 설정 |
| GET | `/api/admin/tables` | 테이블 목록 조회 |
| POST | `/api/admin/tables/{id}/complete` | 이용 완료 |
| GET | `/api/admin/orders?tableId={id}` | 테이블별 주문 조회 |
| PUT | `/api/admin/orders/{id}/status` | 주문 상태 변경 |
| DELETE | `/api/admin/orders/{id}` | 주문 삭제 |
| GET | `/api/admin/orders/history?tableId={id}` | 과거 내역 조회 |
| GET | `/api/admin/orders/subscribe` | SSE 구독 |
| POST | `/api/admin/menus` | 메뉴 등록 |
| PUT | `/api/admin/menus/{id}` | 메뉴 수정 |
| DELETE | `/api/admin/menus/{id}` | 메뉴 삭제 |
| PUT | `/api/admin/menus/order` | 메뉴 순서 변경 |

---

## 5. 서비스 의존성 요약

- **AuthService**: 독립적 (JwtTokenProvider, AdminAccountRepository)
- **TableService** → OrderService (이용 완료 시 주문 이력 이동)
- **MenuService**: 독립적 (MenuRepository, CategoryRepository)
- **OrderService** → MenuService (메뉴 검증), OrderSseService (실시간 알림)
- **OrderSseService**: 독립적 (SseEmitter 관리)

---

## 6. 상세 설계 문서 참조

- 컴포넌트 정의: [components.md](components.md)
- 메서드 시그니처: [component-methods.md](component-methods.md)
- 서비스 레이어: [services.md](services.md)
- 의존성 관계: [component-dependency.md](component-dependency.md)
