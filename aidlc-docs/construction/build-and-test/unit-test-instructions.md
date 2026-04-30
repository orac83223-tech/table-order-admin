# Admin FE - Unit Test Execution

## Run Unit Tests

### 1. Execute All Unit Tests
```bash
cd table-order-admin
npm run test
```

### 2. Watch Mode (개발 중)
```bash
npm run test:watch
```

### 3. Coverage Report
```bash
npm run test:coverage
```

## Test Suites

| 테스트 파일 | 테스트 수 | 대상 |
|------------|----------|------|
| `authStore.test.ts` | 5 | 인증 상태 관리 (로그인/로그아웃/에러) |
| `dashboardStore.test.ts` | 7 | SSE 이벤트 핸들링, 테이블 상태 관리 |
| `menuStore.test.ts` | 3 | 메뉴/카테고리 CRUD |

## Expected Results
- **Total Tests**: 15
- **Expected**: 15 passed, 0 failures
- **Test Report**: 콘솔 출력

## Fix Failing Tests
1. 테스트 출력에서 실패한 테스트 케이스 확인
2. `FAIL` 표시된 파일과 라인 번호 확인
3. Expected vs Received 비교하여 코드 수정
4. `npm run test` 재실행하여 통과 확인
