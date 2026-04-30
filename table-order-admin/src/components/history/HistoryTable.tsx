import React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { useTranslation } from 'react-i18next';
import type { OrderHistory } from '@/types';
import LoadingSpinner from '@/components/common/LoadingSpinner';

interface HistoryTableProps {
  histories: OrderHistory[];
  loading: boolean;
}

const HistoryTable: React.FC<HistoryTableProps> = ({ histories, loading }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  if (loading) return <LoadingSpinner />;

  if (histories.length === 0) {
    return (
      <Typography color="text.secondary" align="center" sx={{ mt: 4 }} data-testid="history-empty">
        {t('history.noHistory')}
      </Typography>
    );
  }

  // 모바일: 카드 형태
  if (isMobile) {
    return (
      <Box data-testid="history-cards">
        {histories.map((h) => (
          <Card key={h.id} sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="subtitle2">#{h.orderNumber}</Typography>
              <Typography variant="body2" color="text.secondary">
                {t('history.tableNumber')}: {h.tableNumber}
              </Typography>
              <Typography variant="body2">
                {h.items.map((i) => `${i.menuName}×${i.quantity}`).join(', ')}
              </Typography>
              <Typography variant="subtitle2" color="primary">
                {h.totalAmount.toLocaleString()}{t('common.won')}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {new Date(h.orderedAt).toLocaleString()} → {new Date(h.completedAt).toLocaleString()}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    );
  }

  // 데스크톱: 테이블 형태
  return (
    <TableContainer component={Paper} data-testid="history-table">
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>{t('history.orderNumber')}</TableCell>
            <TableCell>{t('history.tableNumber')}</TableCell>
            <TableCell>{t('history.orderTime')}</TableCell>
            <TableCell>{t('history.menuList')}</TableCell>
            <TableCell align="right">{t('history.totalAmount')}</TableCell>
            <TableCell>{t('history.completedAt')}</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {histories.map((h) => (
            <TableRow key={h.id}>
              <TableCell>{h.orderNumber}</TableCell>
              <TableCell>{h.tableNumber}</TableCell>
              <TableCell>{new Date(h.orderedAt).toLocaleString()}</TableCell>
              <TableCell>
                {h.items.map((i) => `${i.menuName}×${i.quantity}`).join(', ')}
              </TableCell>
              <TableCell align="right">{h.totalAmount.toLocaleString()}{t('common.won')}</TableCell>
              <TableCell>{new Date(h.completedAt).toLocaleString()}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default HistoryTable;
