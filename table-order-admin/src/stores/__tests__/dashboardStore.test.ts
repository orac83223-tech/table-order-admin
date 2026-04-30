import { describe, it, expect, beforeEach, vi } from 'vitest';
import { useDashboardStore } from '../dashboardStore';
import type { SSENewOrder, SSEOrderStatusChanged, SSEOrderDeleted, SSETableCompleted } from '@/types';

vi.mock('@/services/tableApi', () => ({
  tableApi: {
    getTables: vi.fn(),
    setupTable: vi.fn(),
    completeTable: vi.fn(),
  },
}));

vi.mock('@/services/orderApi', () => ({
  orderApi: {
    getTableOrders: vi.fn(),
    changeOrderStatus: vi.fn(),
    deleteOrder: vi.fn(),
  },
}));

describe('dashboardStore', () => {
  beforeEach(() => {
    useDashboardStore.setState({
      tables: [
        { id: 1, tableNumber: 1, currentSessionId: 1, isActive: true, totalOrderAmount: 10000, recentOrders: [{ orderNumber: '001', totalAmount: 10000, status: 'PENDING', createdAt: '2026-04-30T12:00:00' }] },
        { id: 2, tableNumber: 2, currentSessionId: null, isActive: false, totalOrderAmount: 0, recentOrders: [] },
      ],
      selectedTableOrders: null,
      highlightedTableIds: new Set(),
      sseStatus: 'disconnected',
      sseRetryCount: 0,
      isLoading: false,
      error: null,
      tableFilter: '',
    });
  });

  it('handleNewOrder가 테이블을 업데이트하고 강조한다', () => {
    const event: SSENewOrder = {
      orderId: 10, orderNumber: '002', tableId: 1, tableNumber: 1,
      totalAmount: 5000, status: 'PENDING',
      items: [{ menuName: '김치찌개', quantity: 1 }],
      createdAt: '2026-04-30T13:00:00',
    };

    useDashboardStore.getState().handleNewOrder(event);

    const state = useDashboardStore.getState();
    const table1 = state.tables.find((t) => t.id === 1);
    expect(table1?.totalOrderAmount).toBe(15000);
    expect(table1?.recentOrders[0]?.orderNumber).toBe('002');
    expect(state.highlightedTableIds.has(1)).toBe(true);
  });

  it('handleOrderStatusChanged가 주문 상태를 업데이트한다', () => {
    const event: SSEOrderStatusChanged = {
      orderId: 1, orderNumber: '001', tableId: 1, tableNumber: 1,
      status: 'PREPARING', updatedAt: '2026-04-30T13:00:00',
    };

    useDashboardStore.getState().handleOrderStatusChanged(event);

    const table1 = useDashboardStore.getState().tables.find((t) => t.id === 1);
    expect(table1?.recentOrders[0]?.status).toBe('PREPARING');
  });

  it('handleOrderDeleted가 총액을 업데이트한다', () => {
    const event: SSEOrderDeleted = {
      orderId: 1, tableId: 1, tableNumber: 1, newTotalOrderAmount: 0,
    };

    useDashboardStore.getState().handleOrderDeleted(event);

    const table1 = useDashboardStore.getState().tables.find((t) => t.id === 1);
    expect(table1?.totalOrderAmount).toBe(0);
  });

  it('handleTableCompleted가 테이블을 리셋한다', () => {
    const event: SSETableCompleted = {
      tableId: 1, tableNumber: 1, completedAt: '2026-04-30T14:00:00',
    };

    useDashboardStore.getState().handleTableCompleted(event);

    const table1 = useDashboardStore.getState().tables.find((t) => t.id === 1);
    expect(table1?.isActive).toBe(false);
    expect(table1?.totalOrderAmount).toBe(0);
    expect(table1?.recentOrders).toHaveLength(0);
  });

  it('setTableFilter가 필터를 설정한다', () => {
    useDashboardStore.getState().setTableFilter('1');
    expect(useDashboardStore.getState().tableFilter).toBe('1');
  });

  it('clearHighlight가 강조를 제거한다', () => {
    useDashboardStore.setState({ highlightedTableIds: new Set([1, 2]) });
    useDashboardStore.getState().clearHighlight(1);
    expect(useDashboardStore.getState().highlightedTableIds.has(1)).toBe(false);
    expect(useDashboardStore.getState().highlightedTableIds.has(2)).toBe(true);
  });

  it('SSE 상태 관리가 올바르게 동작한다', () => {
    useDashboardStore.getState().setSseStatus('connected');
    expect(useDashboardStore.getState().sseStatus).toBe('connected');

    useDashboardStore.getState().incrementRetryCount();
    expect(useDashboardStore.getState().sseRetryCount).toBe(1);

    useDashboardStore.getState().resetRetryCount();
    expect(useDashboardStore.getState().sseRetryCount).toBe(0);
  });
});
