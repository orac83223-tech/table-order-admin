# Backend - 비즈니스 규칙

## 1. 입력 검증 규칙

### 1.1 인증
| 규칙 ID | 대상 | 규칙 | 에러 코드 |
|---------|------|------|-----------|
| V-AUTH-01 | 관리자 로그인 | storeCode, username, password 모두 필수 | MISSING_FIELD |
| V-AUTH-02 | 관리자 로그인 | 로그인 5회 연속 실패 시 30분 잠금 | ACCOUNT_LOCKED |
| V-AUTH-03 | 테이블 로그인 | storeCode, tableNumber, password 모두 필수 | MISSING_FIELD |
| V-AUTH-04 | JWT 토큰 | 관리자 토큰 16시간 만료 | TOKEN_EXPIRED |
| V-AUTH-05 | JWT 토큰 | 테이블 토큰 16시간 만료 | TOKEN_EXPIRED |

### 1.2 메뉴
| 규칙 ID | 대상 | 규칙 | 에러 코드 |
|---------|------|------|-----------|
| V-MENU-01 | 메뉴 등록/수정 | name 필수, 최대 100자 | INVALID_MENU_NAME |
| V-MENU-02 | 메뉴 등록/수정 | price 필수, 0 이상 정수 | INVALID_PRICE |
| V-MENU-03 | 메뉴 등록/수정 | categoryId 필수, 존재하는 카테고리 | INVALID_CATEGORY |
| V-MENU-04 | 메뉴 등록/수정 | description 최대 500자 | INVALID_DESCRIPTION |
| V-MENU-05 | 메뉴 등록/수정 | imageUrl 최대 500자, URL 형식 | INVALID_IMAGE_URL |
| V-MENU-06 | 메뉴 삭제 | 해당 매장 소속 메뉴만 삭제 가능 | MENU_NOT_FOUND |

### 1.3 카테고리
| 규칙 ID | 대상 | 규칙 | 에러 코드 |
|---------|------|------|-----------|
| V-CAT-01 | 카테고리 등록/수정 | name 필수, 최대 50자 | INVALID_CATEGORY_NAME |
| V-CAT-02 | 카테고리 삭제 | 해당 카테고리에 메뉴가 있으면 삭제 불가 | CATEGORY_HAS_MENUS |

### 1.4 주문
| 규칙 ID | 대상 | 규칙 | 에러 코드 |
|---------|------|------|-----------|
| V-ORD-01 | 주문 생성 | items 배열 필수, 1개 이상 | EMPTY_ORDER |
| V-ORD-02 | 주문 생성 | 각 item의 menuId 필수, 존재하는 메뉴 | INVALID_MENU |
| V-ORD-03 | 주문 생성 | 각 item의 quantity 필수, 1 이상 정수 | INVALID_QUANTITY |
| V-ORD-04 | 주문 상태 변경 | 유효한 상태 전이만 허용 | INVALID_STATUS_TRANSITION |
| V-ORD-05 | 주문 삭제 | 해당 매장 소속 주문만 삭제 가능 | ORDER_NOT_FOUND |

### 1.5 테이블
| 규칙 ID | 대상 | 규칙 | 에러 코드 |
|---------|------|------|-----------|
| V-TBL-01 | 테이블 설정 | tableNumber 필수, 1 이상 정수 | INVALID_TABLE_NUMBER |
| V-TBL-02 | 테이블 설정 | password 필수, 최소 4자 | INVALID_PASSWORD |
| V-TBL-03 | 테이블 설정 | 동일 매장 내 중복 테이블 번호 불가 | DUPLICATE_TABLE |
| V-TBL-04 | 이용 완료 | 활성 세션이 있는 테이블만 완료 가능 | NO_ACTIVE_SESSION |

---

## 2. 비즈니스 제약 규칙

### 2.1 주문 상태 전이
```
PENDING (대기중) → PREPARING (준비중) → COMPLETED (완료)

허용되는 전이:
  PENDING → PREPARING
  PREPARING → COMPLETED

허용되지 않는 전이:
  PENDING → COMPLETED (건너뛰기 불가)
  PREPARING → PENDING (역방향 불가)
  COMPLETED → * (완료 후 변경 불가)
```

### 2.2 테이블 세션 규칙
- 테이블당 활성 세션은 최대 1개
- 세션은 첫 주문 생성 시 자동 시작
- 세션 종료는 관리자의 이용 완료 처리로만 가능
- 세션 종료 시 모든 주문이 OrderHistory로 이동

### 2.3 주문 번호 규칙
- 형식: YYYYMMDD-NNN (날짜-순번)
- 순번은 매장별, 일별로 001부터 시작
- 날짜가 바뀌면 순번 리셋

---

## 3. 에러 처리 규칙

### 3.1 HTTP 상태 코드 매핑
| 상황 | HTTP 상태 | 에러 코드 |
|------|-----------|-----------|
| 필수 필드 누락 | 400 Bad Request | MISSING_FIELD |
| 입력값 검증 실패 | 400 Bad Request | VALIDATION_ERROR |
| 인증 실패 (잘못된 자격 증명) | 401 Unauthorized | INVALID_CREDENTIALS |
| 토큰 만료 | 401 Unauthorized | TOKEN_EXPIRED |
| 계정 잠금 | 403 Forbidden | ACCOUNT_LOCKED |
| 리소스 미발견 | 404 Not Found | RESOURCE_NOT_FOUND |
| 비즈니스 규칙 위반 | 409 Conflict | BUSINESS_RULE_VIOLATION |
| 서버 내부 오류 | 500 Internal Server Error | INTERNAL_ERROR |

### 3.2 에러 응답 형식
```json
{
  "success": false,
  "data": null,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "메뉴명은 필수 입력 항목입니다.",
    "details": [
      { "field": "name", "message": "필수 입력 항목입니다." }
    ]
  }
}
```
