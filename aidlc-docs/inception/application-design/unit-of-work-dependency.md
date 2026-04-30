# 테이블오더 서비스 - Unit of Work 의존성

## 1. 유닛 간 의존성 매트릭스

| 유닛 (사용자) | Backend | Customer FE | Admin FE |
|--------------|:-------:|:-----------:|:--------:|
| **Backend** | — | | |
| **Customer FE** | O (REST) | — | |
| **Admin FE** | O (REST, SSE) | | — |

> O = 의존, — = 자기 자신

## 2. 의존성 상세

### Customer Frontend → Backend
- **통신 방식**: HTTP REST API
- **의존 유형**: Runtime 의존 (API 호출)
- **사용 API**: 테이블 로그인, 메뉴 조회, 주문 생성, 주문 내역 조회

### Admin Frontend → Backend
- **통신 방식**: HTTP REST API + SSE
- **의존 유형**: Runtime 의존 (API 호출 + 실시간 알림)
- **사용 API**: 관리자 로그인, 주문 관리, 테이블 관리, 메뉴 관리, SSE 구독

### Customer Frontend ↔ Admin Frontend
- **의존 없음**: 두 프론트엔드 앱은 서로 직접 통신하지 않음
- **간접 연결**: Backend를 통해 데이터 공유 (주문 생성 → SSE 알림)

```
+-------------------+                    +-------------------+
|  Customer FE      |     REST           |  Admin FE         |
|  (React/TS)       |--+            +--  |  (React/TS)       |
|  port: 3000       |  |            |    |  port: 3001       |
+-------------------+  |            |    +-------------------+
                       v            v           |
                  +-------------------+         | SSE
                  |  Backend          |<--------+
                  |  (Spring Boot)    |
                  |  port: 8080       |
                  +-------------------+
                       |
                       v
                  +-----------+
                  |  MySQL    |
                  |  port:3306|
                  +-----------+
```

## 3. 병렬 개발 전략 (3인)

### 완전 독립 개발 영역
| 개발자 1 (Backend) | 개발자 2 (Customer FE) | 개발자 3 (Admin FE) |
|-------------------|----------------------|-------------------|
| 데이터 모델 설계 | 메뉴 페이지 UI | 로그인 페이지 UI |
| API 엔드포인트 구현 | 장바구니 로직 | 대시보드 그리드 UI |
| JWT 인증 로직 | 주문 플로우 UI | 테이블 관리 UI |
| SSE 서버 구현 | 주문 내역 페이지 | 메뉴 관리 CRUD UI |
| 비즈니스 로직 | cartStore 구현 | SSE 클라이언트 구현 |

### 통합 포인트
| 시점 | 내용 | 참여자 |
|------|------|--------|
| API 계약 합의 | REST API 스펙 확정 | 전원 |
| 고객 API 통합 | 고객용 API 연동 | 개발자 1 + 2 |
| 관리자 API 통합 | 관리자용 API + SSE 연동 | 개발자 1 + 3 |
| 최종 통합 | Docker Compose 전체 통합 테스트 | 전원 |

### 개발 순서 권장

```
Week 1-2: 병렬 독립 개발 (Mock API 사용)
  개발자 1: 데이터 모델 + 핵심 API (메뉴, 주문, 인증)
  개발자 2: 고객 UI 전체 (Mock API 연동)
  개발자 3: 관리자 UI 전체 (Mock API 연동)

Week 3: 통합
  개발자 1+2: 고객 API 연동
  개발자 1+3: 관리자 API + SSE 연동

Week 4: 테스트 및 안정화
  전원: Docker Compose 통합 테스트 + 버그 수정
```
