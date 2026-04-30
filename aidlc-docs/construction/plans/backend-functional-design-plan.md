# Backend Functional Design Plan

## 1. 계획 개요

Backend 유닛(table-order-backend)의 상세 비즈니스 로직, 도메인 모델, API Request/Response 스펙을 설계합니다.
이 설계는 프론트엔드 유닛의 Mock API 기반이 됩니다.

---

## 2. 질문 (Questions)

### Question 1
주문 번호 생성 방식을 어떻게 하시겠습니까?

A) 자동 증가 숫자 (1, 2, 3, ...) — 단순, 테이블 세션 내에서 순차 번호
B) 날짜+순번 형식 (20260430-001) — 날짜별 구분 가능
C) UUID — 고유성 보장, 추측 불가
X) Other (please describe after [Answer]: tag below)

[Answer]: B

### Question 2
메뉴 카테고리는 고정 카테고리인가요, 관리자가 동적으로 추가/삭제할 수 있나요?

A) 고정 카테고리 — 시스템에 미리 정의된 카테고리만 사용
B) 동적 카테고리 — 관리자가 카테고리를 자유롭게 추가/수정/삭제 가능
X) Other (please describe after [Answer]: tag below)

[Answer]: B

### Question 3
테이블 세션 시작 시점은 언제인가요?

A) 첫 주문 생성 시 자동으로 세션 시작 (요구사항 문서 기준)
B) 관리자가 수동으로 세션 시작
X) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## 3. 실행 계획 (Execution Plan)

### Phase A: 도메인 엔티티 설계
- [x] Step 1: 핵심 엔티티 정의 (Store, AdminAccount, StoreTable, TableSession, Category, Menu, Order, OrderItem, OrderHistory)
- [x] Step 2: 엔티티 관계 다이어그램 작성
- [x] Step 3: domain-entities.md 생성

### Phase B: 비즈니스 로직 모델
- [x] Step 4: API Request/Response DTO 스펙 정의 (프론트엔드 Mock API 기반)
- [x] Step 5: 주요 비즈니스 플로우 정의 (주문 생성, 이용 완료, 세션 관리)
- [x] Step 6: business-logic-model.md 생성

### Phase C: 비즈니스 규칙
- [x] Step 7: 검증 규칙 정의 (입력 검증, 비즈니스 제약)
- [x] Step 8: 에러 처리 규칙 정의
- [x] Step 9: business-rules.md 생성

### Phase D: 검증
- [x] Step 10: 설계 완전성 검증 (모든 스토리 커버 확인)
