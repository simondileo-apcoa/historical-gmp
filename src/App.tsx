import { Box } from '@mui/material';
import { Routes, Route, Navigate } from 'react-router-dom';
import CustomerSupportPage, { CustomerSupportHeader } from './pages/CustomerSupportPage';
import type { AppThemeMode } from './theme/theme';

export default function App({ themeMode, onThemeChange }: { themeMode: AppThemeMode; onThemeChange: (mode: AppThemeMode) => void }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: 'background.default' }}>
      <CustomerSupportHeader themeMode={themeMode} onThemeChange={onThemeChange} />
      <Box
        component="main"
        data-gmp-theme={themeMode}
        sx={{
          flex: 1,
          minWidth: 0,
          width: 'calc(100% - 32px)',
          maxWidth: 1920,
          boxSizing: 'border-box',
          mx: 'auto',
          p: 2,
          ...(themeMode !== 'light' && {
            border: '1px solid #2C66CC',
            borderRadius: '16px',
            bgcolor: themeMode === 'grey' ? '#1D2932' : '#EAF0FA',
          }),
        }}
      >
        <Routes>
          <Route path="/" element={<Navigate to="/customer-support" replace />} />
          <Route path="/customer-support" element={<CustomerSupportPage themeMode={themeMode} />} />
        </Routes>
      </Box>
    </Box>
  );
}
