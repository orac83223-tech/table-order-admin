# Admin FE - NFR Requirements Plan

## 개요
Unit 3 (Admin Frontend)의 비기능 요구사항을 평가하고 기술 스택 세부 결정을 확정합니다.

---

## 질문

아래 질문에 답변해주세요. 각 질문의 [Answer]: 태그 뒤에 선택지 알파벳을 입력해주세요.

### Question 1
Admin FE의 주요 사용 환경은 어떤 디바이스인가요?

A) 데스크톱 브라우저 전용 (반응형 불필요)
B) 데스크톱 + 태블릿 (기본 반응형)
C) 데스크톱 + 태블릿 + 모바일 (완전 반응형)
D) Other (please describe after [Answer]: tag below)

[Answer]: C

### Question 2
동시 접속 관리자 수는 어느 정도를 예상하나요?

A) 1명 (단일 매장, 단일 관리자)
B) 2~5명 (단일 매장, 복수 관리자)
C) 10명 이상 (다중 매장 시나리오)
D) Other (please describe after [Answer]: tag below)

[Answer]: A

### Question 3
브라우저 호환성 범위는?

A) 최신 Chrome만 지원 (개발 편의 우선)
B) Chrome + Safari + Firefox 최신 2개 버전
C) IE11 포함 레거시 브라우저 지원
D) Other (please describe after [Answer]: tag below)

[Answer]: A

### Question 4
접근성(Accessibility) 수준은?

A) 기본 수준 (시맨틱 HTML, 키보드 네비게이션)
B) WCAG 2.1 AA 준수 (스크린 리더, 색상 대비 등)
C) 접근성 고려하지 않음 (프로토타입 수준)
D) Other (please describe after [Answer]: tag below)

[Answer]: C

### Question 5
국제화(i18n) 지원이 필요한가요?

A) 한국어 단일 언어
B) 한국어 + 영어 (2개 언어)
C) 다국어 확장 가능한 구조 (현재는 한국어만)
D) Other (please describe after [Answer]: tag below)

[Answer]: B

### Question 6
테스트 전략은?

A) 단위 테스트 위주 (Jest + React Testing Library)
B) 단위 테스트 + E2E 테스트 (Playwright 또는 Cypress)
C) 테스트 없음 (프로토타입이므로 수동 테스트만)
D) Other (please describe after [Answer]: tag below)

[Answer]: B

---

## 실행 계획

- [x] Step 1: 답변 분석 및 NFR 요구사항 도출
- [x] Step 2: 성능 요구사항 정의 (페이지 로드, API 응답, SSE 지연)
- [x] Step 3: 가용성/안정성 요구사항 정의
- [x] Step 4: 유지보수성 요구사항 정의
- [x] Step 5: 기술 스택 세부 결정 (버전, 의존성)
- [x] Step 6: 아티팩트 생성 (nfr-requirements.md, tech-stack-decisions.md)
- [x] Step 7: 검토 및 승인 요청
