# 테이블오더 서비스 - 명확화 질문

일부 질문에서 복수 선택을 해주셨습니다. 구현을 위해 하나의 기술 스택을 결정해야 하므로, 아래 질문에 답변 부탁드립니다.

---

## Ambiguity 1: 백엔드 기술 스택
Q1에서 A(Node.js+Express), B(Spring Boot), C(Django/FastAPI) 세 가지를 선택하셨습니다.
MVP 구현을 위해 하나의 백엔드 기술 스택을 결정해야 합니다.

### Clarification Question 1
MVP 구현에 사용할 백엔드 기술 스택을 하나만 선택해주세요.

A) Node.js + Express (TypeScript) — 프론트엔드(React)와 동일 언어, 빠른 프로토타이핑에 유리
B) Spring Boot (Java/Kotlin) — 엔터프라이즈급 안정성, 강력한 타입 시스템
C) FastAPI (Python) — 빠른 개발 속도, 자동 API 문서 생성
X) Other (please describe after [Answer]: tag below)

[Answer]: B

## Ambiguity 2: 데이터베이스
Q3에서 A(PostgreSQL), B(MySQL), C(SQLite) 세 가지를 선택하셨습니다.
하나의 데이터베이스를 결정해야 합니다.

### Clarification Question 2
MVP 구현에 사용할 데이터베이스를 하나만 선택해주세요.

A) PostgreSQL — 기능이 풍부하고 확장성 우수, 프로덕션 전환 시에도 유리
B) MySQL — 널리 사용되며 안정적, 호스팅 옵션 다양
C) SQLite — 설치 불필요, 프로토타입에 가장 간편하지만 동시성 제한
X) Other (please describe after [Answer]: tag below)

[Answer]: B

## Ambiguity 3: 배포 환경 우선순위
Q4에서 A(로컬 개발 환경)와 B(AWS 클라우드) 두 가지를 선택하셨습니다.

### Clarification Question 3
MVP 단계에서의 배포 전략을 선택해주세요.

A) 로컬 개발 환경 우선 (Docker Compose) — MVP는 로컬에서 개발/테스트, 이후 AWS 배포 고려
B) AWS 클라우드 우선 — 처음부터 AWS 환경에 배포하며 개발
C) 둘 다 동시 지원 — 로컬 Docker Compose + AWS 배포 설정 모두 구성
X) Other (please describe after [Answer]: tag below)

[Answer]: A
