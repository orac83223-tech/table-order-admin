import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import Divider from '@mui/material/Divider';
import { useTranslation } from 'react-i18next';
import type { Order, OrderStatus } from '@/types';
import OrderStatusChip from './OrderStatusChip';

interface OrderItemProps {
  order: Order;
  onStatusChange: (orderId: number, newStatus: OrderStatus) => void;
  onDelete: (orderId: number) => void;
}

const nextStatus: Partial<Record<OrderStatus, OrderStatus>> = {
  PENDING: 'PREPARING',
  PREPARING: 'COMPLETED',
};

const statusButtonKey: Partial<Record<OrderStatus, string>> = {
  PENDING: 'order.startPreparing',
  PREPARING: 'order.markCompleted',
};

const OrderItem: React.FC<OrderItemProps> = ({ order, onStatusChange, onDelete }) => {
  const { t } = useTranslation();
  const next = nextStatus[order.status];
  const buttonKey = statusButtonKey[order.status];

  return (
    <Box sx={{ mb: 2 }} data-testid={`order-item-${order.id}`}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
        <Box>
          <Typography variant="subtitle2">
            #{order.orderNumber}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {new Date(order.createdAt).toLocaleString()}
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <OrderStatusChip status={order.status} />
          <IconButton
            size="small"
            color="error"
            onClick={() => onDelete(order.id)}
            data-testid={`order-delete-button-${order.id}`}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Box>
      </Box>

      {order.items.map((item, idx) => (
        <Box key={idx} sx={{ display: 'flex', justifyContent: 'space-between', pl: 1, py: 0.25 }}>
          <Typography variant="body2">
            {item.menuName} × {item.quantity}
          </Typography>
          <Typography variant="body2">
            {item.subtotal.toLocaleString()}{t('common.won')}
          </Typography>
        </Box>
      ))}

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
        <Typography variant="subtitle2">
          {t('order.total')}: {order.totalAmount.toLocaleString()}{t('common.won')}
        </Typography>
        {next && buttonKey && (
          <Button
            size="small"
            variant="outlined"
            onClick={() => onStatusChange(order.id, next)}
            data-testid={`order-status-change-button-${order.id}`}
          >
            {t(buttonKey)}
          </Button>
        )}
      </Box>
      <Divider sx={{ mt: 1 }} />
    </Box>
  );
};

export default OrderItem;
