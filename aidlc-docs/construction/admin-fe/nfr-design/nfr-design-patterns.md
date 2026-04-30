# Admin FE - NFR 설계 패턴

## 1. 성능 패턴

### 1.1 코드 스플리팅 (Route-Based Lazy Loading)
```typescript
// App.tsx
const LoginPage = lazy(() => import('./pages/LoginPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const MenuManagePage = lazy(() => import('./pages/MenuManagePage'));
const OrderHistoryPage = lazy(() => import('./pages/OrderHistoryPage'));

// Suspense로 감싸서 로딩 표시
<Suspense fallback={<LoadingSpinner fullScreen />}>
  <Routes>...</Routes>
</Suspense>
```
- 각 페이지를 별도 청크로 분리
- 초기 로드 시 LoginPage만 로드, 나머지는 네비게이션 시 로드

### 1.2 컴포넌트 메모이제이션
```
적용 대상:
- TableCard: React.memo (props 변경 시에만 리렌더)
- TableGrid: useMemo로 필터링된 테이블 목록 캐싱
- MenuCard: React.memo
- OrderStatusChip: React.memo (순수 표시 컴포넌트)

적용하지 않는 대상:
- 폼 컴포넌트 (입력 상태가 자주 변경)
- 모달 컴포넌트 (열림/닫힘 상태 변경)
```

### 1.3 MUI 번들 최적화
```typescript
// ❌ 전체 import (번들 크기 증가)
import { Button, TextField, Card } from '@mui/material';

// ✅ 개별 import (Tree shaking 최적화)
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Card from '@mui/material/Card';

// 아이콘도 개별 import
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
```

### 1.4 이미지 Lazy Loading
```typescript
// 메뉴 이미지에 loading="lazy" 적용
<img src={menu.imageUrl} alt={menu.name} loading="lazy" />

// 또는 Intersection Observer 기반 커스텀 훅
const { ref, isVisible } = useIntersectionObserver();
```

---

## 2. 안정성 패턴

### 2.1 SSE 재연결 패턴 (Retry with Backoff + Max Attempts)
```typescript
// hooks/useSSE.ts
const useSSE = (url: string, handlers: SSEHandlers) => {
  const MAX_RETRIES = 5;
  const RETRY_INTERVAL = 3000; // 3초

  // 연결 생성
  const connect = () => {
    const eventSource = new EventSource(url, { withCredentials: true });

    eventSource.addEventListener('NEW_ORDER', handler);
    eventSource.addEventListener('ORDER_STATUS_CHANGED', handler);
    eventSource.addEventListener('ORDER_DELETED', handler);
    eventSource.addEventListener('TABLE_COMPLETED', handler);

    eventSource.onerror = () => {
      eventSource.close();
      if (retryCount < MAX_RETRIES) {
        setSseStatus('reconnecting');
        setTimeout(connect, RETRY_INTERVAL);
        incrementRetryCount();
      } else {
        setSseStatus('disconnected');
      }
    };

    eventSource.onopen = () => {
      setSseStatus('connected');
      resetRetryCount();
      fetchTables(); // 데이터 동기화
    };
  };

  // 수동 재연결
  const reconnect = () => {
    resetRetryCount();
    connect();
  };

  return { sseStatus, reconnect };
};
```

### 2.2 Error Boundary 패턴
```typescript
// components/common/ErrorBoundary.tsx
class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback onRetry={() => this.setState({ hasError: false })} />;
    }
    return this.props.children;
  }
}

// 적용 위치:
// - App 최상위 (전역 에러 캐치)
// - DashboardPage (SSE 관련 에러 격리)
// - MenuManagePage (메뉴 관리 에러 격리)
```

### 2.3 API 에러 핸들링 패턴 (Axios Interceptor)
```typescript
// services/apiClient.ts
const apiClient = axios.create({
  baseURL: '/api',
  timeout: 10000,
});

// 요청 인터셉터: 토큰 자동 첨부
apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 응답 인터셉터: 에러 처리
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
```

---

## 3. 반응형 패턴

### 3.1 MUI Breakpoint 시스템 활용
```typescript
// MUI 기본 브레이크포인트 사용
// xs: 0px, sm: 600px, md: 900px, lg: 1200px, xl: 1536px

// 대시보드 그리드
<Grid container spacing={2}>
  {tables.map(table => (
    <Grid item xs={12} sm={6} md={4} lg={3} key={table.id}>
      <TableCard table={table} />
    </Grid>
  ))}
</Grid>
```

### 3.2 레이아웃 전환 패턴
```typescript
// AppLayout: 반응형 사이드바
const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));

// 모바일: 드로어 (토글)
// 태블릿: 축소된 사이드바 (아이콘만)
// 데스크톱: 고정 사이드바 (아이콘 + 텍스트)

// MenuManagePage: 반응형 2-panel
const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
// 모바일: 탭 전환 (카테고리 탭 / 메뉴 탭)
// 태블릿+: 2-panel 레이아웃
```

### 3.3 반응형 테이블 패턴
```typescript
// OrderHistoryPage: 반응형 데이터 표시
const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

// 모바일: 카드 형태 (MUI Card)
// 태블릿: 축약 테이블 (주요 컬럼만)
// 데스크톱: 전체 테이블 (MUI DataGrid 또는 Table)
```

---

## 4. 국제화 (i18n) 패턴

### 4.1 i18n 초기화
```typescript
// i18n.ts
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import ko from './locales/ko.json';
import en from './locales/en.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: { ko: { translation: ko }, en: { translation: en } },
    fallbackLng: 'ko',
    interpolation: { escapeValue: false },
  });
```

### 4.2 번역 파일 구조
```json
// locales/ko.json
{
  "common": {
    "save": "저장",
    "cancel": "취소",
    "delete": "삭제",
    "confirm": "확인",
    "loading": "로딩 중...",
    "error": "오류가 발생했습니다"
  },
  "login": {
    "title": "관리자 로그인",
    "storeCode": "매장 식별자",
    "username": "사용자명",
    "password": "비밀번호",
    "submit": "로그인",
    "error": "매장 식별자 또는 인증 정보가 올바르지 않습니다"
  },
  "dashboard": {
    "title": "주문 대시보드",
    "tableSetup": "테이블 설정",
    "tableFilter": "테이블 번호 검색",
    "sseConnected": "실시간 연결됨",
    "sseDisconnected": "연결 끊김",
    "sseReconnecting": "재연결 중...",
    "reconnect": "재연결"
  },
  "order": { ... },
  "menu": { ... },
  "history": { ... }
}
```

### 4.3 컴포넌트 내 사용
```typescript
const { t } = useTranslation();
<Button>{t('common.save')}</Button>
<Typography>{t('dashboard.title')}</Typography>
```

---

## 5. 테스트 패턴

### 5.1 단위 테스트 패턴 (Vitest + RTL)
```typescript
// Zustand 스토어 테스트
describe('authStore', () => {
  beforeEach(() => useAuthStore.setState(initialState));

  it('login 성공 시 토큰과 관리자 정보 저장', async () => {
    // MSW로 API Mock
    server.use(http.post('/api/admin/login', () => HttpResponse.json({...})));
    await useAuthStore.getState().login(credentials);
    expect(useAuthStore.getState().isAuthenticated).toBe(true);
  });
});

// 컴포넌트 렌더링 테스트
describe('TableCard', () => {
  it('테이블 번호와 총 주문액 표시', () => {
    render(<TableCard table={mockTable} onClick={vi.fn()} onComplete={vi.fn()} />);
    expect(screen.getByText('테이블 1')).toBeInTheDocument();
    expect(screen.getByText('30,000원')).toBeInTheDocument();
  });
});
```

### 5.2 MSW Mock 패턴
```typescript
// mocks/handlers.ts
export const handlers = [
  http.post('/api/admin/login', async ({ request }) => {
    const body = await request.json();
    if (body.username === 'admin') {
      return HttpResponse.json({ success: true, data: mockAdminAuth });
    }
    return HttpResponse.json({ success: false, error: { code: 'INVALID_CREDENTIALS' } }, { status: 401 });
  }),
  http.get('/api/admin/tables', () => HttpResponse.json({ success: true, data: mockTables })),
  // ... 나머지 API
];

// 테스트 설정
const server = setupServer(...handlers);
beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
```

### 5.3 E2E 테스트 패턴 (Playwright)
```typescript
// e2e/login.spec.ts
test('관리자 로그인 후 대시보드 진입', async ({ page }) => {
  await page.goto('/login');
  await page.fill('[name="storeCode"]', 'STORE001');
  await page.fill('[name="username"]', 'admin');
  await page.fill('[name="password"]', 'password');
  await page.click('button[type="submit"]');
  await expect(page).toHaveURL('/dashboard');
  await expect(page.getByText('주문 대시보드')).toBeVisible();
});
```
