import { useState } from 'react';
import { Alert, Avatar, Box, Button, IconButton, Menu, MenuItem, Stack, ToggleButton, ToggleButtonGroup, Tooltip, Typography } from '@mui/material';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import LanguageIcon from '@mui/icons-material/Language';
import LogoutIcon from '@mui/icons-material/Logout';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import type { AppThemeMode } from '../theme/theme';
import { ApcoaWordmark } from '../components/ApcoaLogo';
import SearchBar, { type IdType } from '../components/SearchBar';
import UserCard from '../components/UserCard';
import SessionsTab from '../components/tabs/SessionsTab';
import TransactionsTab from '../components/tabs/TransactionsTab';
import LicensePlatesTab from '../components/tabs/LicensePlatesTab';
import ReferenceDataTab from '../components/tabs/ReferenceDataTab';
import TimelineTab from '../components/tabs/TimelineTab';
import { mockCustomers, mockSessions, mockTransactions, mockLicensePlates } from '../data/mock';

export function CustomerSupportHeader({ themeMode, onThemeChange }: { themeMode: AppThemeMode; onThemeChange: (mode: AppThemeMode) => void }) {
  const [language, setLanguage] = useState('DE');
  const [languageAnchor, setLanguageAnchor] = useState<HTMLElement | null>(null);
  const [settingsAnchor, setSettingsAnchor] = useState<HTMLElement | null>(null);

  return (
    <Box sx={{ width: '100%', maxWidth: 1920, mx: 'auto', boxSizing: 'border-box', px: { xs: 2, md: themeMode === 'light' ? 4 : 6 }, pt: 2, pb: 1 }}>
      <Stack spacing={1}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1.5 }}>
          <Stack direction="row" alignItems="center" spacing={2} sx={{ minWidth: 0 }}>
            <ApcoaWordmark height={28} color={themeMode === 'grey' ? '#F1F4F7' : undefined} />
            <Typography variant="h5" sx={{ color: themeMode === 'grey' ? '#E1E8ED' : undefined }}>GMP Historical Lookup</Typography>
          </Stack>
          <Stack direction="row" alignItems="center" spacing={1} sx={{ ml: 'auto' }}>
          <Tooltip title="Language">
            <Button
              size="small"
              startIcon={<LanguageIcon />}
              aria-label="Language"
              aria-haspopup="menu"
              aria-expanded={Boolean(languageAnchor)}
              onClick={(event) => setLanguageAnchor(event.currentTarget)}
              sx={{ minWidth: 56, color: 'text.secondary', fontWeight: 600 }}
            >
              {language}
            </Button>
          </Tooltip>
          <Menu
            anchorEl={languageAnchor}
            open={Boolean(languageAnchor)}
            onClose={() => setLanguageAnchor(null)}
            MenuListProps={{ 'aria-label': 'Available languages' }}
          >
            {['DE', 'AT', 'IT', 'PL'].map((option) => (
              <MenuItem
                key={option}
                selected={language === option}
                onClick={() => {
                  setLanguage(option);
                  setLanguageAnchor(null);
                }}
              >
                {option}
              </MenuItem>
            ))}
          </Menu>
          <Tooltip title="Help">
            <IconButton aria-label="Help" size="small" sx={{ color: 'text.secondary' }}>
              <HelpOutlineIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Settings">
            <IconButton
              aria-label="Settings"
              aria-haspopup="menu"
              aria-expanded={Boolean(settingsAnchor)}
              onClick={(event) => setSettingsAnchor(event.currentTarget)}
              size="small"
              sx={{ color: 'text.secondary' }}
            >
              <SettingsOutlinedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Menu
            anchorEl={settingsAnchor}
            open={Boolean(settingsAnchor)}
            onClose={() => setSettingsAnchor(null)}
            MenuListProps={{ 'aria-label': 'Settings' }}
            PaperProps={{
              sx: {
                minWidth: 240,
                p: 0,
                bgcolor: 'background.paper',
                color: 'text.primary',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: '12px',
                boxShadow: '0 8px 24px rgba(0, 30, 70, 0.18)',
              },
            }}
          >
            <Box sx={{ px: 1.75, py: 1.5 }}>
              <Typography sx={{ mb: 1, fontSize: 12, fontWeight: 600, color: 'text.secondary' }}>Theme</Typography>
              <ToggleButtonGroup
                size="small"
                exclusive
                value={themeMode}
                onChange={(_, mode: AppThemeMode | null) => mode && onThemeChange(mode)}
                aria-label="Color theme"
                sx={{
                  width: '100%',
                  '& .MuiToggleButton-root': { flex: 1, px: 1.25, py: 0.5, fontSize: 12, textTransform: 'none' },
                  '& .Mui-selected': { color: 'primary.main', bgcolor: 'action.selected' },
                }}
              >
                <ToggleButton value="light" aria-label="Original theme">Original</ToggleButton>
                <ToggleButton value="blue" aria-label="Blue theme">Blue</ToggleButton>
                <ToggleButton value="grey" aria-label="Grey theme">Grey</ToggleButton>
              </ToggleButtonGroup>
            </Box>
          </Menu>
          <Stack
            direction="row"
            alignItems="center"
            spacing={1}
            sx={{ ml: 0.5, pl: 1.25, pr: 0.75, py: 0.5, bgcolor: 'background.paper', border: '1px solid #E0E3E6', borderRadius: '12px' }}
          >
            <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}>
              <PersonOutlineIcon fontSize="small" />
            </Avatar>
            <Box sx={{ minWidth: 0 }}>
              <Typography sx={{ fontSize: 12, fontWeight: 600, lineHeight: 1.3 }} noWrap> simon.dileo@apcoa.eu </Typography>
              <Typography sx={{ fontSize: 11, color: 'text.secondary', lineHeight: 1.3 }}>Super Admin</Typography>
            </Box>
            <Tooltip title="Sign out">
              <IconButton aria-label="Sign out" size="small" sx={{ color: 'text.secondary' }}>
                <LogoutIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Stack>
          </Stack>
        </Box>
        <Alert
          severity="info"
          sx={{
            alignSelf: 'flex-start',
            width: 'fit-content',
            maxWidth: 'min(720px, 100%)',
            boxSizing: 'border-box',
            py: 0,
            pr: 1,
            fontSize: 11,
            fontWeight: 600,
            borderRadius: '8px',
            '& .MuiAlert-icon.MuiAlert-icon': { mr: 0.75, py: 0.25 },
            '& .MuiAlert-icon svg': { fontSize: 17 },
            '& .MuiAlert-message': { py: 0.35 },
            ...(themeMode === 'blue' || themeMode === 'light'
              ? {
                  bgcolor: '#C9D9F1',
                  color: '#2C66CC',
                  border: '1px solid #2C66CC',
                  boxShadow: '0 0 0 1px rgba(44, 102, 204, 0.26), 0 2px 10px rgba(44, 102, 204, 0.14)',
                  '& .MuiAlert-icon': { color: '#2C66CC' },
                }
              : themeMode === 'grey'
              ? {
                  bgcolor: '#2A3943',
                  color: '#F1F4F7',
                  border: '1px solid #2C66CC',
                  boxShadow: '0 0 0 1px rgba(44, 102, 204, 0.18), 0 2px 10px rgba(0, 0, 0, 0.16)',
                  '& .MuiAlert-icon': { color: '#5A8FE3' },
                }
              : {
                  bgcolor: 'primary.main',
                  color: '#fff',
                  '& .MuiAlert-icon': { color: '#fff' },
                }),
          }}
        >
          Historical GMP lookup — read-only. Data available for 1 year after decommissioning (DE · AT · IT · PL).
        </Alert>
      </Stack>
    </Box>
  );
}

export default function CustomerSupportPage({ themeMode }: { themeMode: AppThemeMode }) {
  const [query, setQuery] = useState('f835482c-fb5c-4f0b-911c-76d31d3cb01e');
  const [idType, setIdType] = useState<IdType>('Customer name');
  const [expandedUsers, setExpandedUsers] = useState<string[]>(['F835482C']);
  const [tabsByCustomer, setTabsByCustomer] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(true);
  const requestedCustomer = new URLSearchParams(window.location.search).get('customer');

  return (
    <Stack spacing={2} sx={{ maxWidth: 1920, mx: 'auto', width: '100%' }}>
      <SearchBar
        value={query}
        onChange={setQuery}
        idType={idType}
        onIdTypeChange={setIdType}
        onSubmit={() => setShowResults(true)}
      />

      {showResults && (
        <>
          {mockCustomers.filter((customer) => !requestedCustomer || customer.customerId === requestedCustomer).map((customer) => {
            const expanded = expandedUsers.includes(customer.customerId);
            const tab = tabsByCustomer[customer.customerId] ?? 'sessions';
            return <Box key={customer.customerId} sx={{ mb: 2 }}>
              <UserCard customer={customer} tab={tab} onTabChange={(value) => setTabsByCustomer((tabs) => ({ ...tabs, [customer.customerId]: value }))} expanded={expanded} onToggle={() => setExpandedUsers((ids) => expanded ? ids.filter((id) => id !== customer.customerId) : [...ids, customer.customerId])}>
                {tab === 'sessions' && <SessionsTab rows={customer.customerId === 'F835482C' ? mockSessions : []} />}
                {tab === 'transactions' && <TransactionsTab rows={customer.customerId === 'F835482C' ? mockTransactions : []} sessions={customer.customerId === 'F835482C' ? mockSessions : []} />}
                {tab === 'plates' && <LicensePlatesTab rows={customer.customerId === 'F835482C' ? mockLicensePlates : []} />}
                {tab === 'paymentMethods' && <ReferenceDataTab type="paymentMethods" customerId={customer.customerId} />}
                {tab === 'subscriptions' && <ReferenceDataTab type="subscriptions" customerId={customer.customerId} />}
                {tab === 'benefits' && <ReferenceDataTab type="benefits" customerId={customer.customerId} />}
                {tab === 'deviceDetails' && <ReferenceDataTab type="deviceDetails" customerId={customer.customerId} />}
                {tab === 'audits' && <ReferenceDataTab type="audits" customerId={customer.customerId} />}
                {tab === 'timeline' && <TimelineTab customerId={customer.customerId} />}
              </UserCard>
            </Box>;
          })}
        </>
      )}
    </Stack>
  );
}
