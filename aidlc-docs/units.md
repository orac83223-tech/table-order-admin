# 테이블오더 서비스 - 3인 병렬 개발 가이드

## 프로젝트 개요

| 항목 | 내용 |
|------|------|
| **프로젝트** | 테이블오더 서비스 (매장 내 디지털 주문 시스템) |
| **팀 구성** | 3인 (개발자 1: Backend, 개발자 2: Customer FE, 개발자 3: Admin FE) |
| **기술 스택** | Spring Boot + React (TypeScript) + MySQL |
| **개발 환경** | Docker Compose (로컬) |

---

## 유닛 구성

```
table-order/
+-- table-order-backend/     (개발자 1 — Spring Boot, port 8080)
+-- table-order-customer/    (개발자 2 — React, port 3000)
+-- table-order-admin/       (개발자 3 — React, port 3001)
+-- docker-compose.yml
```

---

## Unit 1: Backend (table-order-backend)

### 담당: 개발자 1
### 기술 스택: Spring Boot (Java/Kotlin), MySQL, JPA

### 핵심 책임
- REST API 서버 (21개 엔드포인트)
- SSE 실시간 주문 알림
- JWT 인증 (관리자 16시간, 테이블 16시간)
- MySQL 데이터베이스 스키마 및 데이터 관리

### 패키지 구조 (Feature-Based)
```
src/main/java/com/tableorder/
+-- auth/       (인증: 관리자 로그인, 테이블 로그인, JWT)
+-- store/      (매장 정보)
+-- table/      (테이블 설정, 세션 관리, 이용 완료)
+-- menu/       (메뉴 CRUD, 카테고리 CRUD, 순서 관리)
+-- order/      (주문 생성, 상태 변경, 삭제, 이력, SSE)
+-- common/     (전역 예외 처리, 공통 응답, 보안 설정, CORS)
```

### 담당 스토리 (16개)
| 우선순위 | 스토리 |
|----------|--------|
| **High** | US-C01(테이블 설정 API), US-C02(테이블 로그인 API), US-C03(메뉴 조회 API), US-C07(주문 생성 API), US-C08(주문 조회 API), US-A01(관리자 로그인 API), US-A02(SSE 구독/주문 조회 API), US-A03(테이블별 주문 조회 API), US-A04(주문 상태 변경 API), US-A06(테이블 설정 API), US-A07(주문 삭제 API), US-A08(이용 완료 API), US-A10(메뉴 등록 API), US-A11(메뉴 수정/삭제 API) |
| **Medium** | US-A09(과거 내역 조회 API) |
| **Low** | US-A12(메뉴 순서 변경 API) |

### 개발 순서 권장
```
1단계: 프로젝트 셋업 + DB 스키마
  - Spring Boot 프로젝트 초기화
  - MySQL 스키마 생성 (9개 엔티티)
  - Docker Compose 설정

2단계: 인증 API
  - JWT 토큰 발급/검증
  - 관리자 로그인 (POST /api/admin/login)
  - 테이블 로그인 (POST /api/table/login)

3단계: 메뉴 API
  - 카테고리 CRUD (GET/POST/PUT/DELETE /api/categories, /api/admin/categories)
  - 메뉴 CRUD (GET/POST/PUT/DELETE /api/menus, /api/admin/menus)

4단계: 주문 API
  - 주문 생성 (POST /api/orders) + 세션 자동 생성
  - 주문 조회 (GET /api/orders, /api/admin/orders)
  - 주문 상태 변경 (PUT /api/admin/orders/{id}/status)
  - 주문 삭제 (DELETE /api/admin/orders/{id})

5단계: 테이블 관리 + SSE
  - 테이블 설정/조회 (POST/GET /api/admin/tables)
  - 이용 완료 (POST /api/admin/tables/{id}/complete)
  - SSE 구독 (GET /api/admin/orders/subscribe)
  - 과거 내역 조회 (GET /api/admin/orders/history)
```

### API 스펙 참조
- 전체 API Request/Response: `aidlc-docs/construction/backend/functional-design/business-logic-model.md`
- 도메인 엔티티: `aidlc-docs/construction/backend/functional-design/domain-entities.md`
- 비즈니스 규칙: `aidlc-docs/construction/backend/functional-design/business-rules.md`

---

## Unit 2: Customer Frontend (table-order-customer)

### 담당: 개발자 2
### 기술 스택: React (TypeScript), Vite

### 핵심 책임
- 고객용 주문 인터페이스 (테이블 태블릿)
- 장바구니 관리 (localStorage)
- 테이블 자동 로그인

### 페이지 구성
| 페이지 | 경로 | 설명 |
|--------|------|------|
| TableSetupPage | `/setup` | 테이블 초기 설정 (관리자 1회) |
| MenuPage | `/menu` | 메뉴 조회 (기본 화면) |
| CartPage | `/cart` | 장바구니 관리 |
| OrderConfirmPage | `/order/confirm` | 주문 최종 확인 |
| OrderSuccessPage | `/order/success` | 주문 성공 (5초 후 /menu 리다이렉트) |
| OrderHistoryPage | `/orders` | 주문 내역 조회 |

### 공통 컴포넌트
- `MenuCard` — 메뉴 카드 (이미지, 이름, 가격, 설명, 추가 버튼)
- `CartItem` — 장바구니 항목 (수량 조절, 삭제)
- `OrderStatusBadge` — 주문 상태 배지 (PENDING/PREPARING/COMPLETED)
- `CategoryTabs` — 카테고리 탭 네비게이션
- `ConfirmDialog` — 확인 팝업
- `LoadingSpinner` — 로딩 인디케이터
- `ErrorMessage` — 에러 메시지

### 상태 관리
- `cartStore` — 장바구니 (localStorage 연동, 메뉴 추가/삭제/수량 조절/비우기/총액 계산)
- `authStore` — 인증 (JWT 토큰, 테이블 정보, 자동 로그인)

### 사용 API (Mock → 실제 연동)
| API | 용도 |
|-----|------|
| `POST /api/table/login` | 테이블 자동 로그인 |
| `GET /api/categories` | 카테고리 목록 |
| `GET /api/menus?category={id}` | 카테고리별 메뉴 |
| `POST /api/orders` | 주문 생성 |
| `GET /api/orders?sessionId={id}` | 주문 내역 조회 |
| `GET /api/tables/{id}/session` | 현재 세션 조회 |

### 담당 스토리 (9개)
| 우선순위 | 스토리 |
|----------|--------|
| **High** | US-C01(테이블 설정 UI), US-C02(자동 로그인), US-C03(메뉴 조회 UI), US-C04(장바구니 추가), US-C05(장바구니 수량/삭제), US-C07(주문 확정 UI) , US-C08(주문 내역 UI) |
| **Medium** | US-C06(장바구니 localStorage), US-C09(주문 상태 배지) |

### 개발 순서 권장
```
1단계: 프로젝트 셋업 + Mock API
  - Vite + React + TypeScript 초기화
  - Mock API 데이터 설정 (business-logic-model.md 참조)
  - 라우팅 설정

2단계: 메뉴 화면 (기본 화면)
  - CategoryTabs 컴포넌트
  - MenuCard 컴포넌트
  - MenuPage (카테고리별 메뉴 표시)

3단계: 장바구니
  - cartStore (localStorage 연동)
  - CartItem 컴포넌트
  - CartPage (수량 조절, 삭제, 총액)

4단계: 주문 플로우
  - OrderConfirmPage (최종 확인)
  - OrderSuccessPage (5초 리다이렉트)
  - OrderHistoryPage (주문 내역)

5단계: 인증
  - TableSetupPage (초기 설정)
  - authStore (자동 로그인)
  - API 연동 준비
```

### UI 요구사항
- 터치 친화적 버튼 (최소 44x44px)
- 카드 형태 메뉴 레이아웃
- 명확한 시각적 계층 구조

---

## Unit 3: Admin Frontend (table-order-admin)

### 담당: 개발자 3
### 기술 스택: React (TypeScript), Vite

### 핵심 책임
- 관리자용 매장 관리 인터페이스
- 실시간 주문 모니터링 (SSE)
- 테이블/메뉴 관리

### 페이지 구성
| 페이지 | 경로 | 설명 |
|--------|------|------|
| AdminLoginPage | `/login` | 관리자 로그인 |
| DashboardPage | `/dashboard` | 실시간 주문 모니터링 (기본 화면) |
| TableManagePage | `/tables` | 테이블 관리 |
| MenuManagePage | `/menus` | 메뉴 관리 (CRUD) |
| OrderHistoryAdminPage | `/history` | 과거 주문 내역 |

### 공통 컴포넌트
- `TableCard` — 테이블 카드 (테이블 번호, 총 주문액, 최신 주문 미리보기)
- `OrderStatusBadge` — 주문 상태 배지
- `ConfirmDialog` — 확인 팝업 (주문 삭제, 이용 완료)
- `LoadingSpinner` — 로딩 인디케이터
- `ErrorMessage` — 에러 메시지

### 상태 관리
- `authStore` — 인증 (JWT 토큰, 관리자 정보, 16시간 세션)

### 사용 API (Mock → 실제 연동)
| API | 용도 |
|-----|------|
| `POST /api/admin/login` | 관리자 로그인 |
| `POST /api/admin/logout` | 관리자 로그아웃 |
| `GET /api/admin/tables` | 테이블 목록 (대시보드) |
| `GET /api/admin/orders?tableId={id}` | 테이블별 주문 상세 |
| `PUT /api/admin/orders/{id}/status` | 주문 상태 변경 |
| `DELETE /api/admin/orders/{id}` | 주문 삭제 |
| `POST /api/admin/tables` | 테이블 설정 |
| `POST /api/admin/tables/{id}/complete` | 이용 완료 |
| `GET /api/admin/orders/history?tableId={id}&date={date}` | 과거 내역 |
| `GET /api/admin/orders/subscribe` | SSE 구독 |
| `GET /api/categories` | 카테고리 목록 |
| `POST /api/admin/categories` | 카테고리 등록 |
| `PUT /api/admin/categories/{id}` | 카테고리 수정 |
| `DELETE /api/admin/categories/{id}` | 카테고리 삭제 |
| `GET /api/menus` | 메뉴 목록 |
| `POST /api/admin/menus` | 메뉴 등록 |
| `PUT /api/admin/menus/{id}` | 메뉴 수정 |
| `DELETE /api/admin/menus/{id}` | 메뉴 삭제 |
| `PUT /api/admin/menus/order` | 메뉴 순서 변경 |

### 담당 스토리 (12개)
| 우선순위 | 스토리 |
|----------|--------|
| **High** | US-A01(로그인 UI), US-A02(대시보드 UI + SSE), US-A03(주문 상세 UI), US-A04(상태 변경 UI), US-A06(테이블 설정 UI), US-A07(주문 삭제 UI), US-A08(이용 완료 UI), US-A10(메뉴 등록 UI), US-A11(메뉴 수정/삭제 UI) |
| **Medium** | US-A09(과거 내역 UI) |
| **Low** | US-A05(테이블 필터링), US-A12(메뉴 순서 조정 UI) |

### 개발 순서 권장
```
1단계: 프로젝트 셋업 + Mock API
  - Vite + React + TypeScript 초기화
  - Mock API 데이터 설정 (business-logic-model.md 참조)
  - Mock SSE 이벤트 설정
  - 라우팅 설정

2단계: 로그인
  - AdminLoginPage (로그인 폼)
  - authStore (JWT 토큰 관리, 16시간 세션)

3단계: 대시보드 (핵심 화면)
  - TableCard 컴포넌트
  - DashboardPage (그리드 레이아웃)
  - 주문 상세 보기 (모달/패널)
  - 주문 상태 변경 버튼
  - 신규 주문 시각적 강조

4단계: 테이블 관리
  - 테이블 설정 폼
  - 주문 삭제 (확인 팝업)
  - 이용 완료 (확인 팝업)
  - 과거 내역 조회 (날짜 필터)

5단계: 메뉴 관리
  - 메뉴 목록 (카테고리별)
  - 메뉴 등록/수정 폼
  - 메뉴 삭제 (확인 팝업)
  - 카테고리 관리

6단계: SSE 연동
  - sseClient 구현
  - 실시간 대시보드 업데이트
```

---

## 병렬 개발 타임라인

```
Week 1-2: 독립 개발 (Mock API 기반)
+--------------------------------------------------+
| 개발자 1 (Backend)    | DB 스키마 + 인증 + 메뉴 API |
| 개발자 2 (Customer)   | 메뉴 UI + 장바구니 + 주문 UI |
| 개발자 3 (Admin)      | 로그인 + 대시보드 + 테이블관리 |
+--------------------------------------------------+

Week 3: API 통합
+--------------------------------------------------+
| 개발자 1 + 2          | 고객 API 연동 테스트         |
| 개발자 1 + 3          | 관리자 API + SSE 연동 테스트  |
+--------------------------------------------------+

Week 4: 통합 테스트 + 안정화
+--------------------------------------------------+
| 전원                  | Docker Compose 통합 테스트    |
|                       | 버그 수정 + 최종 검증         |
+--------------------------------------------------+
```

## 통합 체크포인트

| 시점 | 체크 항목 | 참여자 |
|------|-----------|--------|
| Week 1 완료 | API 스펙 최종 확인 (business-logic-model.md 기준) | 전원 |
| Week 2 완료 | Mock API 기반 UI 데모 | 개발자 2, 3 |
| Week 3 중간 | 고객 API 연동 완료 | 개발자 1, 2 |
| Week 3 완료 | 관리자 API + SSE 연동 완료 | 개발자 1, 3 |
| Week 4 완료 | 전체 통합 테스트 통과 | 전원 |

## 핵심 참조 문서

| 문서 | 경로 | 용도 |
|------|------|------|
| API 스펙 (Mock API 기반) | `aidlc-docs/construction/backend/functional-design/business-logic-model.md` | **전원 필독** — API Request/Response + SSE 이벤트 |
| 도메인 엔티티 | `aidlc-docs/construction/backend/functional-design/domain-entities.md` | 개발자 1 — DB 스키마 |
| 비즈니스 규칙 | `aidlc-docs/construction/backend/functional-design/business-rules.md` | 개발자 1 — 검증/에러 처리 |
| 요구사항 | `aidlc-docs/inception/requirements/requirements.md` | 전원 — 기능 요구사항 |
| User Stories | `aidlc-docs/inception/user-stories/stories.md` | 전원 — 스토리별 수용 기준 |
| 컴포넌트 설계 | `aidlc-docs/inception/application-design/application-design.md` | 전원 — 시스템 아키텍처 |
