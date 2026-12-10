import { useMemo, useState } from 'react';
import { Box, Button, Drawer, IconButton, Link, Stack, Typography } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { DataGrid, GridFooterContainer, GridPagination, useGridApiRef, type GridColDef } from '@mui/x-data-grid';
import GridToolbar from '../GridToolbar';
import LicensePlateDetailDrawer from '../LicensePlateDetailDrawer';
import type { LicensePlate } from '../../data/mock';

const GRID_STATE_KEY = 'historical-gmp-license-plates-grid';

export default function LicensePlatesTab({ rows }: { rows: LicensePlate[] }) {
  const [search, setSearch] = useState('');
  const [auditsOpen, setAuditsOpen] = useState(false);
  const [selectedPlate, setSelectedPlate] = useState<LicensePlate | null>(null);
  const apiRef = useGridApiRef();
  const saved = localStorage.getItem(GRID_STATE_KEY);
  const persist = () => {
    try {
      localStorage.setItem(GRID_STATE_KEY, JSON.stringify(apiRef.current.exportState()));
    } catch {
      // Grid state may not be ready during the first render.
    }
  };

  const columns = useMemo<GridColDef<LicensePlate>[]>(() => [
    {
      field: 'id',
      headerName: 'License Plate ID',
      width: 170,
      renderCell: (params) => (
        <Link
          component="button"
          type="button"
          underline="hover"
          aria-label={`View license plate ${params.value}`}
          onClick={() => setSelectedPlate(params.row)}
          sx={{ display: 'block', width: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', textAlign: 'left' }}
        >
          {params.value}
        </Link>
      ),
    },
    {
      field: 'plate',
      headerName: 'License Plate',
      width: 160,
      renderCell: (params) => (
        <Link
          component="button"
          type="button"
          underline="hover"
          aria-label={`View plate ${params.value}`}
          onClick={() => setSelectedPlate(params.row)}
          sx={{ display: 'block', width: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', textAlign: 'left' }}
        >
          {params.value}
        </Link>
      ),
    },
    { field: 'country', headerName: 'Country', width: 150 },
    { field: 'state', headerName: 'State', width: 140 },
    { field: 'automaticPaymentAnpr', headerName: 'Automatic Payment ANPR', width: 220 },
    { field: 'addedOn', headerName: 'Added on', width: 200 },
  ], []);

  const filteredRows = useMemo(() => {
    const query = search.trim().toLowerCase();
    return query
      ? rows.filter((row) => [row.id, row.plate, row.nickname, row.country, row.state, row.automaticPaymentAnpr, row.addedOn].join(' ').toLowerCase().includes(query))
      : rows;
  }, [rows, search]);

  return (
    <Box>
      <GridToolbar search={search} onSearchChange={setSearch} />
      <DataGrid
        apiRef={apiRef}
        slots={{ footer: () => <GridFooterContainer><Button variant="contained" size="medium" sx={{ ml: 1, borderRadius: '4px', textTransform: 'uppercase', fontWeight: 600, boxShadow: 2 }} onClick={() => setAuditsOpen(true)}>Audits</Button><Box sx={{ flex: 1 }} /><GridPagination /></GridFooterContainer> }}
        rows={filteredRows}
        columns={columns.map((column) => ({ ...column, resizable: true }))}
        autoHeight
        disableColumnResize={false}
        disableRowSelectionOnClick
        pageSizeOptions={[5, 10, 25]}
        initialState={saved ? JSON.parse(saved) : { pagination: { paginationModel: { pageSize: 5 } } }}
        onColumnWidthChange={persist}
        onColumnOrderChange={persist}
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
      <Drawer anchor="right" open={auditsOpen} onClose={() => setAuditsOpen(false)} PaperProps={{ sx: { width: 640, maxWidth: '100vw', bgcolor: '#f5f5f5' } }}>
        <Stack direction="row" alignItems="center" sx={{ px: 2, py: 1.5, bgcolor: 'white' }}><Typography variant="h5" sx={{ flex: 1 }}>Audit History</Typography><IconButton aria-label="Close" onClick={() => setAuditsOpen(false)}><CloseIcon /></IconButton></Stack>
        <Box sx={{ bgcolor: 'white', px: 2, pb: 2, textAlign: 'right' }}><Typography variant="caption" color="text.secondary">Showing {rows.length} of {rows.length}</Typography></Box>
        <Box sx={{ flex: 1, overflow: 'auto', px: 4, pt: 4 }}>{rows.map((plate, index) => <Stack key={plate.id} direction="row" alignItems="stretch" sx={{ mb: 4 }}><Stack justifyContent="center" alignItems="flex-end" sx={{ width: 140, flexShrink: 0 }}><Typography sx={{ textAlign: 'right', fontSize: 14, color: 'text.secondary' }}>{plate.addedOn}<br />Simon DiLeo</Typography></Stack><Stack alignItems="center" justifyContent="center" sx={{ width: 100, flexShrink: 0, position: 'relative' }}><Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#ccc' }} />{index < rows.length - 1 && <Box sx={{ width: 2, height: 32, position: 'absolute', top: '100%', bgcolor: '#ccc' }} />}</Stack><Box sx={{ flex: 1, bgcolor: 'white', p: 2, borderRadius: 1 }}><Stack direction="row" justifyContent="space-between"><Typography sx={{ fontSize: 14 }}>{index % 3 === 0 ? 'ANPR Auto-Pay Updated' : 'License Plate Added'}</Typography><Box sx={{ color: index % 3 === 0 ? '#14518a' : '#258443', bgcolor: index % 3 === 0 ? '#e2f1ff' : '#e4f5ea', borderRadius: 3, px: 1, fontSize: 14 }}>{index % 3 === 0 ? 'Updated' : 'Created'}</Box></Stack><Box sx={{ display: 'inline-flex', mt: 1, border: '1px solid #111', borderRadius: '3px', overflow: 'hidden', color: '#111', fontWeight: 700, fontSize: 14 }}><Box sx={{ bgcolor: '#123b9b', color: 'white', px: 0.5 }}> {plate.country === 'Germany' ? 'D' : 'I'} </Box><Box sx={{ px: 1 }}>{plate.plate}</Box></Box></Box></Stack>)}</Box>
      </Drawer>
      <LicensePlateDetailDrawer
        plate={selectedPlate}
        open={selectedPlate !== null}
        onClose={() => setSelectedPlate(null)}
      />
    </Box>
  );
}
