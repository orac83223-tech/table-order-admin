import React, { useState } from 'react';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import { useTranslation } from 'react-i18next';
import type { Menu, MenuOrderItem } from '@/types';

interface MenuOrderEditorProps {
  menus: Menu[];
  onSave: (items: MenuOrderItem[]) => void;
  onCancel: () => void;
}

const MenuOrderEditor: React.FC<MenuOrderEditorProps> = ({ menus, onSave, onCancel }) => {
  const { t } = useTranslation();
  const [orderedMenus, setOrderedMenus] = useState([...menus].sort((a, b) => a.displayOrder - b.displayOrder));

  const moveUp = (index: number) => {
    if (index === 0) return;
    const newList = [...orderedMenus];
    [newList[index - 1]!, newList[index]!] = [newList[index]!, newList[index - 1]!];
    setOrderedMenus(newList);
  };

  const moveDown = (index: number) => {
    if (index === orderedMenus.length - 1) return;
    const newList = [...orderedMenus];
    [newList[index]!, newList[index + 1]!] = [newList[index + 1]!, newList[index]!];
    setOrderedMenus(newList);
  };

  const handleSave = () => {
    const items: MenuOrderItem[] = orderedMenus.map((m, idx) => ({
      menuId: m.id,
      displayOrder: idx + 1,
    }));
    onSave(items);
  };

  return (
    <Box data-testid="menu-order-editor">
      <List>
        {orderedMenus.map((menu, index) => (
          <ListItem
            key={menu.id}
            secondaryAction={
              <Box>
                <IconButton
                  size="small"
                  disabled={index === 0}
                  onClick={() => moveUp(index)}
                  data-testid={`menu-order-up-${menu.id}`}
                >
                  <ArrowUpwardIcon fontSize="small" />
                </IconButton>
                <IconButton
                  size="small"
                  disabled={index === orderedMenus.length - 1}
                  onClick={() => moveDown(index)}
                  data-testid={`menu-order-down-${menu.id}`}
                >
                  <ArrowDownwardIcon fontSize="small" />
                </IconButton>
              </Box>
            }
          >
            <ListItemText
              primary={`${index + 1}. ${menu.name}`}
              secondary={`${menu.price.toLocaleString()}${t('common.won')}`}
            />
          </ListItem>
        ))}
      </List>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1, mt: 1 }}>
        <Button onClick={onCancel}>{t('common.cancel')}</Button>
        <Button variant="contained" onClick={handleSave} data-testid="menu-order-save">
          {t('common.save')}
        </Button>
      </Box>
    </Box>
  );
};

export default MenuOrderEditor;
