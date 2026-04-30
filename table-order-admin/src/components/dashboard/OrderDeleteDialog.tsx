import React from 'react';
import { useTranslation } from 'react-i18next';
import ConfirmDialog from '@/components/common/ConfirmDialog';

interface OrderDeleteDialogProps {
  open: boolean;
  orderNumber: string;
  onConfirm: () => void;
  onCancel: () => void;
}

const OrderDeleteDialog: React.FC<OrderDeleteDialogProps> = ({
  open,
  orderNumber,
  onConfirm,
  onCancel,
}) => {
  const { t } = useTranslation();

  return (
    <ConfirmDialog
      open={open}
      title={t('order.deleteOrder')}
      message={t('order.deleteConfirm', { orderNumber })}
      confirmText={t('common.delete')}
      confirmColor="error"
      onConfirm={onConfirm}
      onCancel={onCancel}
    />
  );
};

export default OrderDeleteDialog;
