import type {
  SSENewOrder,
  SSEOrderStatusChanged,
  SSEOrderDeleted,
  SSETableCompleted,
} from '@/types';

export interface SSEHandlers {
  onNewOrder: (data: SSENewOrder) => void;
  onOrderStatusChanged: (data: SSEOrderStatusChanged) => void;
  onOrderDeleted: (data: SSEOrderDeleted) => void;
  onTableCompleted: (data: SSETableCompleted) => void;
  onOpen: () => void;
  onError: () => void;
}

export function createSSEConnection(token: string, handlers: SSEHandlers): EventSource {
  const baseUrl = import.meta.env.VITE_API_BASE_URL || '/api';
  const url = `${baseUrl}/admin/orders/subscribe?token=${encodeURIComponent(token)}`;
  const eventSource = new EventSource(url);

  eventSource.addEventListener('NEW_ORDER', (event: MessageEvent) => {
    const data = JSON.parse(event.data) as SSENewOrder;
    handlers.onNewOrder(data);
  });

  eventSource.addEventListener('ORDER_STATUS_CHANGED', (event: MessageEvent) => {
    const data = JSON.parse(event.data) as SSEOrderStatusChanged;
    handlers.onOrderStatusChanged(data);
  });

  eventSource.addEventListener('ORDER_DELETED', (event: MessageEvent) => {
    const data = JSON.parse(event.data) as SSEOrderDeleted;
    handlers.onOrderDeleted(data);
  });

  eventSource.addEventListener('TABLE_COMPLETED', (event: MessageEvent) => {
    const data = JSON.parse(event.data) as SSETableCompleted;
    handlers.onTableCompleted(data);
  });

  eventSource.onopen = () => {
    handlers.onOpen();
  };

  eventSource.onerror = () => {
    handlers.onError();
  };

  return eventSource;
}
