# 테이블오더 서비스 - Unit of Work Story Map

## 스토리-유닛 매핑

### Unit 1: Backend (table-order-backend) — 개발자 1

| Story ID | 스토리명 | 우선순위 | Backend 작업 |
|----------|----------|----------|-------------|
| US-C01 | 테이블 초기 설정 | High | 테이블 인증 API, 세션 생성 |
| US-C02 | 자동 로그인 | High | 테이블 로그인 API, JWT 발급 |
| US-C03 | 카테고리별 메뉴 조회 | High | 메뉴/카테고리 조회 API |
| US-C07 | 주문 확정 | High | 주문 생성 API, 검증, SSE 알림 |
| US-C08 | 현재 세션 주문 내역 조회 | High | 세션별 주문 조회 API |
| US-A01 | 관리자 로그인 | High | 관리자 인증 API, JWT 발급 |
| US-A02 | 실시간 주문 대시보드 | High | SSE 구독 API, 주문 조회 API |
| US-A03 | 주문 상세 보기 | High | 테이블별 주문 조회 API |
| US-A04 | 주문 상태 변경 | High | 주문 상태 변경 API, SSE 알림 |
| US-A06 | 테이블 초기 설정 | High | 테이블 설정 API |
| US-A07 | 주문 삭제 (직권 수정) | High | 주문 삭제 API, 총액 재계산, SSE 알림 |
| US-A08 | 테이블 이용 완료 처리 | High | 이용 완료 API, 이력 이동 |
| US-A09 | 과거 주문 내역 조회 | Medium | 과거 내역 조회 API |
| US-A10 | 메뉴 등록 | High | 메뉴 등록 API, 검증 |
| US-A11 | 메뉴 수정 및 삭제 | High | 메뉴 수정/삭제 API |
| US-A12 | 메뉴 노출 순서 조정 | Low | 메뉴 순서 변경 API |

**Backend 관련 스토리**: 16개

---

### Unit 2: Customer Frontend (table-order-customer) — 개발자 2

| Story ID | 스토리명 | 우선순위 | Frontend 작업 |
|----------|----------|----------|--------------|
| US-C01 | 테이블 초기 설정 | High | 설정 폼 UI, localStorage 저장 |
| US-C02 | 자동 로그인 | High | 자동 로그인 로직, 토큰 관리 |
| US-C03 | 카테고리별 메뉴 조회 | High | 메뉴 페이지, 카테고리 탭, 메뉴 카드 |
| US-C04 | 메뉴 장바구니 추가 | High | 장바구니 추가 버튼, cartStore |
| US-C05 | 장바구니 수량 조절 및 삭제 | High | 장바구니 페이지, 수량 조절 UI |
| US-C06 | 장바구니 데이터 유지 | Medium | localStorage 연동 |
| US-C07 | 주문 확정 | High | 주문 확인 페이지, 성공 페이지 (5초 리다이렉트) |
| US-C08 | 현재 세션 주문 내역 조회 | High | 주문 내역 페이지 |
| US-C09 | 주문 상태 확인 | Medium | 상태 배지 컴포넌트 |

**Customer Frontend 관련 스토리**: 9개

---

### Unit 3: Admin Frontend (table-order-admin) — 개발자 3

| Story ID | 스토리명 | 우선순위 | Frontend 작업 |
|----------|----------|----------|--------------|
| US-A01 | 관리자 로그인 | High | 로그인 폼, 토큰 관리 |
| US-A02 | 실시간 주문 대시보드 | High | 대시보드 그리드, SSE 클라이언트, 테이블 카드 |
| US-A03 | 주문 상세 보기 | High | 주문 상세 모달/패널 |
| US-A04 | 주문 상태 변경 | High | 상태 변경 버튼 |
| US-A05 | 테이블별 필터링 | Low | 필터 UI |
| US-A06 | 테이블 초기 설정 | High | 테이블 설정 폼 |
| US-A07 | 주문 삭제 (직권 수정) | High | 삭제 버튼, 확인 팝업 |
| US-A08 | 테이블 이용 완료 처리 | High | 이용 완료 버튼, 확인 팝업 |
| US-A09 | 과거 주문 내역 조회 | Medium | 과거 내역 모달, 날짜 필터 |
| US-A10 | 메뉴 등록 | High | 메뉴 등록 폼 |
| US-A11 | 메뉴 수정 및 삭제 | High | 메뉴 수정 폼, 삭제 확인 팝업 |
| US-A12 | 메뉴 노출 순서 조정 | Low | 순서 조정 UI |

**Admin Frontend 관련 스토리**: 12개

---

## 스토리 커버리지 검증

| 검증 항목 | 결과 |
|-----------|------|
| 전체 스토리 수 | 21개 |
| Backend에 매핑된 스토리 | 16개 |
| Customer FE에 매핑된 스토리 | 9개 |
| Admin FE에 매핑된 스토리 | 12개 |
| 미할당 스토리 | 0개 ✅ |
| Customer FE 전용 스토리 | 3개 (US-C04, US-C05, US-C06 — 장바구니 클라이언트 로직) |
| 3유닛 모두 관련 스토리 | 0개 (Customer/Admin은 서로 독립) |

## 담당자별 작업량

| 담당자 | 유닛 | 스토리 수 | High | Medium | Low |
|--------|------|-----------|------|--------|-----|
| 개발자 1 | Backend | 16개 | 13 | 1 | 2 |
| 개발자 2 | Customer FE | 9개 | 7 | 2 | 0 |
| 개발자 3 | Admin FE | 12개 | 9 | 1 | 2 |
