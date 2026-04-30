# 테이블오더 서비스 - 컴포넌트 의존성

## 1. 의존성 매트릭스

| 컴포넌트 (사용자) | AuthService | TableService | MenuService | OrderService | OrderSseService |
|-------------------|:-----------:|:------------:|:-----------:|:------------:|:---------------:|
| **AuthController** | O | | | | |
| **TableController** | | O | | | |
| **MenuController** | | | O | | |
| **OrderController** | | | | O | O |
| **TableService** | | — | | O | |
| **OrderService** | | | O | — | O |
| **OrderSseService** | | | | | — |
| **SecurityConfig** | O | | | | |

> O = 의존, — = 자기 자신

## 2. 의존성 방향

```
AuthController -----> AuthService -----> AdminAccountRepository
                                  -----> JwtTokenProvider

TableController ----> TableService ----> StoreTableRepository
                                   ----> TableSessionRepository
                                   ----> OrderService (이용 완료)

MenuController -----> MenuService -----> MenuRepository
                                  -----> CategoryRepository

OrderController ----> OrderService ----> OrderRepository
                |                  ----> OrderItemRepository
                |                  ----> OrderHistoryRepository
                |                  ----> MenuService (검증)
                |                  ----> OrderSseService (알림)
                |
                +---> OrderSseService -> SseEmitter 관리
```

## 3. 통신 패턴

### 3.1 동기 통신 (HTTP REST)
- **고객 → 백엔드**: 메뉴 조회, 장바구니 → 주문 생성, 주문 내역 조회
- **관리자 → 백엔드**: 로그인, 메뉴 CRUD, 주문 상태 변경, 테이블 관리

### 3.2 비동기 통신 (SSE)
- **백엔드 → 관리자**: 신규 주문 알림, 주문 상태 변경 알림, 주문 삭제 알림

### 3.3 클라이언트 로컬 저장
- **장바구니**: localStorage에 저장, 서버 전송은 주문 확정 시에만
- **인증 토큰**: localStorage에 JWT 토큰 저장
- **테이블 설정**: localStorage에 매장ID, 테이블번호 저장

## 4. 데이터 흐름

### 4.1 고객 주문 플로우
```
[고객 태블릿]
     |
     | 1. 자동 로그인 (POST /api/table/login)
     v
[AuthService] --> JWT 토큰 발급
     |
     | 2. 메뉴 조회 (GET /api/menus)
     v
[MenuService] --> 메뉴 목록 반환
     |
     | 3. 장바구니 (localStorage)
     |
     | 4. 주문 생성 (POST /api/orders)
     v
[OrderService] --> 주문 저장 --> [OrderSseService] --> SSE 알림
     |
     | 5. 주문 내역 조회 (GET /api/orders?sessionId=...)
     v
[OrderService] --> 세션별 주문 목록 반환
```

### 4.2 관리자 모니터링 플로우
```
[관리자 PC]
     |
     | 1. 로그인 (POST /api/admin/login)
     v
[AuthService] --> JWT 토큰 발급
     |
     | 2. SSE 구독 (GET /api/admin/orders/subscribe)
     v
[OrderSseService] --> SseEmitter 연결
     |
     | 3. 실시간 주문 수신 (SSE 이벤트)
     v
[대시보드 업데이트]
     |
     | 4. 주문 상태 변경 (PUT /api/admin/orders/{id}/status)
     v
[OrderService] --> 상태 업데이트 --> [OrderSseService] --> SSE 알림
```

### 4.3 테이블 이용 완료 플로우
```
[관리자]
     |
     | 1. 이용 완료 (POST /api/admin/tables/{id}/complete)
     v
[TableService]
     |
     | 2. 세션 종료
     v
[OrderService.moveOrdersToHistory()]
     |
     | 3. 주문 -> OrderHistory 이동
     | 4. 현재 주문 삭제
     | 5. 테이블 리셋
     v
[SSE 알림] --> 대시보드 업데이트
```
