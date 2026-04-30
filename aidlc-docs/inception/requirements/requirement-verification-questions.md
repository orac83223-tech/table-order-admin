# 테이블오더 서비스 - 요구사항 검증 질문

제공해주신 요구사항 문서를 분석한 결과, 몇 가지 명확히 해야 할 사항이 있습니다.
각 질문의 [Answer]: 태그 뒤에 선택지 문자를 입력해주세요.

---

## Question 1
백엔드 기술 스택으로 어떤 것을 선호하시나요?

A) Node.js + Express (JavaScript/TypeScript)
B) Spring Boot (Java/Kotlin)
C) Django/FastAPI (Python)
D) NestJS (TypeScript)
X) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 2
프론트엔드 기술 스택으로 어떤 것을 선호하시나요?

A) React (JavaScript/TypeScript)
B) Vue.js
C) Next.js (React 기반 풀스택)
D) Angular
X) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 3
데이터베이스로 어떤 것을 사용하시겠습니까?

A) PostgreSQL
B) MySQL
C) SQLite (개발/프로토타입용)
D) MongoDB (NoSQL)
X) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 4
이 프로젝트의 배포 환경은 어떻게 되나요?

A) 로컬 개발 환경만 (Docker Compose 등)
B) AWS 클라우드
C) Azure 클라우드
D) 자체 서버 (On-premises)
X) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 5
메뉴 이미지 관리는 어떻게 처리하시겠습니까? (요구사항에 이미지 URL로 명시되어 있습니다)

A) 외부 이미지 URL만 사용 (직접 업로드 없음)
B) 서버에 직접 이미지 업로드 및 저장
C) 클라우드 스토리지 (S3 등)에 업로드
X) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 6
동시 접속 사용자 규모를 어느 정도로 예상하시나요? (단일 매장 기준)

A) 소규모 (1~10 테이블, 동시 10명 이하)
B) 중규모 (10~30 테이블, 동시 30명 이하)
C) 대규모 (30+ 테이블, 동시 50명 이상)
X) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 7
이 서비스는 단일 매장용인가요, 다중 매장(멀티테넌트)을 지원해야 하나요?

A) 단일 매장 전용
B) 다중 매장 지원 (멀티테넌트)
X) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 8
관리자 계정 관리는 어떻게 하시겠습니까?

A) 매장당 1개의 관리자 계정 (고정)
B) 매장당 여러 관리자 계정 (역할 구분 없음)
C) 매장당 여러 관리자 계정 (역할별 권한 구분)
X) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 9
프로젝트의 주요 목적은 무엇인가요?

A) 학습/포트폴리오 목적
B) 프로토타입/PoC (Proof of Concept)
C) 실제 매장에서 사용할 프로덕션 서비스
X) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 10: Security Extensions
이 프로젝트에 보안 확장 규칙(Security Extension Rules)을 적용해야 하나요?

A) Yes — 모든 SECURITY 규칙을 blocking constraint로 적용 (프로덕션급 애플리케이션에 권장)
B) No — 모든 SECURITY 규칙 건너뛰기 (PoC, 프로토타입, 실험적 프로젝트에 적합)
X) Other (please describe after [Answer]: tag below)

[Answer]: B
