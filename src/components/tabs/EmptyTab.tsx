import { Box, Typography } from '@mui/material';

export default function EmptyTab({ label }: { label: string }) {
  return (
    <Box sx={{ p: 6, textAlign: 'center' }}>
      <Typography variant="body2" color="text.secondary">
        {label} — view-only data will render here.
      </Typography>
    </Box>
  );
}
