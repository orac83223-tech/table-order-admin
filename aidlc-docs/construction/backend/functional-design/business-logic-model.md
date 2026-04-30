# Backend - 비즈니스 로직 모델

## 1. API Request/Response 스펙 (Mock API 기반)

### 공통 응답 형식
```json
{
  "success": true,
  "data": { ... },
  "error": null
}
```

```json
{
  "success": false,
  "data": null,
  "error": {
    "code": "ERROR_CODE",
    "message": "에러 메시지"
  }
}
```

---

### 1.1 인증 API

#### POST /api/table/login — 테이블 로그인
**Request**:
```json
{
  "storeCode": "STORE001",
  "tableNumber": 5,
  "password": "table-password"
}
```
**Response (200)**:
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "tableId": 1,
    "tableNumber": 5,
    "storeId": 1,
    "storeName": "맛있는 식당",
    "sessionId": null
  }
}
```

#### POST /api/admin/login — 관리자 로그인
**Request**:
```json
{
  "storeCode": "STORE001",
  "username": "admin",
  "password": "admin-password"
}
```
**Response (200)**:
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "adminId": 1,
    "username": "admin",
    "storeId": 1,
    "storeName": "맛있는 식당"
  }
}
```

#### POST /api/admin/logout — 관리자 로그아웃
**Response (200)**:
```json
{
  "success": true,
  "data": null
}
```

---

### 1.2 메뉴 API

#### GET /api/categories — 카테고리 목록 조회
**Response (200)**:
```json
{
  "success": true,
  "data": [
    { "id": 1, "name": "메인 메뉴", "displayOrder": 1 },
    { "id": 2, "name": "사이드", "displayOrder": 2 },
    { "id": 3, "name": "음료", "displayOrder": 3 }
  ]
}
```

#### GET /api/menus — 전체 메뉴 조회
**Query Params**: `?category={categoryId}` (선택)
**Response (200)**:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "categoryId": 1,
      "name": "김치찌개",
      "price": 9000,
      "description": "진한 김치찌개",
      "imageUrl": "https://example.com/kimchi.jpg",
      "displayOrder": 1
    },
    {
      "id": 2,
      "categoryId": 1,
      "name": "된장찌개",
      "price": 8000,
      "description": "구수한 된장찌개",
      "imageUrl": "https://example.com/doenjang.jpg",
      "displayOrder": 2
    }
  ]
}
```

#### POST /api/admin/menus — 메뉴 등록
**Request**:
```json
{
  "categoryId": 1,
  "name": "불고기",
  "price": 12000,
  "description": "양념 불고기",
  "imageUrl": "https://example.com/bulgogi.jpg"
}
```
**Response (201)**:
```json
{
  "success": true,
  "data": {
    "id": 3,
    "categoryId": 1,
    "name": "불고기",
    "price": 12000,
    "description": "양념 불고기",
    "imageUrl": "https://example.com/bulgogi.jpg",
    "displayOrder": 3
  }
}
```

#### PUT /api/admin/menus/{id} — 메뉴 수정
**Request**:
```json
{
  "categoryId": 1,
  "name": "양념 불고기",
  "price": 13000,
  "description": "특제 양념 불고기",
  "imageUrl": "https://example.com/bulgogi2.jpg"
}
```
**Response (200)**:
```json
{
  "success": true,
  "data": {
    "id": 3,
    "categoryId": 1,
    "name": "양념 불고기",
    "price": 13000,
    "description": "특제 양념 불고기",
    "imageUrl": "https://example.com/bulgogi2.jpg",
    "displayOrder": 3
  }
}
```

#### DELETE /api/admin/menus/{id} — 메뉴 삭제
**Response (200)**:
```json
{
  "success": true,
  "data": null
}
```

#### PUT /api/admin/menus/order — 메뉴 순서 변경
**Request**:
```json
{
  "menuOrders": [
    { "menuId": 1, "displayOrder": 2 },
    { "menuId": 2, "displayOrder": 1 },
    { "menuId": 3, "displayOrder": 3 }
  ]
}
```
**Response (200)**:
```json
{
  "success": true,
  "data": null
}
```

#### POST /api/admin/categories — 카테고리 등록
**Request**:
```json
{
  "name": "디저트"
}
```
**Response (201)**:
```json
{
  "success": true,
  "data": {
    "id": 4,
    "name": "디저트",
    "displayOrder": 4
  }
}
```

#### PUT /api/admin/categories/{id} — 카테고리 수정
**Request**:
```json
{
  "name": "디저트/간식"
}
```
**Response (200)**:
```json
{
  "success": true,
  "data": {
    "id": 4,
    "name": "디저트/간식",
    "displayOrder": 4
  }
}
```

#### DELETE /api/admin/categories/{id} — 카테고리 삭제
**Response (200)**:
```json
{
  "success": true,
  "data": null
}
```

---

### 1.3 주문 API

#### POST /api/orders — 주문 생성
**Request**:
```json
{
  "tableId": 1,
  "items": [
    { "menuId": 1, "quantity": 2 },
    { "menuId": 3, "quantity": 1 }
  ]
}
```
**Response (201)**:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "orderNumber": "20260430-001",
    "tableId": 1,
    "tableNumber": 5,
    "sessionId": 1,
    "totalAmount": 30000,
    "status": "PENDING",
    "items": [
      {
        "id": 1,
        "menuId": 1,
        "menuName": "김치찌개",
        "quantity": 2,
        "unitPrice": 9000,
        "subtotal": 18000
      },
      {
        "id": 2,
        "menuId": 3,
        "menuName": "불고기",
        "quantity": 1,
        "unitPrice": 12000,
        "subtotal": 12000
      }
    ],
    "createdAt": "2026-04-30T12:30:00"
  }
}
```

#### GET /api/orders?sessionId={sessionId} — 세션별 주문 조회
**Response (200)**:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "orderNumber": "20260430-001",
      "totalAmount": 30000,
      "status": "PREPARING",
      "items": [
        { "menuName": "김치찌개", "quantity": 2, "unitPrice": 9000, "subtotal": 18000 },
        { "menuName": "불고기", "quantity": 1, "unitPrice": 12000, "subtotal": 12000 }
      ],
      "createdAt": "2026-04-30T12:30:00"
    }
  ]
}
```

#### GET /api/admin/orders?tableId={tableId} — 테이블별 주문 조회
**Response (200)**:
```json
{
  "success": true,
  "data": {
    "tableId": 1,
    "tableNumber": 5,
    "totalOrderAmount": 30000,
    "orders": [
      {
        "id": 1,
        "orderNumber": "20260430-001",
        "totalAmount": 30000,
        "status": "PREPARING",
        "items": [
          { "menuName": "김치찌개", "quantity": 2, "unitPrice": 9000, "subtotal": 18000 },
          { "menuName": "불고기", "quantity": 1, "unitPrice": 12000, "subtotal": 12000 }
        ],
        "createdAt": "2026-04-30T12:30:00"
      }
    ]
  }
}
```

#### PUT /api/admin/orders/{id}/status — 주문 상태 변경
**Request**:
```json
{
  "status": "PREPARING"
}
```
**Response (200)**:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "orderNumber": "20260430-001",
    "status": "PREPARING",
    "updatedAt": "2026-04-30T12:35:00"
  }
}
```

#### DELETE /api/admin/orders/{id} — 주문 삭제
**Response (200)**:
```json
{
  "success": true,
  "data": {
    "deletedOrderId": 1,
    "tableId": 1,
    "newTotalOrderAmount": 0
  }
}
```

#### GET /api/admin/orders/history?tableId={tableId}&date={YYYY-MM-DD} — 과거 내역 조회
**Response (200)**:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "orderNumber": "20260430-001",
      "tableNumber": 5,
      "totalAmount": 30000,
      "status": "COMPLETED",
      "items": [
        { "menuName": "김치찌개", "quantity": 2, "unitPrice": 9000, "subtotal": 18000 }
      ],
      "orderedAt": "2026-04-30T12:30:00",
      "completedAt": "2026-04-30T14:00:00"
    }
  ]
}
```

#### GET /api/admin/orders/subscribe — SSE 구독
**Response**: SSE Stream (text/event-stream)
```
event: NEW_ORDER
data: {"orderId":1,"orderNumber":"20260430-001","tableId":1,"tableNumber":5,"totalAmount":30000,"status":"PENDING","items":[{"menuName":"김치찌개","quantity":2}],"createdAt":"2026-04-30T12:30:00"}

event: ORDER_STATUS_CHANGED
data: {"orderId":1,"orderNumber":"20260430-001","tableId":1,"tableNumber":5,"status":"PREPARING","updatedAt":"2026-04-30T12:35:00"}

event: ORDER_DELETED
data: {"orderId":1,"tableId":1,"tableNumber":5,"newTotalOrderAmount":0}

event: TABLE_COMPLETED
data: {"tableId":1,"tableNumber":5,"completedAt":"2026-04-30T14:00:00"}
```

---

### 1.4 테이블 관리 API

#### POST /api/admin/tables — 테이블 설정
**Request**:
```json
{
  "tableNumber": 5,
  "password": "table-password"
}
```
**Response (201)**:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "tableNumber": 5,
    "createdAt": "2026-04-30T09:00:00"
  }
}
```

#### GET /api/admin/tables — 테이블 목록 조회
**Response (200)**:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "tableNumber": 1,
      "currentSessionId": 1,
      "isActive": true,
      "totalOrderAmount": 30000,
      "recentOrders": [
        {
          "orderNumber": "20260430-001",
          "totalAmount": 30000,
          "status": "PREPARING",
          "createdAt": "2026-04-30T12:30:00"
        }
      ]
    },
    {
      "id": 2,
      "tableNumber": 2,
      "currentSessionId": null,
      "isActive": false,
      "totalOrderAmount": 0,
      "recentOrders": []
    }
  ]
}
```

#### POST /api/admin/tables/{id}/complete — 테이블 이용 완료
**Response (200)**:
```json
{
  "success": true,
  "data": {
    "tableId": 1,
    "tableNumber": 5,
    "completedAt": "2026-04-30T14:00:00",
    "totalOrderAmount": 30000,
    "orderCount": 3
  }
}
```

#### GET /api/tables/{id}/session — 현재 테이블 세션 조회
**Response (200)**:
```json
{
  "success": true,
  "data": {
    "sessionId": 1,
    "tableId": 1,
    "tableNumber": 5,
    "startedAt": "2026-04-30T12:30:00",
    "isActive": true
  }
}
```
**Response (200, 세션 없음)**:
```json
{
  "success": true,
  "data": null
}
```

---

## 2. 주요 비즈니스 플로우

### 2.1 주문 생성 플로우
```
1. 클라이언트가 POST /api/orders 호출
2. JWT 토큰에서 tableId, storeId 추출
3. 주문 항목의 menuId 유효성 검증 (존재 여부, 해당 매장 소속 여부)
4. 현재 활성 세션 확인
   - 활성 세션 있음 → 해당 세션에 주문 연결
   - 활성 세션 없음 → 새 세션 자동 생성 (첫 주문)
5. 주문 번호 생성 (YYYYMMDD-NNN, 매장별 일일 순번)
6. 주문 + 주문항목 저장 (트랜잭션)
7. 총 금액 계산 (각 항목의 quantity * unitPrice 합산)
8. SSE로 관리자에게 NEW_ORDER 이벤트 발송
9. 주문 응답 반환
```

### 2.2 테이블 이용 완료 플로우
```
1. 관리자가 POST /api/admin/tables/{id}/complete 호출
2. 해당 테이블의 활성 세션 확인
3. 세션의 모든 주문을 OrderHistory로 복사 (JSON 포함)
4. 원본 Order + OrderItem 삭제
5. 세션 종료 (isActive=false, completedAt 기록)
6. SSE로 TABLE_COMPLETED 이벤트 발송
7. 완료 응답 반환 (총 주문액, 주문 수)
```

### 2.3 주문 번호 생성 규칙
```
형식: YYYYMMDD-NNN
- YYYYMMDD: 주문 날짜
- NNN: 매장별 일일 순번 (001부터 시작, 3자리 zero-padding)
- 예: 20260430-001, 20260430-002, ...
- 날짜가 바뀌면 순번 리셋
```
