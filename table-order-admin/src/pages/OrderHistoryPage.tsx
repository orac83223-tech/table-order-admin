import React, { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';
import { orderApi } from '@/services/orderApi';
import { tableApi } from '@/services/tableApi';
import type { OrderHistory, TableInfo } from '@/types';
import HistoryFilter from '@/components/history/HistoryFilter';
import HistoryTable from '@/components/history/HistoryTable';

const OrderHistoryPage: React.FC = () => {
  const { t } = useTranslation();
  const [histories, setHistories] = useState<OrderHistory[]>([]);
  const [tables, setTables] = useState<TableInfo[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadTables = async () => {
      const response = await tableApi.getTables();
      if (response.success && response.data) {
        setTables(response.data);
      }
    };
    loadTables();
  }, []);

  const handleFilter = async (tableId: number | null, date: string | null) => {
    setLoading(true);
    try {
      const response = await orderApi.getOrderHistory(tableId ?? undefined, date ?? undefined);
      if (response.success && response.data) {
        setHistories(response.data);
      }
    } catch {
      setHistories([]);
    }
    setLoading(false);
  };

  return (
    <Box data-testid="order-history-page">
      <Typography variant="h5" gutterBottom>
        {t('history.title')}
      </Typography>
      <HistoryFilter
        tables={tables.map((t) => ({ id: t.id, tableNumber: t.tableNumber }))}
        onFilter={handleFilter}
      />
      <HistoryTable histories={histories} loading={loading} />
    </Box>
  );
};

export default OrderHistoryPage;
