# Admin FE - E2E Test Instructions

## Purpose
Playwright를 사용하여 주요 사용자 워크플로우를 자동화 테스트합니다.

## Prerequisites
```bash
cd table-order-admin
npx playwright install chromium
```

## E2E 테스트 시나리오 (5개)

| 파일 | 시나리오 | 스토리 |
|------|----------|--------|
| `login.spec.ts` | 로그인 성공/실패/검증 | US-A01 |
| `dashboard.spec.ts` | 테이블 카드 표시, 주문 상세, 필터링 | US-A02, A03, A05 |
| `menu.spec.ts` | 카테고리/메뉴 목록, 메뉴 추가 | US-A10, A11 |
| `table-complete.spec.ts` | 이용 완료 확인 다이얼로그 | US-A08 |
| `history.spec.ts` | 필터, 조회 | US-A09 |

## Run E2E Tests

### Mock API 모드에서 실행
```bash
# 개발 서버 시작 (별도 터미널)
VITE_USE_MOCK=true npm run dev

# E2E 테스트 실행
npm run test:e2e
```

### UI 모드 (디버깅)
```bash
npm run test:e2e:ui
```

### 특정 테스트만 실행
```bash
npx playwright test e2e/login.spec.ts
```

## Expected Results
- **Total Scenarios**: 5개 파일, ~10개 테스트
- **Expected**: 전체 통과
- **Report**: `playwright-report/index.html`

## Troubleshooting
- **타임아웃**: 개발 서버가 실행 중인지 확인 (port 3001)
- **요소 미발견**: `data-testid` 속성 확인
- **MSW 미동작**: `VITE_USE_MOCK=true` 환경 변수 확인
