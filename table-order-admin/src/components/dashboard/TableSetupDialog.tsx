import React, { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useTranslation } from 'react-i18next';

interface TableSetupDialogProps {
  open: boolean;
  onSubmit: (tableNumber: number, password: string) => void;
  onClose: () => void;
}

const TableSetupDialog: React.FC<TableSetupDialogProps> = ({ open, onSubmit, onClose }) => {
  const { t } = useTranslation();
  const [tableNumber, setTableNumber] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    const num = Number(tableNumber);
    if (!tableNumber || isNaN(num) || num <= 0 || !Number.isInteger(num)) {
      newErrors.tableNumber = t('table.numberRequired');
    }
    if (!password.trim()) {
      newErrors.password = t('table.passwordRequired');
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    onSubmit(Number(tableNumber), password);
    setTableNumber('');
    setPassword('');
    setErrors({});
  };

  const handleClose = () => {
    setTableNumber('');
    setPassword('');
    setErrors({});
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} data-testid="table-setup-dialog">
      <DialogTitle>{t('table.setup')}</DialogTitle>
      <DialogContent>
        <TextField
          fullWidth
          label={t('table.number')}
          type="number"
          value={tableNumber}
          onChange={(e) => setTableNumber(e.target.value)}
          error={!!errors.tableNumber}
          helperText={errors.tableNumber}
          margin="normal"
          data-testid="table-setup-number"
        />
        <TextField
          fullWidth
          label={t('table.password')}
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={!!errors.password}
          helperText={errors.password}
          margin="normal"
          data-testid="table-setup-password"
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>{t('common.cancel')}</Button>
        <Button variant="contained" onClick={handleSubmit} data-testid="table-setup-submit">
          {t('common.save')}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default TableSetupDialog;
