import { useState } from 'react';
import {
  Box,
  Button,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Tooltip,
  Menu,
  MenuItem,
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import ViewColumnIcon from '@mui/icons-material/ViewColumnOutlined';
import FilterListIcon from '@mui/icons-material/FilterListOutlined';
import SearchIcon from '@mui/icons-material/Search';
import DownloadIcon from '@mui/icons-material/FileDownloadOutlined';

export default function GridToolbar({
  onRefresh,
  search,
  onSearchChange,
  onColumns,
  onExportCsv,
  onPrint,
  showColumns = true,
  showFilters = true,
}: {
  onRefresh?: () => void;
  search: string;
  onSearchChange: (v: string) => void;
  onColumns?: () => void;
  onExportCsv?: () => void;
  onPrint?: () => void;
  showColumns?: boolean;
  showFilters?: boolean;
}) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [exportAnchor, setExportAnchor] = useState<HTMLElement | null>(null);
  return (
    <Stack
      direction="row"
      alignItems="center"
      spacing={1}
      sx={{ px: 1.5, py: 0.5, minHeight: 48, boxSizing: 'border-box', borderBottom: '1px solid #4E6A87', borderRadius: 0 }}
    >
      <Button
        size="small"
        startIcon={<RefreshIcon />}
        onClick={onRefresh}
        sx={{ color: '#4E6A87', '[data-gmp-theme="grey"] &': { color: '#D5DEE5' }, textTransform: 'none', fontSize: 14, fontWeight: 600, '& .MuiButton-startIcon .MuiSvgIcon-root': { fontSize: 18 } }}
      >
        Refresh
      </Button>
      <Box sx={{ flex: 1 }} />
      {showColumns && <Tooltip title="Columns">
        <IconButton size="small" onClick={onColumns}>
          <ViewColumnIcon sx={{ fontSize: 24 }} />
        </IconButton>
      </Tooltip>}
      {showFilters && <Tooltip title="Filters">
        <IconButton size="small">
          <FilterListIcon sx={{ fontSize: 24 }} />
        </IconButton>
      </Tooltip>}
      {onExportCsv && <><Tooltip title="Export"><IconButton size="small" aria-label="Export" onClick={event => setExportAnchor(event.currentTarget)}><DownloadIcon sx={{ fontSize: 24 }} /></IconButton></Tooltip><Menu anchorEl={exportAnchor} open={Boolean(exportAnchor)} onClose={() => setExportAnchor(null)}><MenuItem onClick={() => { setExportAnchor(null); onPrint?.(); }}>Print</MenuItem><MenuItem onClick={() => { setExportAnchor(null); onExportCsv(); }}>Download as CSV</MenuItem></Menu> </>}
      <Tooltip title="Search"><IconButton size="small" onClick={() => setSearchOpen((open) => !open)}><SearchIcon sx={{ fontSize: 24 }} /></IconButton></Tooltip>
      {searchOpen && <TextField
        size="small"
        placeholder="Search..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon fontSize="small" />
            </InputAdornment>
          ),
          sx: { fontSize: 13 },
        }}
        sx={{ width: 220, '& .MuiOutlinedInput-root': { borderRadius: 0 } }}
      />}
    </Stack>
  );
}
