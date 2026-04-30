import React, { useEffect, useState, useCallback } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import AddIcon from '@mui/icons-material/Add';
import WifiIcon from '@mui/icons-material/Wifi';
import WifiOffIcon from '@mui/icons-material/WifiOff';
import SyncIcon from '@mui/icons-material/Sync';
import { useTranslation } from 'react-i18next';
import { useDashboardStore } from '@/stores/dashboardStore';
import { useSSE } from '@/hooks/useSSE';
import type { OrderStatus } from '@/types';
import TableGrid from '@/components/dashboard/TableGrid';
import OrderDetailModal from '@/components/dashboard/OrderDetailModal';
import TableCompleteDialog from '@/components/dashboard/TableCompleteDialog';
import OrderDeleteDialog from '@/components/dashboard/OrderDeleteDialog';
import TableSetupDialog from '@/components/dashboard/TableSetupDialog';
import LoadingSpinner from '@/components/common/LoadingSpinner';

const DashboardPage: React.FC = () => {
  const { t } = useTranslation();
  const {
    tables,
    selectedTableOrders,
    highlightedTableIds,
    sseStatus,
    isLoading,
    tableFilter,
    fetchTables,
    fetchTableOrders,
    changeOrderStatus,
    deleteOrder,
    completeTable,
    setupTable,
    setTableFilter,
    clearSelectedOrders,
  } = useDashboardStore();

  const { reconnect } = useSSE();

  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [completeDialogOpen, setCompleteDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [setupDialogOpen, setSetupDialogOpen] = useState(false);
  const [selectedTableId, setSelectedTableId] = useState<number>(0);
  const [selectedTableNumber, setSelectedTableNumber] = useState<number>(0);
  const [deleteOrderId, setDeleteOrderId] = useState<number>(0);
  const [deleteOrderNumber, setDeleteOrderNumber] = useState<string>('');
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({
    open: false,
    message: '',
    severity: 'success',
  });

  useEffect(() => {
    fetchTables();
  }, [fetchTables]);

  const handleTableClick = useCallback(
    async (tableId: number) => {
      await fetchTableOrders(tableId);
      setOrderModalOpen(true);
    },
    [fetchTableOrders],
  );

  const handleTableComplete = useCallback(
    (tableId: number) => {
      const table = tables.find((t) => t.id === tableId);
      if (table) {
        setSelectedTableId(tableId);
        setSelectedTableNumber(table.tableNumber);
        setCompleteDialogOpen(true);
      }
    },
    [tables],
  );

  const confirmComplete = async () => {
    await completeTable(selectedTableId);
    setCompleteDialogOpen(false);
    setOrderModalOpen(false);
    setSnackbar({ open: true, message: t('table.completeSuccess'), severity: 'success' });
  };

  const handleStatusChange = async (orderId: number, newStatus: OrderStatus) => {
    await changeOrderStatus(orderId, newStatus);
    setSnackbar({ open: true, message: t('order.statusChangeSuccess'), severity: 'success' });
  };

  const handleDeleteClick = (orderId: number) => {
    const order = selectedTableOrders?.orders.find((o) => o.id === orderId);
    if (order) {
      setDeleteOrderId(orderId);
      setDeleteOrderNumber(order.orderNumber);
      setDeleteDialogOpen(true);
    }
  };

  const confirmDelete = async () => {
    await deleteOrder(deleteOrderId);
    setDeleteDialogOpen(false);
    setSnackbar({ open: true, message: t('order.deleteSuccess'), severity: 'success' });
  };

  const handleSetupSubmit = async (tableNumber: number, password: string) => {
    await setupTable({ tableNumber, password });
    setSetupDialogOpen(false);
    setSnackbar({ open: true, message: t('table.setupSuccess', { number: tableNumber }), severity: 'success' });
  };

  const sseIcon = sseStatus === 'connected' ? <WifiIcon /> : sseStatus === 'reconnecting' ? <SyncIcon /> : <WifiOffIcon />;
  const sseColor = sseStatus === 'connected' ? 'success' : sseStatus === 'reconnecting' ? 'warning' : 'error';
  const sseLabel = t(`dashboard.sse${sseStatus.charAt(0).toUpperCase() + sseStatus.slice(1)}` as 'dashboard.sseConnected');

  if (isLoading && tables.length === 0) {
    return <LoadingSpinner />;
  }

  return (
    <Box data-testid="dashboard-page">
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 3, alignItems: 'center' }}>
        <Typography variant="h5" sx={{ flexGrow: 1 }}>
          {t('dashboard.title')}
        </Typography>
        <Chip icon={sseIcon} label={sseLabel} color={sseColor} variant="outlined" size="small" />
        {sseStatus === 'disconnected' && (
          <Button size="small" onClick={reconnect} data-testid="sse-reconnect-button">
            {t('dashboard.reconnect')}
          </Button>
        )}
        <TextField
          size="small"
          placeholder={t('dashboard.tableFilter')}
          value={tableFilter}
          onChange={(e) => setTableFilter(e.target.value)}
          sx={{ width: 180 }}
          data-testid="table-filter-input"
        />
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setSetupDialogOpen(true)}
          data-testid="table-setup-button"
        >
          {t('dashboard.tableSetup')}
        </Button>
      </Box>

      <TableGrid
        tables={tables}
        highlightedTableIds={highlightedTableIds}
        tableFilter={tableFilter}
        onTableClick={handleTableClick}
        onTableComplete={handleTableComplete}
      />

      <OrderDetailModal
        open={orderModalOpen}
        tableOrders={selectedTableOrders}
        onClose={() => {
          setOrderModalOpen(false);
          clearSelectedOrders();
        }}
        onStatusChange={handleStatusChange}
        onDeleteOrder={handleDeleteClick}
      />

      <TableCompleteDialog
        open={completeDialogOpen}
        tableNumber={selectedTableNumber}
        onConfirm={confirmComplete}
        onCancel={() => setCompleteDialogOpen(false)}
      />

      <OrderDeleteDialog
        open={deleteDialogOpen}
        orderNumber={deleteOrderNumber}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteDialogOpen(false)}
      />

      <TableSetupDialog
        open={setupDialogOpen}
        onSubmit={handleSetupSubmit}
        onClose={() => setSetupDialogOpen(false)}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
      >
        <Alert severity={snackbar.severity} variant="filled">
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default DashboardPage;
