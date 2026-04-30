import React from 'react';
import Chip from '@mui/material/Chip';
import { useTranslation } from 'react-i18next';
import type { OrderStatus } from '@/types';

interface OrderStatusChipProps {
  status: OrderStatus;
}

const statusConfig: Record<OrderStatus, { color: 'warning' | 'info' | 'success'; labelKey: string }> = {
  PENDING: { color: 'warning', labelKey: 'order.pending' },
  PREPARING: { color: 'info', labelKey: 'order.preparing' },
  COMPLETED: { color: 'success', labelKey: 'order.completed' },
};

const OrderStatusChip: React.FC<OrderStatusChipProps> = React.memo(({ status }) => {
  const { t } = useTranslation();
  const config = statusConfig[status];

  return (
    <Chip
      label={t(config.labelKey)}
      color={config.color}
      size="small"
      data-testid={`order-status-chip-${status.toLowerCase()}`}
    />
  );
});

OrderStatusChip.displayName = 'OrderStatusChip';

export default OrderStatusChip;
