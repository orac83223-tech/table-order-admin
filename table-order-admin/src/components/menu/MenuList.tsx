import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';
import { useTranslation } from 'react-i18next';
import type { Menu } from '@/types';
import MenuCard from './MenuCard';

interface MenuListProps {
  menus: Menu[];
  categoryName: string;
  onAdd: () => void;
  onEdit: (menu: Menu) => void;
  onDelete: (menuId: number) => void;
}

const MenuList: React.FC<MenuListProps> = ({ menus, categoryName, onAdd, onEdit, onDelete }) => {
  const { t } = useTranslation();

  return (
    <Box data-testid="menu-list" sx={{ flex: 1 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6">{categoryName}</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={onAdd}
          data-testid="menu-add-button"
        >
          {t('menu.addMenu')}
        </Button>
      </Box>
      {menus.length === 0 ? (
        <Typography color="text.secondary" align="center" sx={{ mt: 4 }}>
          {t('menu.noMenus')}
        </Typography>
      ) : (
        menus.map((menu) => (
          <MenuCard key={menu.id} menu={menu} onEdit={onEdit} onDelete={onDelete} />
        ))
      )}
    </Box>
  );
};

export default MenuList;
