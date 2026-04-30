import React, { useState } from 'react';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import { useTranslation } from 'react-i18next';
import type { Category } from '@/types';
import CategoryForm from './CategoryForm';
import ConfirmDialog from '@/components/common/ConfirmDialog';

interface CategoryPanelProps {
  categories: Category[];
  selectedCategoryId: number | null;
  onSelect: (categoryId: number) => void;
  onAdd: (name: string) => void;
  onEdit: (id: number, name: string) => void;
  onDelete: (id: number) => void;
}

const CategoryPanel: React.FC<CategoryPanelProps> = ({
  categories,
  selectedCategoryId,
  onSelect,
  onAdd,
  onEdit,
  onDelete,
}) => {
  const { t } = useTranslation();
  const [formOpen, setFormOpen] = useState(false);
  const [editCategory, setEditCategory] = useState<Category | null>(null);
  const [deleteCategory, setDeleteCategory] = useState<Category | null>(null);

  const handleAdd = (name: string) => {
    onAdd(name);
    setFormOpen(false);
  };

  const handleEdit = (name: string) => {
    if (editCategory) {
      onEdit(editCategory.id, name);
      setEditCategory(null);
    }
  };

  const handleDeleteConfirm = () => {
    if (deleteCategory) {
      onDelete(deleteCategory.id);
      setDeleteCategory(null);
    }
  };

  return (
    <Box data-testid="category-panel" sx={{ minWidth: 200 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
        <Typography variant="h6">{t('category.title')}</Typography>
        <Button
          size="small"
          startIcon={<AddIcon />}
          onClick={() => setFormOpen(true)}
          data-testid="category-add-button"
        >
          {t('common.add')}
        </Button>
      </Box>
      <List>
        {categories.map((cat) => (
          <ListItemButton
            key={cat.id}
            selected={cat.id === selectedCategoryId}
            onClick={() => onSelect(cat.id)}
            data-testid={`category-item-${cat.id}`}
          >
            <ListItemText primary={cat.name} />
            <IconButton
              size="small"
              onClick={(e) => { e.stopPropagation(); setEditCategory(cat); }}
              data-testid={`category-edit-${cat.id}`}
            >
              <EditIcon fontSize="small" />
            </IconButton>
            <IconButton
              size="small"
              color="error"
              onClick={(e) => { e.stopPropagation(); setDeleteCategory(cat); }}
              data-testid={`category-delete-${cat.id}`}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </ListItemButton>
        ))}
      </List>

      <CategoryForm
        open={formOpen}
        mode="create"
        onSubmit={handleAdd}
        onClose={() => setFormOpen(false)}
      />

      {editCategory && (
        <CategoryForm
          open={!!editCategory}
          mode="edit"
          initialName={editCategory.name}
          onSubmit={handleEdit}
          onClose={() => setEditCategory(null)}
        />
      )}

      <ConfirmDialog
        open={!!deleteCategory}
        title={t('common.delete')}
        message={t('category.deleteConfirm', { name: deleteCategory?.name })}
        confirmText={t('common.delete')}
        confirmColor="error"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteCategory(null)}
      />
    </Box>
  );
};

export default CategoryPanel;
