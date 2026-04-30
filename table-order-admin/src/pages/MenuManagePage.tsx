import React, { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import SwapVertIcon from '@mui/icons-material/SwapVert';
import { useTranslation } from 'react-i18next';
import { useMenuStore } from '@/stores/menuStore';
import type { Menu, MenuCreateRequest } from '@/types';
import CategoryPanel from '@/components/menu/CategoryPanel';
import MenuList from '@/components/menu/MenuList';
import MenuForm from '@/components/menu/MenuForm';
import MenuOrderEditor from '@/components/menu/MenuOrderEditor';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import LoadingSpinner from '@/components/common/LoadingSpinner';

const MenuManagePage: React.FC = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const {
    categories,
    menus,
    selectedCategoryId,
    isLoading,
    fetchCategories,
    addCategory,
    editCategory,
    deleteCategory,
    addMenu,
    editMenu,
    deleteMenu,
    updateMenuOrder,
    selectCategory,
  } = useMenuStore();

  const [menuFormOpen, setMenuFormOpen] = useState(false);
  const [menuFormMode, setMenuFormMode] = useState<'create' | 'edit'>('create');
  const [editingMenu, setEditingMenu] = useState<Menu | undefined>();
  const [deleteMenuTarget, setDeleteMenuTarget] = useState<Menu | null>(null);
  const [orderEditorOpen, setOrderEditorOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState(0);
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string }>({ open: false, message: '' });

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const selectedCategory = categories.find((c) => c.id === selectedCategoryId);

  const handleAddMenu = () => {
    setMenuFormMode('create');
    setEditingMenu(undefined);
    setMenuFormOpen(true);
  };

  const handleEditMenu = (menu: Menu) => {
    setMenuFormMode('edit');
    setEditingMenu(menu);
    setMenuFormOpen(true);
  };

  const handleMenuSubmit = async (data: MenuCreateRequest) => {
    if (menuFormMode === 'create') {
      await addMenu(data);
      setSnackbar({ open: true, message: t('menu.addSuccess') });
    } else if (editingMenu) {
      await editMenu(editingMenu.id, data);
      setSnackbar({ open: true, message: t('menu.editSuccess') });
    }
    setMenuFormOpen(false);
  };

  const handleDeleteMenu = (menuId: number) => {
    const menu = menus.find((m) => m.id === menuId);
    if (menu) setDeleteMenuTarget(menu);
  };

  const confirmDeleteMenu = async () => {
    if (deleteMenuTarget) {
      await deleteMenu(deleteMenuTarget.id);
      setDeleteMenuTarget(null);
      setSnackbar({ open: true, message: t('menu.deleteSuccess') });
    }
  };

  const handleAddCategory = async (name: string) => {
    await addCategory(name);
    setSnackbar({ open: true, message: t('category.addSuccess') });
  };

  const handleEditCategory = async (id: number, name: string) => {
    await editCategory(id, name);
    setSnackbar({ open: true, message: t('category.editSuccess') });
  };

  const handleDeleteCategory = async (id: number) => {
    await deleteCategory(id);
    setSnackbar({ open: true, message: t('category.deleteSuccess') });
  };

  if (isLoading && categories.length === 0) {
    return <LoadingSpinner />;
  }

  // 모바일: 탭 전환
  if (isMobile) {
    return (
      <Box data-testid="menu-manage-page">
        <Typography variant="h5" gutterBottom>{t('menu.title')}</Typography>
        <Tabs value={mobileTab} onChange={(_, v) => setMobileTab(v)} sx={{ mb: 2 }}>
          <Tab label={t('category.title')} />
          <Tab label={t('menu.title')} />
        </Tabs>
        {mobileTab === 0 && (
          <CategoryPanel
            categories={categories}
            selectedCategoryId={selectedCategoryId}
            onSelect={selectCategory}
            onAdd={handleAddCategory}
            onEdit={handleEditCategory}
            onDelete={handleDeleteCategory}
          />
        )}
        {mobileTab === 1 && (
          <>
            {orderEditorOpen ? (
              <MenuOrderEditor
                menus={menus}
                onSave={async (items) => {
                  await updateMenuOrder(items);
                  setOrderEditorOpen(false);
                  setSnackbar({ open: true, message: t('menu.orderChangeSuccess') });
                }}
                onCancel={() => setOrderEditorOpen(false)}
              />
            ) : (
              <>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 1 }}>
                  <Button size="small" startIcon={<SwapVertIcon />} onClick={() => setOrderEditorOpen(true)}>
                    {t('menu.changeOrder')}
                  </Button>
                </Box>
                <MenuList
                  menus={menus}
                  categoryName={selectedCategory?.name ?? ''}
                  onAdd={handleAddMenu}
                  onEdit={handleEditMenu}
                  onDelete={handleDeleteMenu}
                />
              </>
            )}
          </>
        )}
        <MenuForm
          open={menuFormOpen}
          mode={menuFormMode}
          initialData={editingMenu}
          categories={categories}
          onSubmit={handleMenuSubmit}
          onClose={() => setMenuFormOpen(false)}
        />
        <ConfirmDialog
          open={!!deleteMenuTarget}
          title={t('common.delete')}
          message={t('menu.deleteConfirm', { name: deleteMenuTarget?.name })}
          confirmText={t('common.delete')}
          confirmColor="error"
          onConfirm={confirmDeleteMenu}
          onCancel={() => setDeleteMenuTarget(null)}
        />
        <Snackbar
          open={snackbar.open}
          autoHideDuration={3000}
          onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
        >
          <Alert severity="success" variant="filled">{snackbar.message}</Alert>
        </Snackbar>
      </Box>
    );
  }

  // 데스크톱: 2-panel
  return (
    <Box data-testid="menu-manage-page">
      <Typography variant="h5" gutterBottom>{t('menu.title')}</Typography>
      <Box sx={{ display: 'flex', gap: 3 }}>
        <CategoryPanel
          categories={categories}
          selectedCategoryId={selectedCategoryId}
          onSelect={selectCategory}
          onAdd={handleAddCategory}
          onEdit={handleEditCategory}
          onDelete={handleDeleteCategory}
        />
        <Box sx={{ flex: 1 }}>
          {orderEditorOpen ? (
            <MenuOrderEditor
              menus={menus}
              onSave={async (items) => {
                await updateMenuOrder(items);
                setOrderEditorOpen(false);
                setSnackbar({ open: true, message: t('menu.orderChangeSuccess') });
              }}
              onCancel={() => setOrderEditorOpen(false)}
            />
          ) : (
            <>
              <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 1 }}>
                <Button size="small" startIcon={<SwapVertIcon />} onClick={() => setOrderEditorOpen(true)}>
                  {t('menu.changeOrder')}
                </Button>
              </Box>
              <MenuList
                menus={menus}
                categoryName={selectedCategory?.name ?? ''}
                onAdd={handleAddMenu}
                onEdit={handleEditMenu}
                onDelete={handleDeleteMenu}
              />
            </>
          )}
        </Box>
      </Box>
      <MenuForm
        open={menuFormOpen}
        mode={menuFormMode}
        initialData={editingMenu}
        categories={categories}
        onSubmit={handleMenuSubmit}
        onClose={() => setMenuFormOpen(false)}
      />
      <ConfirmDialog
        open={!!deleteMenuTarget}
        title={t('common.delete')}
        message={t('menu.deleteConfirm', { name: deleteMenuTarget?.name })}
        confirmText={t('common.delete')}
        confirmColor="error"
        onConfirm={confirmDeleteMenu}
        onCancel={() => setDeleteMenuTarget(null)}
      />
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
      >
        <Alert severity="success" variant="filled">{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
};

export default MenuManagePage;
