import { create } from 'zustand';
import { tableApi } from '@/services/tableApi';
import { orderApi } from '@/services/orderApi';
import type {
  TableInfo,
  TableOrders,
  TableSetupRequest,
  OrderStatus,
  SSENewOrder,
  SSEOrderStatusChanged,
  SSEOrderDeleted,
  SSETableCompleted,
} from '@/types';

type SSEStatus = 'connected' | 'disconnected' | 'reconnecting';

interface DashboardState {
  tables: TableInfo[];
  selectedTableOrders: TableOrders | null;
  highlightedTableIds: Set<number>;
  sseStatus: SSEStatus;
  sseRetryCount: number;
  isLoading: boolean;
  error: string | null;
  tableFilter: string;

  fetchTables: () => Promise<void>;
  fetchTableOrders: (tableId: number) => Promise<void>;
  changeOrderStatus: (orderId: number, status: OrderStatus) => Promise<void>;
  deleteOrder: (orderId: number) => Promise<void>;
  completeTable: (tableId: number) => Promise<void>;
  setupTable: (request: TableSetupRequest) => Promise<void>;

  handleNewOrder: (event: SSENewOrder) => void;
  handleOrderStatusChanged: (event: SSEOrderStatusChanged) => void;
  handleOrderDeleted: (event: SSEOrderDeleted) => void;
  handleTableCompleted: (event: SSETableCompleted) => void;

  setSseStatus: (status: SSEStatus) => void;
  incrementRetryCount: () => void;
  resetRetryCount: () => void;
  setTableFilter: (filter: string) => void;
  clearHighlight: (tableId: number) => void;
  clearSelectedOrders: () => void;
}

export const useDashboardStore = create<DashboardState>((set, get) => ({
  tables: [],
  selectedTableOrders: null,
  highlightedTableIds: new Set(),
  sseStatus: 'disconnected',
  sseRetryCount: 0,
  isLoading: false,
  error: null,
  tableFilter: '',

  fetchTables: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await tableApi.getTables();
      if (response.success && response.data) {
        set({ tables: response.data, isLoading: false });
      }
    } catch {
      set({ error: 'common.serverError', isLoading: false });
    }
  },

  fetchTableOrders: async (tableId: number) => {
    try {
      const response = await orderApi.getTableOrders(tableId);
      if (response.success && response.data) {
        set({ selectedTableOrders: response.data });
      }
    } catch {
      set({ error: 'common.serverError' });
    }
  },

  changeOrderStatus: async (orderId: number, status: OrderStatus) => {
    try {
      const response = await orderApi.changeOrderStatus(orderId, status);
      if (response.success) {
        const { selectedTableOrders } = get();
        if (selectedTableOrders) {
          const updatedOrders = selectedTableOrders.orders.map((o) =>
            o.id === orderId ? { ...o, status } : o,
          );
          set({
            selectedTableOrders: { ...selectedTableOrders, orders: updatedOrders },
          });
        }
      }
    } catch {
      set({ error: 'common.serverError' });
    }
  },

  deleteOrder: async (orderId: number) => {
    try {
      const response = await orderApi.deleteOrder(orderId);
      if (response.success && response.data) {
        const { selectedTableOrders, tables } = get();
        if (selectedTableOrders) {
          const updatedOrders = selectedTableOrders.orders.filter((o) => o.id !== orderId);
          set({
            selectedTableOrders: {
              ...selectedTableOrders,
              orders: updatedOrders,
              totalOrderAmount: response.data.newTotalOrderAmount,
            },
          });
        }
        const updatedTables = tables.map((t) =>
          t.id === response.data!.tableId
            ? {
                ...t,
                totalOrderAmount: response.data!.newTotalOrderAmount,
                recentOrders: t.recentOrders.filter(
                  (o) => o.orderNumber !== selectedTableOrders?.orders.find((so) => so.id === orderId)?.orderNumber,
                ),
              }
            : t,
        );
        set({ tables: updatedTables });
      }
    } catch {
      set({ error: 'common.serverError' });
    }
  },

  completeTable: async (tableId: number) => {
    try {
      const response = await tableApi.completeTable(tableId);
      if (response.success) {
        const updatedTables = get().tables.map((t) =>
          t.id === tableId
            ? { ...t, isActive: false, currentSessionId: null, totalOrderAmount: 0, recentOrders: [] }
            : t,
        );
        set({ tables: updatedTables, selectedTableOrders: null });
      }
    } catch {
      set({ error: 'common.serverError' });
    }
  },

  setupTable: async (request: TableSetupRequest) => {
    try {
      const response = await tableApi.setupTable(request);
      if (response.success) {
        await get().fetchTables();
      }
    } catch {
      set({ error: 'common.serverError' });
    }
  },

  // SSE 이벤트 핸들러
  handleNewOrder: (event: SSENewOrder) => {
    const { tables, highlightedTableIds } = get();
    const updatedTables = tables.map((t) => {
      if (t.id === event.tableId) {
        const newRecentOrder = {
          orderNumber: event.orderNumber,
          totalAmount: event.totalAmount,
          status: event.status,
          createdAt: event.createdAt,
        };
        return {
          ...t,
          isActive: true,
          totalOrderAmount: t.totalOrderAmount + event.totalAmount,
          recentOrders: [newRecentOrder, ...t.recentOrders].slice(0, 3),
        };
      }
      return t;
    });
    const newHighlighted = new Set(highlightedTableIds);
    newHighlighted.add(event.tableId);
    set({ tables: updatedTables, highlightedTableIds: newHighlighted });

    setTimeout(() => get().clearHighlight(event.tableId), 5000);
  },

  handleOrderStatusChanged: (event: SSEOrderStatusChanged) => {
    const { tables, selectedTableOrders } = get();
    const updatedTables = tables.map((t) => {
      if (t.id === event.tableId) {
        return {
          ...t,
          recentOrders: t.recentOrders.map((o) =>
            o.orderNumber === event.orderNumber ? { ...o, status: event.status } : o,
          ),
        };
      }
      return t;
    });
    set({ tables: updatedTables });

    if (selectedTableOrders?.tableId === event.tableId) {
      const updatedOrders = selectedTableOrders.orders.map((o) =>
        o.id === event.orderId ? { ...o, status: event.status } : o,
      );
      set({ selectedTableOrders: { ...selectedTableOrders, orders: updatedOrders } });
    }
  },

  handleOrderDeleted: (event: SSEOrderDeleted) => {
    const { tables, selectedTableOrders } = get();
    const updatedTables = tables.map((t) => {
      if (t.id === event.tableId) {
        return { ...t, totalOrderAmount: event.newTotalOrderAmount };
      }
      return t;
    });
    set({ tables: updatedTables });

    if (selectedTableOrders?.tableId === event.tableId) {
      const updatedOrders = selectedTableOrders.orders.filter((o) => o.id !== event.orderId);
      set({
        selectedTableOrders: {
          ...selectedTableOrders,
          orders: updatedOrders,
          totalOrderAmount: event.newTotalOrderAmount,
        },
      });
    }
  },

  handleTableCompleted: (event: SSETableCompleted) => {
    const { tables, selectedTableOrders } = get();
    const updatedTables = tables.map((t) => {
      if (t.id === event.tableId) {
        return { ...t, isActive: false, currentSessionId: null, totalOrderAmount: 0, recentOrders: [] };
      }
      return t;
    });
    set({ tables: updatedTables });

    if (selectedTableOrders?.tableId === event.tableId) {
      set({ selectedTableOrders: null });
    }
  },

  setSseStatus: (status: SSEStatus) => set({ sseStatus: status }),
  incrementRetryCount: () => set((s) => ({ sseRetryCount: s.sseRetryCount + 1 })),
  resetRetryCount: () => set({ sseRetryCount: 0 }),
  setTableFilter: (filter: string) => set({ tableFilter: filter }),
  clearHighlight: (tableId: number) => {
    const newSet = new Set(get().highlightedTableIds);
    newSet.delete(tableId);
    set({ highlightedTableIds: newSet });
  },
  clearSelectedOrders: () => set({ selectedTableOrders: null }),
}));
