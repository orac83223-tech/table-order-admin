# Admin FE - Integration Test Instructions

## Purpose
Admin FE는 Backend API(Unit 1)와 통합되어 동작합니다.
현재 Mock API(MSW)로 독립 개발 중이므로, Backend 완성 후 통합 테스트를 수행합니다.

## 통합 테스트 시나리오

### Scenario 1: Admin FE → Backend 인증 통합
- **설명**: 실제 Backend의 JWT 인증과 Admin FE 로그인 연동
- **Setup**: Backend 서버 실행 (port 8080)
- **테스트**:
  1. Admin FE에서 로그인 → Backend `/api/admin/login` 호출
  2. JWT 토큰 수신 확인
  3. 인증된 API 호출 확인 (Authorization 헤더)
  4. 16시간 후 토큰 만료 → 자동 로그아웃 확인
- **Expected**: 로그인 성공, 토큰 기반 API 호출 정상

### Scenario 2: Admin FE → Backend SSE 통합
- **설명**: 실제 Backend의 SSE 이벤트와 대시보드 실시간 업데이트
- **Setup**: Backend 서버 + Customer FE에서 주문 생성
- **테스트**:
  1. Admin FE 대시보드에서 SSE 구독 시작
  2. Customer FE에서 주문 생성
  3. Admin FE 대시보드에 2초 이내 신규 주문 표시 확인
  4. 주문 상태 변경 → SSE 이벤트 수신 확인
- **Expected**: 실시간 주문 반영, 2초 이내 표시

### Scenario 3: Admin FE → Backend 메뉴 관리 통합
- **설명**: 메뉴 CRUD가 실제 DB에 반영되는지 확인
- **Setup**: Backend 서버 + MySQL
- **테스트**:
  1. 카테고리 등록 → DB 저장 확인
  2. 메뉴 등록 → Customer FE에서 표시 확인
  3. 메뉴 수정 → 변경 사항 반영 확인
  4. 메뉴 삭제 → Customer FE에서 제거 확인
- **Expected**: CRUD 정상 동작, 양쪽 FE 동기화

## Setup Integration Test Environment

### 1. Docker Compose로 전체 서비스 시작
```bash
# 프로젝트 루트에서
docker-compose up -d
```

### 2. Admin FE를 실제 Backend에 연결
```bash
cd table-order-admin
# Mock 모드 비활성화
VITE_USE_MOCK=false npm run dev
```

### 3. 수동 통합 테스트 수행
- http://localhost:3001 접속
- 위 시나리오 순서대로 테스트

## 통합 테스트 체크리스트
- [ ] 로그인/로그아웃 정상 동작
- [ ] 대시보드 테이블 목록 표시
- [ ] SSE 실시간 주문 수신
- [ ] 주문 상태 변경 반영
- [ ] 주문 삭제 반영
- [ ] 테이블 이용 완료 처리
- [ ] 메뉴 CRUD 정상 동작
- [ ] 카테고리 CRUD 정상 동작
- [ ] 과거 내역 조회
- [ ] 한국어/영어 전환
