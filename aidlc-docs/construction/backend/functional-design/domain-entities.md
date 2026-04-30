# Backend - 도메인 엔티티 설계

## 1. 엔티티 관계 다이어그램

```
+----------+       +----------------+       +---------------+
|  Store   |1----N |  AdminAccount  |       |   Category    |
|----------|       |----------------|       |---------------|
| id (PK)  |       | id (PK)        |       | id (PK)       |
| name     |       | storeId (FK)   |       | storeId (FK)  |
| code     |       | username       |       | name          |
|          |       | password(hash) |       | displayOrder  |
+----------+       +----------------+       +---------------+
     |1                                           |1
     |                                            |
     |N                                           |N
+---------------+                          +---------------+
|  StoreTable   |                          |    Menu       |
|---------------|                          |---------------|
| id (PK)       |                          | id (PK)       |
| storeId (FK)  |                          | categoryId(FK)|
| tableNumber   |                          | storeId (FK)  |
| password(hash)|                          | name          |
+---------------+                          | price         |
     |1                                    | description   |
     |                                     | imageUrl      |
     |N                                    | displayOrder  |
+------------------+                       +---------------+
|  TableSession    |
|------------------|
| id (PK)          |
| tableId (FK)     |
| sessionCode      |
| startedAt        |
| completedAt      |
| isActive         |
+------------------+
     |1
     |
     |N
+------------------+       +------------------+
|  Order           |       |  OrderHistory    |
|------------------|       |------------------|
| id (PK)          |       | id (PK)          |
| sessionId (FK)   |       | originalOrderId  |
| storeId (FK)     |       | sessionId        |
| tableId (FK)     |       | storeId          |
| orderNumber      |       | tableId          |
| totalAmount      |       | tableNumber      |
| status           |       | orderNumber      |
| createdAt        |       | totalAmount      |
+------------------+       | status           |
     |1                    | orderedAt        |
     |                     | completedAt      |
     |N                    | items (JSON)     |
+------------------+       +------------------+
|  OrderItem       |
|------------------|
| id (PK)          |
| orderId (FK)     |
| menuId (FK)      |
| menuName         |
| quantity         |
| unitPrice        |
| subtotal         |
+------------------+
```

## 2. 엔티티 상세 정의

### 2.1 Store (매장)
| 필드 | 타입 | 제약 | 설명 |
|------|------|------|------|
| id | Long | PK, Auto Increment | 매장 고유 ID |
| name | String | NOT NULL, max 100 | 매장명 |
| code | String | NOT NULL, UNIQUE, max 50 | 매장 식별 코드 |
| createdAt | LocalDateTime | NOT NULL | 생성 시각 |

### 2.2 AdminAccount (관리자 계정)
| 필드 | 타입 | 제약 | 설명 |
|------|------|------|------|
| id | Long | PK, Auto Increment | 계정 고유 ID |
| storeId | Long | FK → Store.id, NOT NULL | 소속 매장 |
| username | String | NOT NULL, max 50 | 사용자명 |
| password | String | NOT NULL | bcrypt 해싱된 비밀번호 |
| loginFailCount | Integer | DEFAULT 0 | 로그인 실패 횟수 |
| lockedUntil | LocalDateTime | NULLABLE | 잠금 해제 시각 |
| createdAt | LocalDateTime | NOT NULL | 생성 시각 |

**UNIQUE 제약**: (storeId, username)

### 2.3 StoreTable (테이블)
| 필드 | 타입 | 제약 | 설명 |
|------|------|------|------|
| id | Long | PK, Auto Increment | 테이블 고유 ID |
| storeId | Long | FK → Store.id, NOT NULL | 소속 매장 |
| tableNumber | Integer | NOT NULL | 테이블 번호 |
| password | String | NOT NULL | bcrypt 해싱된 비밀번호 |
| createdAt | LocalDateTime | NOT NULL | 생성 시각 |

**UNIQUE 제약**: (storeId, tableNumber)

### 2.4 TableSession (테이블 세션)
| 필드 | 타입 | 제약 | 설명 |
|------|------|------|------|
| id | Long | PK, Auto Increment | 세션 고유 ID |
| tableId | Long | FK → StoreTable.id, NOT NULL | 테이블 |
| sessionCode | String | NOT NULL, UNIQUE | 세션 식별 코드 (UUID) |
| startedAt | LocalDateTime | NOT NULL | 세션 시작 시각 |
| completedAt | LocalDateTime | NULLABLE | 이용 완료 시각 |
| isActive | Boolean | NOT NULL, DEFAULT true | 활성 여부 |

### 2.5 Category (카테고리)
| 필드 | 타입 | 제약 | 설명 |
|------|------|------|------|
| id | Long | PK, Auto Increment | 카테고리 고유 ID |
| storeId | Long | FK → Store.id, NOT NULL | 소속 매장 |
| name | String | NOT NULL, max 50 | 카테고리명 |
| displayOrder | Integer | NOT NULL, DEFAULT 0 | 노출 순서 |
| createdAt | LocalDateTime | NOT NULL | 생성 시각 |

### 2.6 Menu (메뉴)
| 필드 | 타입 | 제약 | 설명 |
|------|------|------|------|
| id | Long | PK, Auto Increment | 메뉴 고유 ID |
| categoryId | Long | FK → Category.id, NOT NULL | 소속 카테고리 |
| storeId | Long | FK → Store.id, NOT NULL | 소속 매장 |
| name | String | NOT NULL, max 100 | 메뉴명 |
| price | Integer | NOT NULL, min 0 | 가격 (원) |
| description | String | NULLABLE, max 500 | 메뉴 설명 |
| imageUrl | String | NULLABLE, max 500 | 이미지 URL |
| displayOrder | Integer | NOT NULL, DEFAULT 0 | 노출 순서 |
| createdAt | LocalDateTime | NOT NULL | 생성 시각 |
| updatedAt | LocalDateTime | NOT NULL | 수정 시각 |

### 2.7 Order (주문)
| 필드 | 타입 | 제약 | 설명 |
|------|------|------|------|
| id | Long | PK, Auto Increment | 주문 고유 ID |
| sessionId | Long | FK → TableSession.id, NOT NULL | 테이블 세션 |
| storeId | Long | FK → Store.id, NOT NULL | 매장 |
| tableId | Long | FK → StoreTable.id, NOT NULL | 테이블 |
| orderNumber | String | NOT NULL, UNIQUE | 주문 번호 (YYYYMMDD-NNN) |
| totalAmount | Integer | NOT NULL | 총 주문 금액 |
| status | Enum | NOT NULL, DEFAULT PENDING | 주문 상태 |
| createdAt | LocalDateTime | NOT NULL | 주문 시각 |

**OrderStatus Enum**: `PENDING`(대기중), `PREPARING`(준비중), `COMPLETED`(완료)

### 2.8 OrderItem (주문 항목)
| 필드 | 타입 | 제약 | 설명 |
|------|------|------|------|
| id | Long | PK, Auto Increment | 항목 고유 ID |
| orderId | Long | FK → Order.id, NOT NULL | 소속 주문 |
| menuId | Long | FK → Menu.id, NOT NULL | 메뉴 |
| menuName | String | NOT NULL | 주문 시점 메뉴명 (스냅샷) |
| quantity | Integer | NOT NULL, min 1 | 수량 |
| unitPrice | Integer | NOT NULL | 주문 시점 단가 (스냅샷) |
| subtotal | Integer | NOT NULL | 소계 (quantity * unitPrice) |

### 2.9 OrderHistory (과거 주문 이력)
| 필드 | 타입 | 제약 | 설명 |
|------|------|------|------|
| id | Long | PK, Auto Increment | 이력 고유 ID |
| originalOrderId | Long | NOT NULL | 원본 주문 ID |
| sessionId | Long | NOT NULL | 세션 ID |
| storeId | Long | NOT NULL | 매장 ID |
| tableId | Long | NOT NULL | 테이블 ID |
| tableNumber | Integer | NOT NULL | 테이블 번호 |
| orderNumber | String | NOT NULL | 주문 번호 |
| totalAmount | Integer | NOT NULL | 총 금액 |
| status | String | NOT NULL | 최종 상태 |
| orderedAt | LocalDateTime | NOT NULL | 주문 시각 |
| completedAt | LocalDateTime | NOT NULL | 이용 완료 시각 |
| items | JSON/Text | NOT NULL | 주문 항목 JSON |
