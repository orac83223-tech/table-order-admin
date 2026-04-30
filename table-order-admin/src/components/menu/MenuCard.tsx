import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useTranslation } from 'react-i18next';
import type { Menu } from '@/types';

interface MenuCardProps {
  menu: Menu;
  onEdit: (menu: Menu) => void;
  onDelete: (menuId: number) => void;
}

const MenuCard: React.FC<MenuCardProps> = React.memo(({ menu, onEdit, onDelete }) => {
  const { t } = useTranslation();

  return (
    <Card data-testid={`menu-card-${menu.id}`} sx={{ display: 'flex', mb: 1 }}>
      {menu.imageUrl && (
        <CardMedia
          component="img"
          sx={{ width: 80, height: 80, objectFit: 'cover' }}
          image={menu.imageUrl}
          alt={menu.name}
          loading="lazy"
        />
      )}
      <CardContent sx={{ flex: 1, py: 1, '&:last-child': { pb: 1 } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Typography variant="subtitle2">{menu.name}</Typography>
            <Typography variant="body2" color="primary">
              {menu.price.toLocaleString()}{t('common.won')}
            </Typography>
            {menu.description && (
              <Typography variant="caption" color="text.secondary">
                {menu.description}
              </Typography>
            )}
          </Box>
          <Box>
            <IconButton size="small" onClick={() => onEdit(menu)} data-testid={`menu-edit-${menu.id}`}>
              <EditIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" color="error" onClick={() => onDelete(menu.id)} data-testid={`menu-delete-${menu.id}`}>
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
});

MenuCard.displayName = 'MenuCard';

export default MenuCard;
