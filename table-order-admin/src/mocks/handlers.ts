import { http, HttpResponse } from 'msw';
import {
  mockAdminAuth,
  mockCategories,
  mockMenus,
  mockTables,
  mockTableOrders,
  mockOrderHistory,
  getNextMenuId,
  getNextCategoryId,
} from './data';
import type { LoginRequest, MenuCreateRequest, TableSetupRequest } from '@/types';

export const handlers = [
  // ===== 인증 =====
  http.post('/api/admin/login', async ({ request }) => {
    const body = (await request.json()) as LoginRequest;
    if (body.username === 'admin' && body.password === 'admin') {
      return HttpResponse.json({ success: true, data: mockAdminAuth });
    }
    return HttpResponse.json(
      { success: false, data: null, error: { code: 'INVALID_CREDENTIALS', message: '인증 실패' } },
      { status: 401 },
    );
  }),

  http.post('/api/admin/logout', () => {
    return HttpResponse.json({ success: true, data: null });
  }),

  // ===== 테이블 =====
  http.get('/api/admin/tables', () => {
    return HttpResponse.json({ success: true, data: mockTables });
  }),

  http.post('/api/admin/tables', async ({ request }) => {
    const body = (await request.json()) as TableSetupRequest;
    return HttpResponse.json({
      success: true,
      data: { id: mockTables.length + 1, tableNumber: body.tableNumber, createdAt: new Date().toISOString() },
    }, { status: 201 });
  }),

  http.post('/api/admin/tables/:id/complete', ({ params }) => {
    const tableId = Number(params.id);
    const table = mockTables.find((t) => t.id === tableId);
    return HttpResponse.json({
      success: true,
      data: {
        tableId,
        tableNumber: table?.tableNumber ?? 0,
        completedAt: new Date().toISOString(),
        totalOrderAmount: table?.totalOrderAmount ?? 0,
        orderCount: table?.recentOrders.length ?? 0,
      },
    });
  }),

  // ===== 주문 =====
  http.get('/api/admin/orders', ({ request }) => {
    const url = new URL(request.url);
    const tableId = Number(url.searchParams.get('tableId'));
    const orders = mockTableOrders[tableId];
    if (orders) {
      return HttpResponse.json({ success: true, data: orders });
    }
    return HttpResponse.json({
      success: true,
      data: { tableId, tableNumber: 0, totalOrderAmount: 0, orders: [] },
    });
  }),

  http.put('/api/admin/orders/:id/status', async ({ params, request }) => {
    const body = (await request.json()) as { status: string };
    return HttpResponse.json({
      success: true,
      data: {
        id: Number(params.id),
        orderNumber: '20260430-001',
        status: body.status,
        updatedAt: new Date().toISOString(),
      },
    });
  }),

  http.delete('/api/admin/orders/:id', ({ params }) => {
    return HttpResponse.json({
      success: true,
      data: { deletedOrderId: Number(params.id), tableId: 1, newTotalOrderAmount: 0 },
    });
  }),

  http.get('/api/admin/orders/history', () => {
    return HttpResponse.json({ success: true, data: mockOrderHistory });
  }),

  // ===== 카테고리 =====
  http.get('/api/categories', () => {
    return HttpResponse.json({ success: true, data: mockCategories });
  }),

  http.post('/api/admin/categories', async ({ request }) => {
    const body = (await request.json()) as { name: string };
    const newCategory = { id: getNextCategoryId(), name: body.name, displayOrder: mockCategories.length + 1 };
    return HttpResponse.json({ success: true, data: newCategory }, { status: 201 });
  }),

  http.put('/api/admin/categories/:id', async ({ params, request }) => {
    const body = (await request.json()) as { name: string };
    return HttpResponse.json({
      success: true,
      data: { id: Number(params.id), name: body.name, displayOrder: 1 },
    });
  }),

  http.delete('/api/admin/categories/:id', () => {
    return HttpResponse.json({ success: true, data: null });
  }),

  // ===== 메뉴 =====
  http.get('/api/menus', ({ request }) => {
    const url = new URL(request.url);
    const categoryId = url.searchParams.get('category');
    const filtered = categoryId
      ? mockMenus.filter((m) => m.categoryId === Number(categoryId))
      : mockMenus;
    return HttpResponse.json({ success: true, data: filtered });
  }),

  http.post('/api/admin/menus', async ({ request }) => {
    const body = (await request.json()) as MenuCreateRequest;
    const newMenu = { id: getNextMenuId(), ...body, displayOrder: mockMenus.length + 1 };
    return HttpResponse.json({ success: true, data: newMenu }, { status: 201 });
  }),

  http.put('/api/admin/menus/:id', async ({ params, request }) => {
    const body = (await request.json()) as MenuCreateRequest;
    return HttpResponse.json({
      success: true,
      data: { id: Number(params.id), ...body, displayOrder: 1 },
    });
  }),

  http.delete('/api/admin/menus/:id', () => {
    return HttpResponse.json({ success: true, data: null });
  }),

  http.put('/api/admin/menus/order', () => {
    return HttpResponse.json({ success: true, data: null });
  }),
];
