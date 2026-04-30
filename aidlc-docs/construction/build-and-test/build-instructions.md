# Admin FE - Build Instructions

## Prerequisites
- **Node.js**: 20 LTS
- **npm**: 10+
- **OS**: macOS / Linux / Windows

## Build Steps

### 1. Install Dependencies
```bash
cd table-order-admin
npm install
```

### 2. Configure Environment
```bash
# 개발 모드 (Mock API)
cp .env.development .env.local
# 또는 직접 설정
export VITE_USE_MOCK=true
export VITE_API_BASE_URL=/api
```

### 3. TypeScript 컴파일 체크
```bash
npx tsc --noEmit
```
- **Expected Output**: 에러 없이 종료 (exit code 0)

### 4. Build (Production)
```bash
npm run build
```
- **Expected Output**: `dist/` 디렉토리에 빌드 결과물 생성
- **Build Artifacts**:
  - `dist/index.html`
  - `dist/assets/*.js` (코드 스플리팅된 청크)
  - `dist/assets/*.css`
- **번들 크기 목표**: gzip 기준 < 500KB

### 5. Build Preview (선택)
```bash
npm run preview
```
- http://localhost:4173 에서 프로덕션 빌드 미리보기

## Troubleshooting

### Build Fails with Dependency Errors
- **원인**: node_modules 손상 또는 버전 불일치
- **해결**: `rm -rf node_modules package-lock.json && npm install`

### TypeScript Compilation Errors
- **원인**: 타입 불일치 또는 import 경로 오류
- **해결**: `npx tsc --noEmit` 출력에서 에러 위치 확인 후 수정

### Vite Build Errors
- **원인**: 환경 변수 미설정 또는 플러그인 호환성
- **해결**: `.env.development` 파일 확인, `vite.config.ts` 설정 검토
