import { useMemo, useState } from 'react';
import { Box, Link } from '@mui/material';
import { DataGrid, useGridApiRef, type GridColDef } from '@mui/x-data-grid';
import GridToolbar from '../GridToolbar';
import SessionDetailDrawer from '../SessionDetailDrawer';
import TransactionDetailDrawer from '../TransactionDetailDrawer';
import type { Session, Transaction } from '../../data/mock';

export default function TransactionsTab({ rows, sessions }: { rows: Transaction[]; sessions: Session[] }) {
  const [search, setSearch] = useState('');
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);
  const apiRef = useGridApiRef();
  const saved = localStorage.getItem('historical-gmp-transactions-grid');
  const persist = () => {
    try {
      localStorage.setItem('historical-gmp-transactions-grid', JSON.stringify(apiRef.current.exportState()));
    } catch {
      // Grid state may not be ready during the first render.
    }
  };

  const columns = useMemo<GridColDef<Transaction>[]>(() => [
    {
      field: 'id',
      headerName: 'Transaction ID',
      width: 260,
      renderCell: (p) => (
        <Link
          component="button"
          type="button"
          underline="hover"
          aria-label={`View transaction ${p.value}`}
          onClick={() => setSelectedTransaction(p.row)}
          sx={{ display: 'block', width: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', textAlign: 'left' }}
        >
          {String(p.value).slice(0, 8).toUpperCase()}
        </Link>
      ),
    },
    {
      field: 'claimId',
      headerName: 'Session ID / Claim ID',
      width: 250,
      renderCell: (p) => {
        const session = sessions.find((row) => row.id.toLowerCase() === String(p.value).slice(0, 8).toLowerCase());
        return (
          <Link
            component="button"
            type="button"
            underline="hover"
            aria-label={`View claim ${p.value}`}
            onClick={() => session && setSelectedSession(session)}
            sx={{ display: 'block', width: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', textAlign: 'left' }}
          >
            {String(p.value).slice(0, 8).toUpperCase()}
          </Link>
        );
      },
    },
    { field: 'location', headerName: 'Location / Subscription', width: 240 },
    { field: 'tariff', headerName: 'Tariff code', width: 120 },
    {
      field: 'status',
      headerName: 'Payment Status',
      width: 150,
    },
    { field: 'product', headerName: 'Consumed Product', width: 170 },
    { field: 'base', headerName: 'Base price', width: 120 },
    { field: 'fee', headerName: 'Service fee', width: 120 },
    { field: 'tax', headerName: 'Tax', width: 100 },
    { field: 'total', headerName: 'Total', width: 120 },
    { field: 'created', headerName: 'Create Date', width: 180 },
    { field: 'settled', headerName: 'Settled Date', width: 180 },
  ], [sessions]);

  const filtered = rows.filter((row) => Object.values(row).join(' ').toLowerCase().includes(search.toLowerCase()));

  return (
    <Box>
      <GridToolbar search={search} onSearchChange={setSearch} />
      <DataGrid
        apiRef={apiRef}
        rows={filtered}
        columns={columns.map((column) => ({ ...column, resizable: true }))}
        initialState={saved ? JSON.parse(saved) : { pagination: { paginationModel: { pageSize: 5 } } }}
        onColumnWidthChange={persist}
        onColumnOrderChange={persist}
        autoHeight
        disableColumnResize={false}
        disableRowSelectionOnClick
        pageSizeOptions={[5, 10, 25]}
        sx={{
          border: 0,
          '& .MuiDataGrid-columnHeaders': { bgcolor: '#fff', minHeight: '56px !important', maxHeight: '56px !important' },
          '& .MuiDataGrid-columnHeader': { bgcolor: '#fff' },
          '& .MuiDataGrid-filler': { bgcolor: '#fff' },
          '& .MuiDataGrid-columnHeaderTitle': { fontFamily: 'Roboto Condensed', fontSize: 14, fontWeight: 500, color: '#001E46' },
          '& .MuiDataGrid-columnSeparator': { visibility: 'visible', color: '#FCFCFC', cursor: 'col-resize' },
          '& .MuiDataGrid-cell': { fontSize: 14, color: 'text.primary', borderColor: 'divider' },
          '& .MuiDataGrid-row:nth-of-type(even)': { bgcolor: 'rgba(245,245,245,.4)' },
        }}
      />
      <TransactionDetailDrawer
        transaction={selectedTransaction}
        open={selectedTransaction !== null}
        onClose={() => setSelectedTransaction(null)}
      />
      <SessionDetailDrawer
        session={selectedSession}
        open={selectedSession !== null}
        onClose={() => setSelectedSession(null)}
      />
    </Box>
  );
}
