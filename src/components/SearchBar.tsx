import { useState } from 'react';
import {
  Box,
  Button,
  Chip,
  IconButton,
  InputAdornment,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import { tokens } from '../theme/theme';

const ID_TYPES = [
  'License plate',
  'Session ID',
  'Transaction ID',
  'Order ID',
  'Receipt ID',
  'Customer name',
  'Email',
] as const;
export type IdType = (typeof ID_TYPES)[number];

export default function SearchBar({
  value,
  onChange,
  idType,
  onIdTypeChange,
  onSubmit,
}: {
  value: string;
  onChange: (v: string) => void;
  idType: IdType;
  onIdTypeChange: (t: IdType) => void;
  onSubmit: () => void;
}) {
  const [focus, setFocus] = useState(false);
  return (
    <Paper sx={{ p: 2, borderRadius: '12px' }}>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.5} alignItems="center">
        <TextField
          fullWidth
          sx={{
            '[data-gmp-theme="grey"] & .MuiOutlinedInput-notchedOutline': { borderColor: '#2C66CC' },
            '[data-gmp-theme="grey"] & .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#2C66CC' },
          }}
          placeholder="Please, enter your search here"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          onKeyDown={(e) => e.key === 'Enter' && onSubmit()}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: 'text.secondary' }} />
              </InputAdornment>
            ),
            endAdornment: value ? (
              <InputAdornment position="end">
                <IconButton size="small" onClick={() => onChange('')} aria-label="Clear search" sx={{ '[data-gmp-theme="grey"] &': { color: '#D5DEE5', '&:hover': { bgcolor: 'rgba(255,255,255,0.08)' } } }}>
                  <ClearIcon fontSize="small" />
                </IconButton>
              </InputAdornment>
            ) : undefined,
            sx: {
              bgcolor: focus ? 'background.paper' : 'background.paper',
              borderRadius: 2,
              fontSize: 16,
              height: 52,
            },
          }}
        />
        <Button
          variant="contained"
          onClick={onSubmit}
          disabled={!value.trim()}
          sx={{
            px: 4,
            height: 52,
            letterSpacing: 0.5,
            fontSize: 16,
            fontWeight: 600,
            textTransform: 'uppercase',
            borderRadius: 2,
            bgcolor: !value.trim() ? tokens.button.disabledBg : 'primary.main',
            color: !value.trim() ? tokens.sidebar.toggleColor : 'primary.contrastText',
          }}
        >
          SEARCH
        </Button>
      </Stack>

      <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 2, flexWrap: 'wrap', rowGap: 1 }}>
        <Typography variant="body2" color="text.secondary" sx={{ mr: 0.5 }}>
          Select ID type
        </Typography>
        {ID_TYPES.map((t) => {
          const selected = t === idType;
          return (
            <Chip
              key={t}
              label={t}
              size="small"
              clickable
              onClick={() => onIdTypeChange(t)}
              variant={selected ? 'filled' : 'outlined'}
              sx={{
                height: 27,
                borderRadius: '20px',
                fontSize: 12,
                fontWeight: selected ? 500 : 400,
                lineHeight: '21px',
                bgcolor: selected ? 'primary.main' : 'transparent',
                color: selected ? '#FFFFFF' : '#335A7F',
                borderColor: selected ? 'primary.main' : '#E6E9ED',
                ...(!selected && {
                  '[data-gmp-theme="grey"] &': { color: '#D5DEE5', borderColor: '#B8C5CE' },
                }),
                '& .MuiChip-label': {
                  px: '12px',
                  py: '2px',
                  lineHeight: '21px',
                },
                '&:hover': {
                  bgcolor: selected ? 'primary.dark' : 'rgba(0,0,0,0.04)',
                },
              }}
            />
          );
        })}
      </Stack>
    </Paper>
  );
}
