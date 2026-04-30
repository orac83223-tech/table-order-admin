# 테이블오더 서비스 - Application Design Plan

## 1. 계획 개요

요구사항과 User Stories를 기반으로 시스템의 컴포넌트, 서비스 레이어, 의존성을 설계합니다.

---

## 2. 질문 (Questions)

### Question 1
Spring Boot 백엔드의 패키지 구조를 어떻게 하시겠습니까?

A) Layered Architecture — controller / service / repository 계층별 패키지 구조
B) Feature-Based — 기능별 패키지 구조 (menu/, order/, table/ 등 각 기능 안에 controller, service, repository 포함)
C) Hexagonal Architecture — domain / application / adapter 포트-어댑터 패키지 구조
X) Other (please describe after [Answer]: tag below)

[Answer]: b

### Question 2
React 프론트엔드에서 고객용과 관리자용 인터페이스를 어떻게 구성하시겠습니까?

A) 단일 React 앱 — 라우팅으로 고객/관리자 화면 분리 (예: /customer/*, /admin/*)
B) 별도 React 앱 2개 — 고객용 앱과 관리자용 앱을 독립적으로 구성
X) Other (please describe after [Answer]: tag below)

[Answer]: a

### Question 3
API 설계 스타일을 어떻게 하시겠습니까?

A) RESTful API — 리소스 기반 URL 설계 (표준적)
B) RESTful API + OpenAPI(Swagger) 문서 자동 생성
X) Other (please describe after [Answer]: tag below)

[Answer]: a

---

## 3. 실행 계획 (Execution Plan)

### Phase A: 컴포넌트 식별 및 정의
- [x] Step 1: 백엔드 컴포넌트 식별 (Controller, Service, Repository 계층)
- [x] Step 2: 프론트엔드 컴포넌트 식별 (페이지, 공통 컴포넌트)
- [x] Step 3: components.md 생성

### Phase B: 컴포넌트 메서드 정의
- [x] Step 4: 백엔드 API 엔드포인트 및 서비스 메서드 시그니처 정의
- [x] Step 5: component-methods.md 생성

### Phase C: 서비스 레이어 설계
- [x] Step 6: 서비스 정의 및 오케스트레이션 패턴 설계
- [x] Step 7: services.md 생성

### Phase D: 의존성 및 통신 패턴
- [x] Step 8: 컴포넌트 간 의존성 매트릭스 작성
- [x] Step 9: 데이터 흐름 다이어그램 작성
- [x] Step 10: component-dependency.md 생성

### Phase E: 통합 문서
- [x] Step 11: application-design.md 통합 문서 생성
- [x] Step 12: 설계 완전성 및 일관성 검증
