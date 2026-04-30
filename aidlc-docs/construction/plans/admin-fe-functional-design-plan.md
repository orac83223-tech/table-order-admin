# Admin FE - Functional Design Plan

## 개요
Unit 3 (Admin Frontend)의 Functional Design을 수행합니다.
관리자용 매장 관리 인터페이스의 컴포넌트 구조, 상태 관리, 사용자 인터랙션 플로우를 상세 설계합니다.

## 담당 스토리 (12개)
| 우선순위 | 스토리 |
|----------|--------|
| **High** | US-A01, US-A02, US-A03, US-A04, US-A06, US-A07, US-A08, US-A10, US-A11 |
| **Medium** | US-A09 |
| **Low** | US-A05, US-A12 |

---

## 질문

아래 질문에 답변해주세요. 각 질문의 [Answer]: 태그 뒤에 선택지 알파벳을 입력해주세요.

### Question 1
Admin FE의 UI 프레임워크/라이브러리 선호도가 있나요?

A) 순수 CSS + 직접 컴포넌트 구현 (최소 의존성)
B) Tailwind CSS (유틸리티 기반 스타일링)
C) MUI (Material UI) 또는 Ant Design 같은 컴포넌트 라이브러리
D) Other (please describe after [Answer]: tag below)

[Answer]: C

### Question 2
대시보드에서 테이블 카드 클릭 시 주문 상세를 어떤 방식으로 표시하고 싶나요?

A) 모달(팝업) 형태로 오버레이 표시
B) 사이드 패널(드로어) 형태로 슬라이드 표시
C) 별도 페이지로 이동
D) Other (please describe after [Answer]: tag below)

[Answer]: A

### Question 3
메뉴 관리에서 카테고리와 메뉴를 같은 페이지에서 관리할까요, 분리할까요?

A) 같은 페이지 — 좌측 카테고리 목록 + 우측 메뉴 목록 (2-panel 레이아웃)
B) 탭으로 분리 — 카테고리 관리 탭 / 메뉴 관리 탭
C) 별도 페이지 — 카테고리 관리 페이지 / 메뉴 관리 페이지
D) Other (please describe after [Answer]: tag below)

[Answer]: A

### Question 4
상태 관리 라이브러리 선호도가 있나요?

A) Zustand (경량, 간단한 API)
B) Redux Toolkit (표준적, 대규모 앱에 적합)
C) React Context + useReducer (내장 기능만 사용)
D) Jotai 또는 Recoil (Atomic 패턴)
E) Other (please describe after [Answer]: tag below)

[Answer]: A

### Question 5
SSE(Server-Sent Events) 연결이 끊어졌을 때의 재연결 전략은?

A) 자동 재연결 (3초 간격, 최대 5회 시도 후 수동 재연결 버튼 표시)
B) 즉시 수동 재연결 버튼 표시 (사용자가 직접 재연결)
C) 자동 재연결 (무한 재시도, 지수 백오프)
D) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## 실행 계획

- [x] Step 1: 페이지별 컴포넌트 계층 구조 설계
- [x] Step 2: 각 컴포넌트의 Props/State 인터페이스 정의
- [x] Step 3: 사용자 인터랙션 플로우 설계 (로그인 → 대시보드 → 주문관리 → 메뉴관리)
- [x] Step 4: 상태 관리 스토어 설계 (authStore, dashboardStore, menuStore)
- [x] Step 5: API 연동 포인트 매핑 (각 컴포넌트 ↔ Backend API)
- [x] Step 6: SSE 이벤트 핸들링 설계
- [x] Step 7: 폼 검증 규칙 정의 (로그인, 메뉴 등록/수정, 테이블 설정)
- [x] Step 8: 에러 처리 및 로딩 상태 설계
- [x] Step 9: 아티팩트 생성 (business-logic-model.md, business-rules.md, frontend-components.md)
- [x] Step 10: 검토 및 승인 요청
