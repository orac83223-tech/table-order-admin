import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import { keyframes } from '@mui/material/styles';
import { useTranslation } from 'react-i18next';
import type { TableInfo } from '@/types';
import OrderStatusChip from './OrderStatusChip';

const pulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(25, 118, 210, 0.4); }
  70% { box-shadow: 0 0 0 10px rgba(25, 118, 210, 0); }
  100% { box-shadow: 0 0 0 0 rgba(25, 118, 210, 0); }
`;

interface TableCardProps {
  table: TableInfo;
  isHighlighted: boolean;
  onClick: (tableId: number) => void;
  onComplete: (tableId: number) => void;
}

const TableCard: React.FC<TableCardProps> = React.memo(
  ({ table, isHighlighted, onClick, onComplete }) => {
    const { t } = useTranslation();

    return (
      <Card
        data-testid={`table-card-${table.tableNumber}`}
        sx={{
          cursor: table.isActive ? 'pointer' : 'default',
          opacity: table.isActive ? 1 : 0.6,
          animation: isHighlighted ? `${pulse} 2s infinite` : 'none',
          bgcolor: isHighlighted ? 'primary.light' : 'background.paper',
          transition: 'all 0.3s ease',
          '&:hover': table.isActive ? { boxShadow: 4 } : {},
        }}
        onClick={() => table.isActive && onClick(table.id)}
      >
        <CardContent>
          <Typography variant="h6" gutterBottom>
            {t('dashboard.table')} {table.tableNumber}
          </Typography>
          <Typography variant="h5" color="primary" gutterBottom>
            {table.totalOrderAmount.toLocaleString()}{t('common.won')}
          </Typography>
          {table.recentOrders.length > 0 ? (
            <Box sx={{ mt: 1 }}>
              {table.recentOrders.slice(0, 3).map((order) => (
                <Box
                  key={order.orderNumber}
                  sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}
                >
                  <Typography variant="body2" color="text.secondary">
                    #{order.orderNumber}
                  </Typography>
                  <OrderStatusChip status={order.status} />
                </Box>
              ))}
            </Box>
          ) : (
            <Typography variant="body2" color="text.secondary">
              {t('common.noData')}
            </Typography>
          )}
        </CardContent>
        {table.isActive && (
          <CardActions>
            <Button
              size="small"
              color="secondary"
              onClick={(e) => {
                e.stopPropagation();
                onComplete(table.id);
              }}
              data-testid={`table-complete-button-${table.tableNumber}`}
            >
              {t('table.complete')}
            </Button>
          </CardActions>
        )}
      </Card>
    );
  },
);

TableCard.displayName = 'TableCard';

export default TableCard;
