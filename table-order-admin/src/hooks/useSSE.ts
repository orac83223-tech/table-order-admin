import { useEffect, useRef, useCallback } from 'react';
import { createSSEConnection } from '@/services/sseClient';
import { useAuthStore } from '@/stores/authStore';
import { useDashboardStore } from '@/stores/dashboardStore';

const MAX_RETRIES = Number(import.meta.env.VITE_SSE_RETRY_MAX) || 5;
const RETRY_INTERVAL = Number(import.meta.env.VITE_SSE_RETRY_INTERVAL) || 3000;

export function useSSE() {
  const token = useAuthStore((s) => s.token);
  const {
    setSseStatus,
    incrementRetryCount,
    resetRetryCount,
    fetchTables,
    handleNewOrder,
    handleOrderStatusChanged,
    handleOrderDeleted,
    handleTableCompleted,
  } = useDashboardStore();

  const eventSourceRef = useRef<EventSource | null>(null);
  const retryTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const connect = useCallback(() => {
    if (!token) return;

    // 기존 연결 정리
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
    }

    const es = createSSEConnection(token, {
      onNewOrder: handleNewOrder,
      onOrderStatusChanged: handleOrderStatusChanged,
      onOrderDeleted: handleOrderDeleted,
      onTableCompleted: handleTableCompleted,
      onOpen: () => {
        setSseStatus('connected');
        resetRetryCount();
        fetchTables(); // 데이터 동기화
      },
      onError: () => {
        es.close();
        eventSourceRef.current = null;

        const currentRetry = useDashboardStore.getState().sseRetryCount;
        if (currentRetry < MAX_RETRIES) {
          setSseStatus('reconnecting');
          incrementRetryCount();
          retryTimeoutRef.current = setTimeout(connect, RETRY_INTERVAL);
        } else {
          setSseStatus('disconnected');
        }
      },
    });

    eventSourceRef.current = es;
  }, [token, setSseStatus, resetRetryCount, incrementRetryCount, fetchTables, handleNewOrder, handleOrderStatusChanged, handleOrderDeleted, handleTableCompleted]);

  const reconnect = useCallback(() => {
    resetRetryCount();
    connect();
  }, [connect, resetRetryCount]);

  useEffect(() => {
    connect();

    return () => {
      if (eventSourceRef.current) {
        eventSourceRef.current.close();
      }
      if (retryTimeoutRef.current) {
        clearTimeout(retryTimeoutRef.current);
      }
    };
  }, [connect]);

  return { reconnect };
}
