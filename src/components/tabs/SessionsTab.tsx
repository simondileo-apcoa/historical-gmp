import { useMemo, useState } from 'react';
import { Box, Link, TablePagination } from '@mui/material';
import { DataGrid, type GridColDef } from '@mui/x-data-grid';
import GridToolbar from '../GridToolbar';
import SessionDetailDrawer from '../SessionDetailDrawer';
import { tokens } from '../../theme/theme';
import type { Session } from '../../data/mock';

export default function SessionsTab({ rows }: { rows: Session[] }) {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Session | null>(null);
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 5 });

  const columns: GridColDef<Session>[] = useMemo(
    () => [
      {
        field: 'id',
        headerName: 'Session ID',
        width: 120,
        renderCell: (p) => (
          <Link
            underline="hover"
            onClick={() => setSelected(p.row)}
            sx={{
              fontWeight: 500,
              color: 'rgb(44, 102, 204)',
              opacity: 1,
              cursor: 'pointer',
            }}
          >
            {p.value}
          </Link>
        ),
      },
      {
        field: 'location',
        headerName: 'Location',
        flex: 1,
        minWidth: 200,
      },
      { field: 'tariffCode', headerName: 'Tariff code', width: 100 },
      { field: 'state', headerName: 'Session State', width: 120 },
      {
        field: 'paymentStatus',
        headerName: 'Payment Status',
        width: 140,
      },
      { field: 'plate', headerName: 'License Plate', width: 120 },
      { field: 'start', headerName: 'Start', width: 150 },
      { field: 'end', headerName: 'End', width: 150 },
      { field: 'endedBy', headerName: 'Ended By', width: 140 },
      { field: 'userPrice', headerName: 'User Price', width: 110 },
      { field: 'duration', headerName: 'Duration', width: 100 },
      { field: 'consumedProduct', headerName: 'Consumed Product', width: 150 },
      { field: 'providerOperator', headerName: 'Provider / Operator', width: 150 },
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    if (!q) return rows;
    return rows.filter((r) =>
      [r.id, r.location, r.plate, r.state, r.paymentStatus, r.endedBy, r.duration]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [rows, search]);

  return (
    <Box>
      <GridToolbar search={search} onSearchChange={(value) => { setSearch(value); setPaginationModel((model) => ({ ...model, page: 0 })); }} />
      <DataGrid
        rows={filtered}
        columns={columns}
        autoHeight
        disableRowSelectionOnClick
        hideFooter
        pageSizeOptions={[5, 10, 25]}
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
        sx={{
          border: 'none',
          '& .MuiDataGrid-columnHeaders': {
            bgcolor: '#fff',
            minHeight: '48px !important',
            maxHeight: '48px !important',
            height: '48px !important',
            marginBottom: 0,
            paddingBottom: 0,
            borderBottom: 0,
          },
          '& .MuiDataGrid-columnHeader': { bgcolor: '#fff' },
          '& .MuiDataGrid-filler': { bgcolor: '#fff' },
          '& .MuiDataGrid-columnHeaderTitle': {
            fontFamily: 'Roboto Condensed',
            fontSize: 14,
            fontWeight: 500,
            color: '#001E46',
          },
          '& .MuiDataGrid-columnSeparator': { color: '#FCFCFC' },
          '& .MuiDataGrid-cell': {
            fontSize: 14,
            borderColor: 'divider',
            color: 'text.primary',
          },
          '& .MuiDataGrid-virtualScrollerRenderZone .MuiDataGrid-row:first-child .MuiDataGrid-cell': {
            borderTop: 0,
          },
          '& .MuiDataGrid-row:nth-of-type(even)': {
            bgcolor: tokens.dataGrid.evenBg,
          },
        }}
      />
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', minHeight: 40, bgcolor: 'transparent' }}>
        <TablePagination
          component="div"
          count={filtered.length}
          page={paginationModel.page}
          rowsPerPage={paginationModel.pageSize}
          rowsPerPageOptions={[5, 10, 25]}
          onPageChange={(_, page) => setPaginationModel((model) => ({ ...model, page }))}
          onRowsPerPageChange={(event) => setPaginationModel({ page: 0, pageSize: Number(event.target.value) })}
          labelRowsPerPage="Rows per page:"
          sx={{ border: 0, bgcolor: 'transparent', '& .MuiToolbar-root': { bgcolor: 'transparent' } }}
        />
      </Box>
      <SessionDetailDrawer
        session={selected}
        open={selected !== null}
        onClose={() => setSelected(null)}
      />
    </Box>
  );
}
