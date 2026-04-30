# Admin FE - 프론트엔드 컴포넌트 설계

## 1. 기술 스택 결정

| 항목 | 결정 | 근거 |
|------|------|------|
| 빌드 도구 | Vite | 빠른 HMR, TypeScript 기본 지원 |
| UI 라이브러리 | MUI (Material UI) v5+ | 풍부한 컴포넌트, 관리자 UI에 적합 |
| 상태 관리 | Zustand | 경량, 간단한 API, 보일러플레이트 최소 |
| 라우팅 | React Router v6 | 표준적, 중첩 라우팅 지원 |
| HTTP 클라이언트 | Axios | 인터셉터, 에러 핸들링 편의 |
| 날짜 처리 | dayjs | 경량, MUI DatePicker 호환 |

---

## 2. 디렉토리 구조

```
table-order-admin/
+-- src/
|   +-- pages/
|   |   +-- LoginPage.tsx
|   |   +-- DashboardPage.tsx
|   |   +-- MenuManagePage.tsx
|   |   +-- OrderHistoryPage.tsx
|   +-- components/
|   |   +-- layout/
|   |   |   +-- AppLayout.tsx
|   |   |   +-- Sidebar.tsx
|   |   |   +-- Header.tsx
|   |   +-- dashboard/
|   |   |   +-- TableCard.tsx
|   |   |   +-- TableGrid.tsx
|   |   |   +-- OrderDetailModal.tsx
|   |   |   +-- OrderItem.tsx
|   |   |   +-- OrderStatusChip.tsx
|   |   |   +-- TableCompleteDialog.tsx
|   |   |   +-- OrderDeleteDialog.tsx
|   |   +-- menu/
|   |   |   +-- CategoryPanel.tsx
|   |   |   +-- CategoryForm.tsx
|   |   |   +-- MenuList.tsx
|   |   |   +-- MenuForm.tsx
|   |   |   +-- MenuCard.tsx
|   |   |   +-- MenuOrderEditor.tsx
|   |   +-- history/
|   |   |   +-- HistoryTable.tsx
|   |   |   +-- HistoryFilter.tsx
|   |   +-- common/
|   |       +-- ConfirmDialog.tsx
|   |       +-- LoadingSpinner.tsx
|   |       +-- ErrorMessage.tsx
|   |       +-- ProtectedRoute.tsx
|   +-- stores/
|   |   +-- authStore.ts
|   |   +-- dashboardStore.ts
|   |   +-- menuStore.ts
|   +-- services/
|   |   +-- apiClient.ts
|   |   +-- authApi.ts
|   |   +-- tableApi.ts
|   |   +-- orderApi.ts
|   |   +-- menuApi.ts
|   |   +-- categoryApi.ts
|   |   +-- sseClient.ts
|   +-- hooks/
|   |   +-- useSSE.ts
|   |   +-- useAuth.ts
|   +-- types/
|   |   +-- index.ts
|   +-- mocks/
|   |   +-- handlers.ts
|   |   +-- data.ts
|   +-- App.tsx
|   +-- main.tsx
+-- package.json
+-- vite.config.ts
+-- tsconfig.json
```

---

## 3. 페이지별 컴포넌트 계층 구조

### 3.1 LoginPage (US-A01)
```
LoginPage
+-- MUI Card
    +-- 로고/타이틀
    +-- TextField (매장 식별자)
    +-- TextField (사용자명)
    +-- TextField (비밀번호, type=password)
    +-- Button (로그인)
    +-- ErrorMessage (로그인 실패 시)
    +-- LoadingSpinner (로그인 처리 중)
```

### 3.2 DashboardPage (US-A02, A03, A04, A05, A06, A07, A08)
```
AppLayout
+-- Header (매장명, 로그아웃 버튼)
+-- Sidebar (네비게이션: 대시보드, 메뉴관리, 과거내역)
+-- DashboardPage
    +-- 상단 액션바
    |   +-- Button (테이블 설정)
    |   +-- TextField (테이블 필터링, US-A05)
    |   +-- SSE 연결 상태 표시 (연결됨/끊김/재연결중)
    +-- TableGrid
    |   +-- TableCard (반복)
    |       +-- 테이블 번호
    |       +-- 총 주문액
    |       +-- 최신 주문 미리보기 (최대 3개)
    |       +-- OrderStatusChip (각 주문 상태)
    |       +-- Button (이용 완료)
    |       +-- 신규 주문 강조 (애니메이션)
    +-- OrderDetailModal (테이블 카드 클릭 시)
    |   +-- 테이블 번호 + 총 주문액 헤더
    |   +-- OrderItem (반복)
    |   |   +-- 주문 번호, 시각
    |   |   +-- 메뉴 목록 (메뉴명, 수량, 금액)
    |   |   +-- OrderStatusChip
    |   |   +-- Button (상태 변경, US-A04)
    |   |   +-- Button (주문 삭제, US-A07)
    |   +-- Button (닫기)
    +-- TableCompleteDialog (이용 완료 확인, US-A08)
    +-- OrderDeleteDialog (주문 삭제 확인, US-A07)
    +-- 테이블 설정 Dialog (US-A06)
        +-- TextField (테이블 번호)
        +-- TextField (비밀번호)
        +-- Button (설정 완료)
```

### 3.3 MenuManagePage (US-A10, A11, A12)
```
AppLayout
+-- MenuManagePage
    +-- 2-Panel 레이아웃
        +-- 좌측: CategoryPanel
        |   +-- List (카테고리 목록)
        |   |   +-- ListItem (카테고리명, 선택 상태)
        |   |   +-- IconButton (수정)
        |   |   +-- IconButton (삭제)
        |   +-- Button (카테고리 추가)
        |   +-- CategoryForm (Dialog)
        |       +-- TextField (카테고리명)
        |       +-- Button (저장/취소)
        +-- 우측: MenuList
            +-- 상단 (선택된 카테고리명 + 메뉴 추가 버튼)
            +-- MenuCard (반복)
            |   +-- 이미지 썸네일
            |   +-- 메뉴명, 가격, 설명
            |   +-- IconButton (수정)
            |   +-- IconButton (삭제)
            +-- MenuForm (Dialog, 등록/수정 공용)
            |   +-- TextField (메뉴명)
            |   +-- TextField (가격, type=number)
            |   +-- TextField (설명, multiline)
            |   +-- Select (카테고리)
            |   +-- TextField (이미지 URL)
            |   +-- Button (저장/취소)
            +-- MenuOrderEditor (US-A12, 순서 변경)
                +-- DnD 리스트 또는 순서 번호 입력
```

### 3.4 OrderHistoryPage (US-A09)
```
AppLayout
+-- OrderHistoryPage
    +-- HistoryFilter
    |   +-- Select (테이블 선택)
    |   +-- DatePicker (날짜 선택)
    |   +-- Button (조회)
    +-- HistoryTable
        +-- MUI Table
            +-- 주문 번호
            +-- 테이블 번호
            +-- 주문 시각
            +-- 메뉴 목록 (축약)
            +-- 총 금액
            +-- 이용 완료 시각
```

---

## 4. 컴포넌트 Props/State 인터페이스

### 4.1 Types (types/index.ts)

```typescript
// API 공통 응답
interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  error: { code: string; message: string } | null;
}

// 인증
interface LoginRequest {
  storeCode: string;
  username: string;
  password: string;
}

interface AdminAuth {
  token: string;
  adminId: number;
  username: string;
  storeId: number;
  storeName: string;
}

// 테이블
interface TableInfo {
  id: number;
  tableNumber: number;
  currentSessionId: number | null;
  isActive: boolean;
  totalOrderAmount: number;
  recentOrders: RecentOrder[];
}

interface RecentOrder {
  orderNumber: string;
  totalAmount: number;
  status: OrderStatus;
  createdAt: string;
}

interface TableSetupRequest {
  tableNumber: number;
  password: string;
}

// 주문
type OrderStatus = 'PENDING' | 'PREPARING' | 'COMPLETED';

interface Order {
  id: number;
  orderNumber: string;
  totalAmount: number;
  status: OrderStatus;
  items: OrderItemDetail[];
  createdAt: string;
}

interface OrderItemDetail {
  menuName: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

interface TableOrders {
  tableId: number;
  tableNumber: number;
  totalOrderAmount: number;
  orders: Order[];
}

// 메뉴
interface Category {
  id: number;
  name: string;
  displayOrder: number;
}

interface Menu {
  id: number;
  categoryId: number;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  displayOrder: number;
}

interface MenuCreateRequest {
  categoryId: number;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
}

interface MenuUpdateRequest extends MenuCreateRequest {}

interface MenuOrderItem {
  menuId: number;
  displayOrder: number;
}

// SSE 이벤트
interface SSENewOrder {
  orderId: number;
  orderNumber: string;
  tableId: number;
  tableNumber: number;
  totalAmount: number;
  status: OrderStatus;
  items: { menuName: string; quantity: number }[];
  createdAt: string;
}

interface SSEOrderStatusChanged {
  orderId: number;
  orderNumber: string;
  tableId: number;
  tableNumber: number;
  status: OrderStatus;
  updatedAt: string;
}

interface SSEOrderDeleted {
  orderId: number;
  tableId: number;
  tableNumber: number;
  newTotalOrderAmount: number;
}

interface SSETableCompleted {
  tableId: number;
  tableNumber: number;
  completedAt: string;
}

// 과거 내역
interface OrderHistory {
  id: number;
  orderNumber: string;
  tableNumber: number;
  totalAmount: number;
  status: string;
  items: OrderItemDetail[];
  orderedAt: string;
  completedAt: string;
}
```

### 4.2 주요 컴포넌트 Props

```typescript
// TableCard
interface TableCardProps {
  table: TableInfo;
  isHighlighted: boolean;       // 신규 주문 강조
  onClick: (tableId: number) => void;
  onComplete: (tableId: number) => void;
}

// OrderDetailModal
interface OrderDetailModalProps {
  open: boolean;
  tableOrders: TableOrders | null;
  onClose: () => void;
  onStatusChange: (orderId: number, newStatus: OrderStatus) => void;
  onDeleteOrder: (orderId: number) => void;
}

// OrderStatusChip
interface OrderStatusChipProps {
  status: OrderStatus;
}

// CategoryPanel
interface CategoryPanelProps {
  categories: Category[];
  selectedCategoryId: number | null;
  onSelect: (categoryId: number) => void;
  onAdd: (name: string) => void;
  onEdit: (id: number, name: string) => void;
  onDelete: (id: number) => void;
}

// MenuList
interface MenuListProps {
  menus: Menu[];
  categoryName: string;
  onAdd: () => void;
  onEdit: (menu: Menu) => void;
  onDelete: (menuId: number) => void;
}

// MenuForm
interface MenuFormProps {
  open: boolean;
  mode: 'create' | 'edit';
  initialData?: Menu;
  categories: Category[];
  onSubmit: (data: MenuCreateRequest | MenuUpdateRequest) => void;
  onClose: () => void;
}

// ConfirmDialog
interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

// HistoryFilter
interface HistoryFilterProps {
  tables: { id: number; tableNumber: number }[];
  onFilter: (tableId: number | null, date: string | null) => void;
}

// HistoryTable
interface HistoryTableProps {
  histories: OrderHistory[];
  loading: boolean;
}
```

---

## 5. 라우팅 구조

```typescript
// App.tsx 라우팅
<Routes>
  <Route path="/login" element={<LoginPage />} />
  <Route element={<ProtectedRoute />}>
    <Route element={<AppLayout />}>
      <Route path="/" element={<Navigate to="/dashboard" />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/menus" element={<MenuManagePage />} />
      <Route path="/history" element={<OrderHistoryPage />} />
    </Route>
  </Route>
</Routes>
```

---

## 6. 상태 관리 스토어 설계

### 6.1 authStore (Zustand)
```typescript
interface AuthState {
  token: string | null;
  admin: AdminAuth | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  login: (request: LoginRequest) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => void;           // 토큰 유효성 확인 (16시간 만료)
  clearError: () => void;
}
```
- 토큰은 `localStorage`에 저장 (브라우저 새로고침 시 유지)
- 16시간 만료 체크: 토큰 디코딩 후 `exp` 클레임 확인
- 만료 시 자동 로그아웃 → `/login` 리다이렉트

### 6.2 dashboardStore (Zustand)
```typescript
interface DashboardState {
  tables: TableInfo[];
  selectedTableOrders: TableOrders | null;
  highlightedTableIds: Set<number>;  // 신규 주문 강조
  sseStatus: 'connected' | 'disconnected' | 'reconnecting';
  sseRetryCount: number;
  isLoading: boolean;
  error: string | null;
  tableFilter: string;               // 테이블 필터링 (US-A05)

  fetchTables: () => Promise<void>;
  fetchTableOrders: (tableId: number) => Promise<void>;
  changeOrderStatus: (orderId: number, status: OrderStatus) => Promise<void>;
  deleteOrder: (orderId: number) => Promise<void>;
  completeTable: (tableId: number) => Promise<void>;
  setupTable: (request: TableSetupRequest) => Promise<void>;

  // SSE 이벤트 핸들러
  handleNewOrder: (event: SSENewOrder) => void;
  handleOrderStatusChanged: (event: SSEOrderStatusChanged) => void;
  handleOrderDeleted: (event: SSEOrderDeleted) => void;
  handleTableCompleted: (event: SSETableCompleted) => void;

  setSseStatus: (status: 'connected' | 'disconnected' | 'reconnecting') => void;
  incrementRetryCount: () => void;
  resetRetryCount: () => void;
  setTableFilter: (filter: string) => void;
  clearHighlight: (tableId: number) => void;
}
```

### 6.3 menuStore (Zustand)
```typescript
interface MenuState {
  categories: Category[];
  menus: Menu[];
  selectedCategoryId: number | null;
  isLoading: boolean;
  error: string | null;

  fetchCategories: () => Promise<void>;
  addCategory: (name: string) => Promise<void>;
  editCategory: (id: number, name: string) => Promise<void>;
  deleteCategory: (id: number) => Promise<void>;

  fetchMenus: (categoryId?: number) => Promise<void>;
  addMenu: (data: MenuCreateRequest) => Promise<void>;
  editMenu: (id: number, data: MenuUpdateRequest) => Promise<void>;
  deleteMenu: (id: number) => Promise<void>;
  updateMenuOrder: (items: MenuOrderItem[]) => Promise<void>;

  selectCategory: (id: number) => void;
}
```
