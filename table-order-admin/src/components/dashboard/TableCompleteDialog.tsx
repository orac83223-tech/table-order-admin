import React from 'react';
import { useTranslation } from 'react-i18next';
import ConfirmDialog from '@/components/common/ConfirmDialog';

interface TableCompleteDialogProps {
  open: boolean;
  tableNumber: number;
  onConfirm: () => void;
  onCancel: () => void;
}

const TableCompleteDialog: React.FC<TableCompleteDialogProps> = ({
  open,
  tableNumber,
  onConfirm,
  onCancel,
}) => {
  const { t } = useTranslation();

  return (
    <ConfirmDialog
      open={open}
      title={t('table.complete')}
      message={t('table.completeConfirm', { number: tableNumber })}
      confirmText={t('table.complete')}
      onConfirm={onConfirm}
      onCancel={onCancel}
    />
  );
};

export default TableCompleteDialog;
