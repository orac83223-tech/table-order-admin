# 테이블오더 서비스 - Unit of Work 정의

## 유닛 분리 전략
- **분리 방식**: 3개 유닛 (백엔드 / 고객용 프론트엔드 / 관리자용 프론트엔드)
- **분리 근거**: 3인 팀 병렬 개발, 1인 1유닛 완전 독립 개발
- **변경 사항**: 프론트엔드를 단일 앱에서 2개 독립 앱으로 변경 (공통 컴포넌트는 shared 패키지로 공유)

---

## Unit 1: Backend (table-order-backend)

### 기본 정보
| 항목 | 내용 |
|------|------|
| **유닛명** | table-order-backend |
| **담당** | 개발자 1 |
| **기술 스택** | Spring Boot (Java/Kotlin), MySQL, JPA |
| **역할** | REST API 서버, SSE 실시간 알림, JWT 인증, 데이터 관리 |
| **배포 단위** | 단일 Spring Boot JAR |

### 책임 범위
- 모든 REST API 엔드포인트 제공
- SSE 기반 실시간 주문 알림
- JWT 토큰 발급 및 검증
- 데이터베이스 스키마 및 데이터 관리
- 비즈니스 로직 처리 (주문, 메뉴, 테이블, 세션)
- 입력 검증 및 에러 처리

### 포함 패키지
- `auth` — 인증 및 세션 관리
- `store` — 매장 정보
- `table` — 테이블 및 세션 관리
- `menu` — 메뉴 및 카테고리 관리
- `order` — 주문 처리, 이력 관리, SSE 알림
- `common` — 공통 설정, 예외 처리, 보안

### 코드 구조
```
table-order-backend/
+-- src/main/java/com/tableorder/
|   +-- auth/
|   +-- store/
|   +-- table/
|   +-- menu/
|   +-- order/
|   +-- common/
+-- src/main/resources/
|   +-- application.yml
+-- src/test/java/com/tableorder/
+-- build.gradle (또는 pom.xml)
+-- Dockerfile
```

---

## Unit 2: Customer Frontend (table-order-customer)

### 기본 정보
| 항목 | 내용 |
|------|------|
| **유닛명** | table-order-customer |
| **담당** | 개발자 2 |
| **기술 스택** | React (TypeScript), Vite |
| **역할** | 고객용 주문 인터페이스 (테이블 태블릿) |
| **배포 단위** | 정적 파일 (HTML/CSS/JS) |

### 책임 범위
- 테이블 초기 설정 화면
- 메뉴 조회 및 탐색
- 장바구니 관리 (localStorage)
- 주문 생성 및 확인
- 주문 내역 조회
- 테이블 자동 로그인 정보 관리

### 페이지 구성
| 페이지 | 경로 | 목적 |
|--------|------|------|
| `TableSetupPage` | `/setup` | 테이블 초기 설정 |
| `MenuPage` | `/menu` | 메뉴 조회 (기본 화면) |
| `CartPage` | `/cart` | 장바구니 관리 |
| `OrderConfirmPage` | `/order/confirm` | 주문 최종 확인 |
| `OrderSuccessPage` | `/order/success` | 주문 성공 (5초 리다이렉트) |
| `OrderHistoryPage` | `/orders` | 주문 내역 조회 |

### 코드 구조
```
table-order-customer/
+-- src/
|   +-- pages/
|   |   +-- TableSetupPage.tsx
|   |   +-- MenuPage.tsx
|   |   +-- CartPage.tsx
|   |   +-- OrderConfirmPage.tsx
|   |   +-- OrderSuccessPage.tsx
|   |   +-- OrderHistoryPage.tsx
|   +-- components/
|   |   +-- MenuCard.tsx
|   |   +-- CartItem.tsx
|   |   +-- OrderStatusBadge.tsx
|   |   +-- CategoryTabs.tsx
|   |   +-- ConfirmDialog.tsx
|   |   +-- LoadingSpinner.tsx
|   |   +-- ErrorMessage.tsx
|   +-- stores/
|   |   +-- cartStore.ts
|   |   +-- authStore.ts
|   +-- services/
|   |   +-- apiClient.ts
|   +-- types/
|       +-- index.ts
+-- package.json
+-- vite.config.ts
+-- Dockerfile
```

---

## Unit 3: Admin Frontend (table-order-admin)

### 기본 정보
| 항목 | 내용 |
|------|------|
| **유닛명** | table-order-admin |
| **담당** | 개발자 3 |
| **기술 스택** | React (TypeScript), Vite |
| **역할** | 관리자용 매장 관리 인터페이스 |
| **배포 단위** | 정적 파일 (HTML/CSS/JS) |

### 책임 범위
- 관리자 로그인 및 세션 관리
- 실시간 주문 모니터링 대시보드 (SSE)
- 테이블 관리 (설정, 이용 완료, 주문 삭제)
- 메뉴 관리 (CRUD, 순서 조정)
- 과거 주문 내역 조회

### 페이지 구성
| 페이지 | 경로 | 목적 |
|--------|------|------|
| `AdminLoginPage` | `/login` | 관리자 로그인 |
| `DashboardPage` | `/dashboard` | 실시간 주문 모니터링 |
| `TableManagePage` | `/tables` | 테이블 관리 |
| `MenuManagePage` | `/menus` | 메뉴 관리 (CRUD) |
| `OrderHistoryAdminPage` | `/history` | 과거 주문 내역 조회 |

### 코드 구조
```
table-order-admin/
+-- src/
|   +-- pages/
|   |   +-- AdminLoginPage.tsx
|   |   +-- DashboardPage.tsx
|   |   +-- TableManagePage.tsx
|   |   +-- MenuManagePage.tsx
|   |   +-- OrderHistoryAdminPage.tsx
|   +-- components/
|   |   +-- TableCard.tsx
|   |   +-- OrderStatusBadge.tsx
|   |   +-- ConfirmDialog.tsx
|   |   +-- LoadingSpinner.tsx
|   |   +-- ErrorMessage.tsx
|   +-- stores/
|   |   +-- authStore.ts
|   +-- services/
|   |   +-- apiClient.ts
|   |   +-- sseClient.ts
|   +-- types/
|       +-- index.ts
+-- package.json
+-- vite.config.ts
+-- Dockerfile
```

---

## 공통 타입 공유 전략

두 프론트엔드 앱에서 공유하는 타입(Menu, Order, Category 등)과 유틸리티는 다음 방식으로 관리:

- **초기(MVP)**: 각 앱의 `types/index.ts`에 동일 타입 정의 (단순, 빠른 시작)
- **향후**: `table-order-shared` npm 패키지로 분리 가능

---

## 개발 환경 (Docker Compose)

```
docker-compose.yml
+-- table-order-backend   (Spring Boot, port 8080)
+-- table-order-customer  (React dev/Nginx, port 3000)
+-- table-order-admin     (React dev/Nginx, port 3001)
+-- mysql                 (MySQL 8.0, port 3306)
```
