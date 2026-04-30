import React, { useState, useEffect } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import { useTranslation } from 'react-i18next';
import type { Menu, MenuCreateRequest, Category } from '@/types';

interface MenuFormProps {
  open: boolean;
  mode: 'create' | 'edit';
  initialData?: Menu;
  categories: Category[];
  onSubmit: (data: MenuCreateRequest) => void;
  onClose: () => void;
}

const MenuForm: React.FC<MenuFormProps> = ({ open, mode, initialData, categories, onSubmit, onClose }) => {
  const { t } = useTranslation();
  const [form, setForm] = useState({
    categoryId: initialData?.categoryId ?? (categories[0]?.id ?? 0),
    name: initialData?.name ?? '',
    price: initialData?.price ?? 0,
    description: initialData?.description ?? '',
    imageUrl: initialData?.imageUrl ?? '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (open) {
      setForm({
        categoryId: initialData?.categoryId ?? (categories[0]?.id ?? 0),
        name: initialData?.name ?? '',
        price: initialData?.price ?? 0,
        description: initialData?.description ?? '',
        imageUrl: initialData?.imageUrl ?? '',
      });
      setErrors({});
    }
  }, [open, initialData, categories]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = t('menu.nameRequired');
    else if (form.name.length > 50) newErrors.name = t('menu.nameMaxLength');
    if (!form.price || form.price < 1) newErrors.price = t('menu.priceMin');
    else if (form.price > 1000000) newErrors.price = t('menu.priceMax');
    if (form.description.length > 200) newErrors.description = t('menu.descriptionMaxLength');
    if (!form.categoryId) newErrors.categoryId = t('menu.categoryRequired');
    if (form.imageUrl && !/^https?:\/\/.+/.test(form.imageUrl)) newErrors.imageUrl = t('menu.imageUrlInvalid');
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    onSubmit({
      categoryId: form.categoryId,
      name: form.name.trim(),
      price: form.price,
      description: form.description.trim(),
      imageUrl: form.imageUrl.trim(),
    });
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth data-testid="menu-form-dialog">
      <DialogTitle>{mode === 'create' ? t('menu.addMenu') : t('menu.editMenu')}</DialogTitle>
      <DialogContent>
        <TextField
          fullWidth
          label={t('menu.name')}
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          error={!!errors.name}
          helperText={errors.name}
          margin="normal"
          autoFocus
          data-testid="menu-form-name"
        />
        <TextField
          fullWidth
          label={t('menu.price')}
          type="number"
          value={form.price || ''}
          onChange={(e) => setForm((f) => ({ ...f, price: Number(e.target.value) }))}
          error={!!errors.price}
          helperText={errors.price}
          margin="normal"
          data-testid="menu-form-price"
        />
        <TextField
          fullWidth
          label={t('menu.description')}
          value={form.description}
          onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
          error={!!errors.description}
          helperText={errors.description}
          margin="normal"
          multiline
          rows={2}
          data-testid="menu-form-description"
        />
        <TextField
          select
          fullWidth
          label={t('menu.category')}
          value={form.categoryId || ''}
          onChange={(e) => setForm((f) => ({ ...f, categoryId: Number(e.target.value) }))}
          error={!!errors.categoryId}
          helperText={errors.categoryId}
          margin="normal"
          data-testid="menu-form-category"
        >
          {categories.map((cat) => (
            <MenuItem key={cat.id} value={cat.id}>
              {cat.name}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          fullWidth
          label={t('menu.imageUrl')}
          value={form.imageUrl}
          onChange={(e) => setForm((f) => ({ ...f, imageUrl: e.target.value }))}
          error={!!errors.imageUrl}
          helperText={errors.imageUrl}
          margin="normal"
          data-testid="menu-form-image-url"
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>{t('common.cancel')}</Button>
        <Button variant="contained" onClick={handleSubmit} data-testid="menu-form-submit">
          {t('common.save')}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default MenuForm;
