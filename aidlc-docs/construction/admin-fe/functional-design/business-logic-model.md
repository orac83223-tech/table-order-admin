# Admin FE - 비즈니스 로직 모델

## 1. 사용자 인터랙션 플로우

### 1.1 로그인 플로우 (US-A01)
```
1. 사용자가 /login 페이지 접근
2. 매장 식별자, 사용자명, 비밀번호 입력
3. 로그인 버튼 클릭
4. POST /api/admin/login 호출
5. 성공 시:
   - JWT 토큰 localStorage 저장
   - authStore 업데이트 (token, admin 정보)
   - /dashboard로 리다이렉트
6. 실패 시:
   - 에러 메시지 표시 ("매장 식별자 또는 인증 정보가 올바르지 않습니다")
   - 입력 필드 유지
```

### 1.2 자동 인증 확인 플로우
```
1. 앱 로드 시 authStore.checkAuth() 호출
2. localStorage에서 토큰 확인
3. 토큰 존재 시:
   - JWT 디코딩하여 exp 클레임 확인
   - 만료 전 → isAuthenticated = true, 현재 페이지 유지
   - 만료됨 → 토큰 삭제, /login 리다이렉트
4. 토큰 없음 → /login 리다이렉트
```

### 1.3 대시보드 플로우 (US-A02, A03, A04)
```
1. DashboardPage 마운트
2. dashboardStore.fetchTables() → GET /api/admin/tables
3. SSE 연결 시작 → GET /api/admin/orders/subscribe
4. 테이블 카드 그리드 렌더링
5. SSE 이벤트 수신 시:
   - NEW_ORDER → 해당 테이블 카드 업데이트 + 강조 표시 (5초 후 해제)
   - ORDER_STATUS_CHANGED → 해당 주문 상태 업데이트
   - ORDER_DELETED → 해당 테이블 주문 제거 + 총액 재계산
   - TABLE_COMPLETED → 해당 테이블 리셋 (주문 0, 비활성)
6. 테이블 카드 클릭:
   - dashboardStore.fetchTableOrders(tableId) → GET /api/admin/orders?tableId={id}
   - OrderDetailModal 열기
7. 모달 내 주문 상태 변경:
   - PUT /api/admin/orders/{id}/status
   - 성공 시 로컬 상태 업데이트 + 스낵바 알림
8. 모달 내 주문 삭제:
   - 확인 팝업 표시
   - DELETE /api/admin/orders/{id}
   - 성공 시 로컬 상태 업데이트 + 총액 재계산 + 스낵바 알림
```

### 1.4 테이블 설정 플로우 (US-A06)
```
1. 대시보드 상단 "테이블 설정" 버튼 클릭
2. 테이블 설정 Dialog 열기
3. 테이블 번호, 비밀번호 입력
4. POST /api/admin/tables
5. 성공 시:
   - Dialog 닫기
   - 테이블 목록 새로고침
   - 스낵바 알림 ("테이블 N번 설정 완료")
6. 실패 시:
   - 에러 메시지 표시
```

### 1.5 테이블 이용 완료 플로우 (US-A08)
```
1. 테이블 카드의 "이용 완료" 버튼 클릭
2. TableCompleteDialog 표시 ("테이블 N번 이용 완료 처리하시겠습니까?")
3. 확인 클릭:
   - POST /api/admin/tables/{id}/complete
   - 성공 시: 테이블 카드 리셋 (주문 0, 비활성) + 스낵바 알림
   - 실패 시: 에러 스낵바
4. 취소 클릭: Dialog 닫기
```

### 1.6 메뉴 관리 플로우 (US-A10, A11, A12)
```
1. MenuManagePage 마운트
2. menuStore.fetchCategories() → GET /api/categories
3. 첫 번째 카테고리 자동 선택
4. menuStore.fetchMenus(categoryId) → GET /api/menus?category={id}

카테고리 관리:
5a. 카테고리 추가: CategoryForm Dialog → POST /api/admin/categories
5b. 카테고리 수정: CategoryForm Dialog (편집 모드) → PUT /api/admin/categories/{id}
5c. 카테고리 삭제: ConfirmDialog → DELETE /api/admin/categories/{id}

메뉴 관리:
6a. 메뉴 추가: MenuForm Dialog → POST /api/admin/menus
6b. 메뉴 수정: MenuForm Dialog (편집 모드) → PUT /api/admin/menus/{id}
6c. 메뉴 삭제: ConfirmDialog → DELETE /api/admin/menus/{id}
6d. 메뉴 순서 변경: MenuOrderEditor → PUT /api/admin/menus/order
```

### 1.7 과거 내역 조회 플로우 (US-A09)
```
1. OrderHistoryPage 마운트
2. 테이블 목록 로드 (필터용)
3. 사용자가 테이블 선택 + 날짜 선택
4. GET /api/admin/orders/history?tableId={id}&date={YYYY-MM-DD}
5. HistoryTable에 결과 표시
6. 결과 없을 시 "해당 조건의 주문 내역이 없습니다" 표시
```

---

## 2. SSE 이벤트 핸들링 설계

### 2.1 SSE 클라이언트 (sseClient.ts)
```
연결 설정:
- URL: /api/admin/orders/subscribe
- Headers: Authorization: Bearer {token}
- withCredentials: true

이벤트 리스너:
- "NEW_ORDER" → dashboardStore.handleNewOrder()
- "ORDER_STATUS_CHANGED" → dashboardStore.handleOrderStatusChanged()
- "ORDER_DELETED" → dashboardStore.handleOrderDeleted()
- "TABLE_COMPLETED" → dashboardStore.handleTableCompleted()

재연결 전략:
- 연결 끊김 감지 시 sseStatus = 'reconnecting'
- 3초 간격으로 재연결 시도
- 최대 5회 시도
- 5회 초과 시: sseStatus = 'disconnected', 수동 재연결 버튼 표시
- 재연결 성공 시: sseRetryCount 리셋, fetchTables() 호출 (데이터 동기화)
```

### 2.2 SSE 이벤트별 상태 업데이트

#### NEW_ORDER
```
1. tables 배열에서 해당 tableId 찾기
2. 테이블의 totalOrderAmount 업데이트
3. recentOrders 앞에 새 주문 추가 (최대 3개 유지)
4. isActive = true 설정
5. highlightedTableIds에 tableId 추가
6. 5초 후 clearHighlight(tableId) 호출
7. 현재 열린 OrderDetailModal이 해당 테이블이면 orders 목록에도 추가
```

#### ORDER_STATUS_CHANGED
```
1. tables 배열에서 해당 tableId의 recentOrders 업데이트
2. 현재 열린 OrderDetailModal이 해당 테이블이면 해당 주문 상태 업데이트
```

#### ORDER_DELETED
```
1. tables 배열에서 해당 tableId 찾기
2. totalOrderAmount = newTotalOrderAmount로 업데이트
3. recentOrders에서 해당 주문 제거
4. 현재 열린 OrderDetailModal이 해당 테이블이면 해당 주문 제거
```

#### TABLE_COMPLETED
```
1. tables 배열에서 해당 tableId 찾기
2. isActive = false, currentSessionId = null
3. totalOrderAmount = 0, recentOrders = []
4. 현재 열린 OrderDetailModal이 해당 테이블이면 모달 닫기
```

---

## 3. API 연동 포인트 매핑

| 페이지/컴포넌트 | API 엔드포인트 | 용도 |
|-----------------|---------------|------|
| LoginPage | POST /api/admin/login | 관리자 로그인 |
| Header | POST /api/admin/logout | 로그아웃 |
| DashboardPage | GET /api/admin/tables | 테이블 목록 |
| DashboardPage | GET /api/admin/orders/subscribe | SSE 구독 |
| OrderDetailModal | GET /api/admin/orders?tableId={id} | 테이블별 주문 |
| OrderDetailModal | PUT /api/admin/orders/{id}/status | 상태 변경 |
| OrderDeleteDialog | DELETE /api/admin/orders/{id} | 주문 삭제 |
| TableCompleteDialog | POST /api/admin/tables/{id}/complete | 이용 완료 |
| DashboardPage | POST /api/admin/tables | 테이블 설정 |
| CategoryPanel | GET /api/categories | 카테고리 목록 |
| CategoryPanel | POST /api/admin/categories | 카테고리 등록 |
| CategoryPanel | PUT /api/admin/categories/{id} | 카테고리 수정 |
| CategoryPanel | DELETE /api/admin/categories/{id} | 카테고리 삭제 |
| MenuList | GET /api/menus?category={id} | 메뉴 목록 |
| MenuForm | POST /api/admin/menus | 메뉴 등록 |
| MenuForm | PUT /api/admin/menus/{id} | 메뉴 수정 |
| MenuList | DELETE /api/admin/menus/{id} | 메뉴 삭제 |
| MenuOrderEditor | PUT /api/admin/menus/order | 순서 변경 |
| HistoryFilter | GET /api/admin/tables | 테이블 목록 (필터) |
| HistoryTable | GET /api/admin/orders/history | 과거 내역 |

---

## 4. Mock API 설계

Backend API가 완성되기 전까지 Mock 데이터로 개발합니다.

### Mock 데이터 구조 (mocks/data.ts)
```
- mockTables: TableInfo[] (5개 테이블, 2개 활성)
- mockOrders: Record<number, TableOrders> (테이블별 주문)
- mockCategories: Category[] (3개: 메인메뉴, 사이드, 음료)
- mockMenus: Menu[] (카테고리별 3-4개)
- mockHistory: OrderHistory[] (과거 내역 5건)
```

### Mock SSE 이벤트
```
- 개발 모드에서 setInterval로 5초마다 랜덤 SSE 이벤트 발생
- NEW_ORDER, ORDER_STATUS_CHANGED 이벤트 시뮬레이션
- 환경 변수 VITE_USE_MOCK=true 로 Mock 모드 전환
```
