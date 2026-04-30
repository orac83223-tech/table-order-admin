import React from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { useTranslation } from 'react-i18next';
import type { TableOrders, OrderStatus } from '@/types';
import OrderItem from './OrderItem';

interface OrderDetailModalProps {
  open: boolean;
  tableOrders: TableOrders | null;
  onClose: () => void;
  onStatusChange: (orderId: number, newStatus: OrderStatus) => void;
  onDeleteOrder: (orderId: number) => void;
}

const OrderDetailModal: React.FC<OrderDetailModalProps> = ({
  open,
  tableOrders,
  onClose,
  onStatusChange,
  onDeleteOrder,
}) => {
  const { t } = useTranslation();

  if (!tableOrders) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      data-testid="order-detail-modal"
    >
      <DialogTitle>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6">
            {t('dashboard.table')} {tableOrders.tableNumber} — {t('order.detail')}
          </Typography>
          <Typography variant="h6" color="primary">
            {tableOrders.totalOrderAmount.toLocaleString()}{t('common.won')}
          </Typography>
        </Box>
      </DialogTitle>
      <DialogContent dividers>
        {tableOrders.orders.length === 0 ? (
          <Typography color="text.secondary" align="center" sx={{ py: 2 }}>
            {t('common.noData')}
          </Typography>
        ) : (
          tableOrders.orders.map((order) => (
            <OrderItem
              key={order.id}
              order={order}
              onStatusChange={onStatusChange}
              onDelete={onDeleteOrder}
            />
          ))
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} data-testid="order-detail-close-button">
          {t('common.close')}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default OrderDetailModal;
