import React, { useState, useEffect } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useTranslation } from 'react-i18next';

interface CategoryFormProps {
  open: boolean;
  mode: 'create' | 'edit';
  initialName?: string;
  onSubmit: (name: string) => void;
  onClose: () => void;
}

const CategoryForm: React.FC<CategoryFormProps> = ({ open, mode, initialName = '', onSubmit, onClose }) => {
  const { t } = useTranslation();
  const [name, setName] = useState(initialName);
  const [error, setError] = useState('');

  useEffect(() => {
    setName(initialName);
    setError('');
  }, [initialName, open]);

  const validate = (): boolean => {
    if (!name.trim()) {
      setError(t('category.nameRequired'));
      return false;
    }
    if (name.length > 30) {
      setError(t('category.nameMaxLength'));
      return false;
    }
    return true;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    onSubmit(name.trim());
  };

  return (
    <Dialog open={open} onClose={onClose} data-testid="category-form-dialog">
      <DialogTitle>
        {mode === 'create' ? t('category.addCategory') : t('category.editCategory')}
      </DialogTitle>
      <DialogContent>
        <TextField
          fullWidth
          label={t('category.name')}
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={!!error}
          helperText={error}
          margin="normal"
          autoFocus
          data-testid="category-form-name"
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>{t('common.cancel')}</Button>
        <Button variant="contained" onClick={handleSubmit} data-testid="category-form-submit">
          {t('common.save')}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CategoryForm;
