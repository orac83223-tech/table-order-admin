import type {
  TableInfo,
  TableOrders,
  Category,
  Menu,
  OrderHistory,
  AdminAuth,
} from '@/types';

export const mockAdminAuth: AdminAuth = {
  token: 'mock-jwt-token-admin-16h',
  adminId: 1,
  username: 'admin',
  storeId: 1,
  storeName: '맛있는 식당',
};

export const mockCategories: Category[] = [
  { id: 1, name: '메인 메뉴', displayOrder: 1 },
  { id: 2, name: '사이드', displayOrder: 2 },
  { id: 3, name: '음료', displayOrder: 3 },
];

export const mockMenus: Menu[] = [
  { id: 1, categoryId: 1, name: '김치찌개', price: 9000, description: '진한 김치찌개', imageUrl: 'https://via.placeholder.com/200?text=Kimchi', displayOrder: 1 },
  { id: 2, categoryId: 1, name: '된장찌개', price: 8000, description: '구수한 된장찌개', imageUrl: 'https://via.placeholder.com/200?text=Doenjang', displayOrder: 2 },
  { id: 3, categoryId: 1, name: '불고기', price: 12000, description: '양념 불고기', imageUrl: 'https://via.placeholder.com/200?text=Bulgogi', displayOrder: 3 },
  { id: 4, categoryId: 2, name: '계란말이', price: 5000, description: '부드러운 계란말이', imageUrl: 'https://via.placeholder.com/200?text=Egg', displayOrder: 1 },
  { id: 5, categoryId: 2, name: '김치전', price: 6000, description: '바삭한 김치전', imageUrl: 'https://via.placeholder.com/200?text=Jeon', displayOrder: 2 },
  { id: 6, categoryId: 3, name: '콜라', price: 2000, description: '시원한 콜라', imageUrl: 'https://via.placeholder.com/200?text=Cola', displayOrder: 1 },
  { id: 7, categoryId: 3, name: '사이다', price: 2000, description: '청량한 사이다', imageUrl: 'https://via.placeholder.com/200?text=Cider', displayOrder: 2 },
];

export const mockTables: TableInfo[] = [
  {
    id: 1, tableNumber: 1, currentSessionId: 1, isActive: true, totalOrderAmount: 30000,
    recentOrders: [
      { orderNumber: '20260430-001', totalAmount: 18000, status: 'PREPARING', createdAt: '2026-04-30T12:30:00' },
      { orderNumber: '20260430-002', totalAmount: 12000, status: 'PENDING', createdAt: '2026-04-30T12:45:00' },
    ],
  },
  {
    id: 2, tableNumber: 2, currentSessionId: 2, isActive: true, totalOrderAmount: 15000,
    recentOrders: [
      { orderNumber: '20260430-003', totalAmount: 15000, status: 'COMPLETED', createdAt: '2026-04-30T12:20:00' },
    ],
  },
  {
    id: 3, tableNumber: 3, currentSessionId: null, isActive: false, totalOrderAmount: 0,
    recentOrders: [],
  },
  {
    id: 4, tableNumber: 4, currentSessionId: 3, isActive: true, totalOrderAmount: 9000,
    recentOrders: [
      { orderNumber: '20260430-004', totalAmount: 9000, status: 'PENDING', createdAt: '2026-04-30T13:00:00' },
    ],
  },
  {
    id: 5, tableNumber: 5, currentSessionId: null, isActive: false, totalOrderAmount: 0,
    recentOrders: [],
  },
];

export const mockTableOrders: Record<number, TableOrders> = {
  1: {
    tableId: 1, tableNumber: 1, totalOrderAmount: 30000,
    orders: [
      {
        id: 1, orderNumber: '20260430-001', totalAmount: 18000, status: 'PREPARING',
        items: [
          { menuName: '김치찌개', quantity: 2, unitPrice: 9000, subtotal: 18000 },
        ],
        createdAt: '2026-04-30T12:30:00',
      },
      {
        id: 2, orderNumber: '20260430-002', totalAmount: 12000, status: 'PENDING',
        items: [
          { menuName: '불고기', quantity: 1, unitPrice: 12000, subtotal: 12000 },
        ],
        createdAt: '2026-04-30T12:45:00',
      },
    ],
  },
  2: {
    tableId: 2, tableNumber: 2, totalOrderAmount: 15000,
    orders: [
      {
        id: 3, orderNumber: '20260430-003', totalAmount: 15000, status: 'COMPLETED',
        items: [
          { menuName: '김치찌개', quantity: 1, unitPrice: 9000, subtotal: 9000 },
          { menuName: '김치전', quantity: 1, unitPrice: 6000, subtotal: 6000 },
        ],
        createdAt: '2026-04-30T12:20:00',
      },
    ],
  },
  4: {
    tableId: 4, tableNumber: 4, totalOrderAmount: 9000,
    orders: [
      {
        id: 4, orderNumber: '20260430-004', totalAmount: 9000, status: 'PENDING',
        items: [
          { menuName: '김치찌개', quantity: 1, unitPrice: 9000, subtotal: 9000 },
        ],
        createdAt: '2026-04-30T13:00:00',
      },
    ],
  },
};

export const mockOrderHistory: OrderHistory[] = [
  {
    id: 101, orderNumber: '20260429-001', tableNumber: 1, totalAmount: 25000, status: 'COMPLETED',
    items: [
      { menuName: '김치찌개', quantity: 2, unitPrice: 9000, subtotal: 18000 },
      { menuName: '콜라', quantity: 2, unitPrice: 2000, subtotal: 4000 },
      { menuName: '사이다', quantity: 1, unitPrice: 2000, subtotal: 2000 },
    ],
    orderedAt: '2026-04-29T12:00:00', completedAt: '2026-04-29T14:00:00',
  },
  {
    id: 102, orderNumber: '20260429-002', tableNumber: 2, totalAmount: 20000, status: 'COMPLETED',
    items: [
      { menuName: '불고기', quantity: 1, unitPrice: 12000, subtotal: 12000 },
      { menuName: '된장찌개', quantity: 1, unitPrice: 8000, subtotal: 8000 },
    ],
    orderedAt: '2026-04-29T13:00:00', completedAt: '2026-04-29T15:00:00',
  },
];

let nextMenuId = 8;
export const getNextMenuId = () => nextMenuId++;

let nextCategoryId = 4;
export const getNextCategoryId = () => nextCategoryId++;
