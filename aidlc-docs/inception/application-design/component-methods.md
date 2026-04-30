# 테이블오더 서비스 - 컴포넌트 메서드 정의

> **Note**: 상세 비즈니스 규칙은 Functional Design (CONSTRUCTION) 단계에서 정의됩니다.

---

## 1. auth 패키지

### AuthController
| 메서드 | HTTP | 경로 | 설명 |
|--------|------|------|------|
| `adminLogin()` | POST | `/api/admin/login` | 관리자 로그인 |
| `adminLogout()` | POST | `/api/admin/logout` | 관리자 로그아웃 |
| `tableLogin()` | POST | `/api/table/login` | 테이블 태블릿 로그인 |
| `refreshToken()` | POST | `/api/auth/refresh` | 토큰 갱신 |

### AuthService
| 메서드 | 입력 | 출력 | 설명 |
|--------|------|------|------|
| `authenticateAdmin(LoginRequest)` | 매장ID, 사용자명, 비밀번호 | TokenResponse | 관리자 인증 |
| `authenticateTable(TableLoginRequest)` | 매장ID, 테이블번호, 비밀번호 | TokenResponse | 테이블 인증 |
| `validateToken(String)` | JWT 토큰 | Boolean | 토큰 유효성 검증 |

### JwtTokenProvider
| 메서드 | 입력 | 출력 | 설명 |
|--------|------|------|------|
| `generateToken(Authentication)` | 인증 정보 | String (JWT) | 토큰 생성 |
| `validateToken(String)` | JWT 토큰 | Boolean | 토큰 검증 |
| `getClaimsFromToken(String)` | JWT 토큰 | Claims | 토큰에서 정보 추출 |

---

## 2. table 패키지

### TableController
| 메서드 | HTTP | 경로 | 설명 |
|--------|------|------|------|
| `setupTable()` | POST | `/api/admin/tables` | 테이블 초기 설정 |
| `getTables()` | GET | `/api/admin/tables` | 테이블 목록 조회 |
| `completeTable()` | POST | `/api/admin/tables/{id}/complete` | 테이블 이용 완료 |
| `getTableSession()` | GET | `/api/tables/{id}/session` | 현재 테이블 세션 조회 |

### TableService
| 메서드 | 입력 | 출력 | 설명 |
|--------|------|------|------|
| `setupTable(TableSetupRequest)` | 테이블번호, 비밀번호 | StoreTable | 테이블 초기 설정 |
| `getAllTables(Long storeId)` | 매장ID | List&lt;StoreTable&gt; | 테이블 목록 조회 |
| `completeTable(Long tableId)` | 테이블ID | void | 이용 완료 처리 |
| `startSession(Long tableId)` | 테이블ID | TableSession | 새 세션 시작 |
| `getCurrentSession(Long tableId)` | 테이블ID | TableSession | 현재 세션 조회 |

---

## 3. menu 패키지

### MenuController
| 메서드 | HTTP | 경로 | 설명 |
|--------|------|------|------|
| `getMenusByCategory()` | GET | `/api/menus?category={id}` | 카테고리별 메뉴 조회 |
| `getAllMenus()` | GET | `/api/menus` | 전체 메뉴 조회 |
| `getCategories()` | GET | `/api/categories` | 카테고리 목록 조회 |
| `createMenu()` | POST | `/api/admin/menus` | 메뉴 등록 |
| `updateMenu()` | PUT | `/api/admin/menus/{id}` | 메뉴 수정 |
| `deleteMenu()` | DELETE | `/api/admin/menus/{id}` | 메뉴 삭제 |
| `updateMenuOrder()` | PUT | `/api/admin/menus/order` | 메뉴 노출 순서 변경 |

### MenuService
| 메서드 | 입력 | 출력 | 설명 |
|--------|------|------|------|
| `getMenusByCategory(Long categoryId)` | 카테고리ID | List&lt;Menu&gt; | 카테고리별 메뉴 조회 |
| `getAllMenus(Long storeId)` | 매장ID | List&lt;Menu&gt; | 전체 메뉴 조회 |
| `getCategories(Long storeId)` | 매장ID | List&lt;Category&gt; | 카테고리 조회 |
| `createMenu(MenuCreateRequest)` | 메뉴 정보 | Menu | 메뉴 등록 |
| `updateMenu(Long id, MenuUpdateRequest)` | 메뉴ID, 수정 정보 | Menu | 메뉴 수정 |
| `deleteMenu(Long id)` | 메뉴ID | void | 메뉴 삭제 |
| `updateMenuOrder(List&lt;MenuOrderRequest&gt;)` | 순서 목록 | void | 순서 변경 |

---

## 4. order 패키지

### OrderController
| 메서드 | HTTP | 경로 | 설명 |
|--------|------|------|------|
| `createOrder()` | POST | `/api/orders` | 주문 생성 |
| `getOrdersBySession()` | GET | `/api/orders?sessionId={id}` | 세션별 주문 조회 |
| `getOrdersByTable()` | GET | `/api/admin/orders?tableId={id}` | 테이블별 주문 조회 |
| `updateOrderStatus()` | PUT | `/api/admin/orders/{id}/status` | 주문 상태 변경 |
| `deleteOrder()` | DELETE | `/api/admin/orders/{id}` | 주문 삭제 |
| `getOrderHistory()` | GET | `/api/admin/orders/history?tableId={id}` | 과거 주문 내역 조회 |
| `subscribeOrders()` | GET | `/api/admin/orders/subscribe` | SSE 주문 구독 |

### OrderService
| 메서드 | 입력 | 출력 | 설명 |
|--------|------|------|------|
| `createOrder(OrderCreateRequest)` | 주문 정보 | Order | 주문 생성 |
| `getOrdersBySession(Long sessionId)` | 세션ID | List&lt;Order&gt; | 세션별 주문 조회 |
| `getOrdersByTable(Long tableId)` | 테이블ID | List&lt;Order&gt; | 테이블별 주문 조회 |
| `updateOrderStatus(Long orderId, OrderStatus)` | 주문ID, 상태 | Order | 상태 변경 |
| `deleteOrder(Long orderId)` | 주문ID | void | 주문 삭제 |
| `getOrderHistory(Long tableId, LocalDate date)` | 테이블ID, 날짜 | List&lt;OrderHistory&gt; | 과거 내역 조회 |
| `moveOrdersToHistory(Long sessionId)` | 세션ID | void | 주문을 이력으로 이동 |

### OrderSseService
| 메서드 | 입력 | 출력 | 설명 |
|--------|------|------|------|
| `subscribe(Long storeId)` | 매장ID | SseEmitter | SSE 구독 |
| `notifyNewOrder(Long storeId, Order)` | 매장ID, 주문 | void | 신규 주문 알림 |
| `notifyOrderStatusChange(Long storeId, Order)` | 매장ID, 주문 | void | 상태 변경 알림 |
| `notifyOrderDeleted(Long storeId, Long orderId)` | 매장ID, 주문ID | void | 주문 삭제 알림 |
