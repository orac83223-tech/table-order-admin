// ===== API 공통 =====
export interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  error: ApiError | null;
}

export interface ApiError {
  code: string;
  message: string;
}

// ===== 인증 =====
export interface LoginRequest {
  storeCode: string;
  username: string;
  password: string;
}

export interface AdminAuth {
  token: string;
  adminId: number;
  username: string;
  storeId: number;
  storeName: string;
}

// ===== 테이블 =====
export interface TableInfo {
  id: number;
  tableNumber: number;
  currentSessionId: number | null;
  isActive: boolean;
  totalOrderAmount: number;
  recentOrders: RecentOrder[];
}

export interface RecentOrder {
  orderNumber: string;
  totalAmount: number;
  status: OrderStatus;
  createdAt: string;
}

export interface TableSetupRequest {
  tableNumber: number;
  password: string;
}

export interface TableSetupResponse {
  id: number;
  tableNumber: number;
  createdAt: string;
}

export interface TableCompleteResponse {
  tableId: number;
  tableNumber: number;
  completedAt: string;
  totalOrderAmount: number;
  orderCount: number;
}

// ===== 주문 =====
export type OrderStatus = 'PENDING' | 'PREPARING' | 'COMPLETED';

export interface Order {
  id: number;
  orderNumber: string;
  totalAmount: number;
  status: OrderStatus;
  items: OrderItemDetail[];
  createdAt: string;
}

export interface OrderItemDetail {
  menuName: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface TableOrders {
  tableId: number;
  tableNumber: number;
  totalOrderAmount: number;
  orders: Order[];
}

export interface OrderStatusChangeResponse {
  id: number;
  orderNumber: string;
  status: OrderStatus;
  updatedAt: string;
}

export interface OrderDeleteResponse {
  deletedOrderId: number;
  tableId: number;
  newTotalOrderAmount: number;
}

// ===== 메뉴 =====
export interface Category {
  id: number;
  name: string;
  displayOrder: number;
}

export interface Menu {
  id: number;
  categoryId: number;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  displayOrder: number;
}

export interface MenuCreateRequest {
  categoryId: number;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
}

export interface MenuUpdateRequest extends MenuCreateRequest {}

export interface MenuOrderItem {
  menuId: number;
  displayOrder: number;
}

// ===== SSE 이벤트 =====
export interface SSENewOrder {
  orderId: number;
  orderNumber: string;
  tableId: number;
  tableNumber: number;
  totalAmount: number;
  status: OrderStatus;
  items: { menuName: string; quantity: number }[];
  createdAt: string;
}

export interface SSEOrderStatusChanged {
  orderId: number;
  orderNumber: string;
  tableId: number;
  tableNumber: number;
  status: OrderStatus;
  updatedAt: string;
}

export interface SSEOrderDeleted {
  orderId: number;
  tableId: number;
  tableNumber: number;
  newTotalOrderAmount: number;
}

export interface SSETableCompleted {
  tableId: number;
  tableNumber: number;
  completedAt: string;
}

// ===== 과거 내역 =====
export interface OrderHistory {
  id: number;
  orderNumber: string;
  tableNumber: number;
  totalAmount: number;
  status: string;
  items: OrderItemDetail[];
  orderedAt: string;
  completedAt: string;
}
