import React, { useState } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import { useTranslation } from 'react-i18next';

interface HistoryFilterProps {
  tables: { id: number; tableNumber: number }[];
  onFilter: (tableId: number | null, date: string | null) => void;
}

const HistoryFilter: React.FC<HistoryFilterProps> = ({ tables, onFilter }) => {
  const { t } = useTranslation();
  const [selectedTable, setSelectedTable] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>('');

  const handleSearch = () => {
    onFilter(
      selectedTable ? Number(selectedTable) : null,
      selectedDate || null,
    );
  };

  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 3, alignItems: 'center' }} data-testid="history-filter">
      <TextField
        select
        label={t('history.selectTable')}
        value={selectedTable}
        onChange={(e) => setSelectedTable(e.target.value)}
        size="small"
        sx={{ minWidth: 150 }}
        data-testid="history-table-select"
      >
        <MenuItem value="">{t('history.allTables')}</MenuItem>
        {tables.map((table) => (
          <MenuItem key={table.id} value={String(table.id)}>
            {t('dashboard.table')} {table.tableNumber}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        type="date"
        label={t('history.selectDate')}
        value={selectedDate}
        onChange={(e) => setSelectedDate(e.target.value)}
        size="small"
        InputLabelProps={{ shrink: true }}
        data-testid="history-date-input"
      />
      <Button variant="contained" onClick={handleSearch} data-testid="history-search-button">
        {t('history.search')}
      </Button>
    </Box>
  );
};

export default HistoryFilter;
