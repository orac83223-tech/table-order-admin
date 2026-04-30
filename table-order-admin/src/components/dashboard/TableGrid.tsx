import React, { useMemo } from 'react';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';
import type { TableInfo } from '@/types';
import TableCard from './TableCard';

interface TableGridProps {
  tables: TableInfo[];
  highlightedTableIds: Set<number>;
  tableFilter: string;
  onTableClick: (tableId: number) => void;
  onTableComplete: (tableId: number) => void;
}

const TableGrid: React.FC<TableGridProps> = ({
  tables,
  highlightedTableIds,
  tableFilter,
  onTableClick,
  onTableComplete,
}) => {
  const { t } = useTranslation();

  const filteredTables = useMemo(() => {
    if (!tableFilter.trim()) return tables;
    return tables.filter((t) => String(t.tableNumber).includes(tableFilter.trim()));
  }, [tables, tableFilter]);

  if (filteredTables.length === 0) {
    return (
      <Typography variant="body1" color="text.secondary" align="center" sx={{ mt: 4 }}>
        {t('dashboard.noTables')}
      </Typography>
    );
  }

  return (
    <Grid container spacing={2} data-testid="table-grid">
      {filteredTables.map((table) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={table.id}>
          <TableCard
            table={table}
            isHighlighted={highlightedTableIds.has(table.id)}
            onClick={onTableClick}
            onComplete={onTableComplete}
          />
        </Grid>
      ))}
    </Grid>
  );
};

export default TableGrid;
