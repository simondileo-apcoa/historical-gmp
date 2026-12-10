import {
  Box, Button, Drawer, Table, TableBody, TableCell, TableRow,
  Alert,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  Paper,
  Stack,
  Tab,
  Tabs,
  Typography,
  Tooltip,
} from '@mui/material';
import PersonIcon from '@mui/icons-material/PersonOutline';
import ContentCopyIcon from '@mui/icons-material/ContentCopyOutlined';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import SettingsIcon from '@mui/icons-material/Settings';
import BusinessIcon from '@mui/icons-material/Business';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { useState, type ReactNode } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import type { Customer } from '../data/mock';

function Field({ label, value, copyable, flex, divider = true }: { label: string; value: string; copyable?: boolean; flex: number; divider?: boolean }) {
  return (
    <Stack spacing={0} sx={{ minWidth: 0, flex: `${flex} 1 0`, px: 2, ...(divider && { borderRight: '1px solid', borderColor: 'divider' }) }}>
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>
      <Stack direction="row" spacing={0.5} alignItems="center" sx={{ '&:hover .copy-action, &:focus-within .copy-action': { opacity: 1 } }}>
        <Typography variant="body2" noWrap sx={{ fontWeight: 400, color: 'text.primary' }}>
          {value}
        </Typography>
        {copyable && (
          <Tooltip title="Copy to clipboard">
            <IconButton
              size="small"
              onClick={() => navigator.clipboard?.writeText(value)}
              className="copy-action" sx={{ p: 0.25, color: 'text.secondary', opacity: 0, transition: 'opacity 120ms ease' }}
            >
              <ContentCopyIcon sx={{ fontSize: 14 }} />
            </IconButton>
          </Tooltip>
        )}
      </Stack>
    </Stack>
  );
}

export default function UserCard({
  customer,
  tab,
  onTabChange,
  expanded,
  onToggle,
  children,
}: {
  customer: Customer;
  tab: string;
  onTabChange: (t: string) => void;
  expanded: boolean;
  onToggle: () => void;
  children?: ReactNode;
}) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [corporateBenefitsOpen, setCorporateBenefitsOpen] = useState(false);
  const customerUrl = `${window.location.origin}/customer-support?customer=${encodeURIComponent(customer.customerId)}`;
  const exportData = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(customer, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `customer-${customer.customerId}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return (
    <Paper data-expanded={expanded ? 'true' : 'false'} sx={{ overflow: 'hidden', borderRadius: '12px', '& .MuiDataGrid-cell .MuiLink-root': { color: 'primary.main', fontWeight: 600 }, '& .MuiDataGrid-footerContainer': { pb: 1 } }}>
      {/* Header row */}
      <Stack
        direction="row"
        spacing={2}
        alignItems="center"
        sx={{
          px: 2,
          py: 1.5,
          minHeight: 84,
          flexWrap: 'nowrap',
        }}
      >
        <Box sx={{ color: 'rgb(44, 102, 204)', 'body[data-gmp-theme="grey"] &': { color: '#29B6F6' }, flex: '0 0 24px', display: 'flex', justifyContent: 'center' }}><svg width="16" height="19" viewBox="0 0 16 19" fill="none" aria-hidden="true"><path d="M11 11C12.3261 11 13.5975 11.5272 14.5352 12.4648C15.4728 13.4025 16 14.6739 16 16V18C16 18.5523 15.5523 19 15 19C14.4477 19 14 18.5523 14 18V16C14 15.2044 13.6837 14.4415 13.1211 13.8789C12.5585 13.3163 11.7956 13 11 13H5C4.20435 13 3.44152 13.3163 2.87891 13.8789C2.3163 14.4415 2 15.2044 2 16V18C2 18.5523 1.55228 19 1 19C0.447715 19 0 18.5523 0 18V16C0 14.6739 0.527162 13.4025 1.46484 12.4648C2.40253 11.5272 3.67392 11 5 11H11Z" fill="currentColor"/><path d="M8 0C10.7614 0 13 2.23858 13 5C13 7.76142 10.7614 10 8 10C5.23858 10 3 7.76142 3 5C3 2.23858 5.23858 0 8 0ZM8 2C6.34315 2 5 3.34315 5 5C5 6.65685 6.34315 8 8 8C9.65685 8 11 6.65685 11 5C11 3.34315 9.65685 2 8 2Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor"/></svg></Box>
        <Stack direction="row" spacing={2} alignItems="center" sx={{ flex: 1, minWidth: 0 }}>
          <Stack spacing={0} sx={{ minWidth: 0, flex: '2 1 0', pl: 0, pr: 2, borderRight: '1px solid', borderColor: 'divider' }}>
            <Typography variant="caption" color="text.secondary">Name</Typography>
            <Button onClick={() => setDetailsOpen(true)} sx={{ p: 0, minWidth: 0, justifyContent: 'flex-start', fontSize: 14, fontWeight: 700, whiteSpace: 'nowrap', color: 'rgb(44, 102, 204)', 'body[data-gmp-theme="grey"] &': { color: '#29B6F6', textDecoration: 'underline', textUnderlineOffset: '2px' } }}>{customer.name}</Button>
          </Stack>
          <Field label="User Type" value={customer.userType} flex={1.3} />
          <Field label="CustomerId" value={customer.customerId} copyable flex={1.3} />
          <Stack spacing={0} sx={{ minWidth: 0, flex: '1.3 1 0', px: 2, borderRight: '1px solid', borderColor: 'divider' }}>
            <Typography variant="caption" color="text.secondary">Status</Typography>
            <Chip
              size="small"
              label={customer.status}
              sx={{
                alignSelf: 'flex-start',
                width: 'fit-content',
                height: 20,
                minHeight: 20,
                bgcolor: '#E6F7EC',
                color: '#097931',
                border: '1px solid rgba(120, 181, 26, 0.7)',
                borderRadius: 16,
                '& .MuiChip-label': {
                  px: '7px',
                  pt: '1px',
                  fontSize: '11.2px',
                  lineHeight: '11.2px',
                  fontWeight: 500,
                },
              }}
            />
          </Stack>
          <Field label="Email" value={customer.email} flex={2.7} />
          <Field label="Telephone" value={customer.phone} flex={2} divider={false} />
        </Stack>
        <Stack direction="row" spacing={0} sx={{ flexShrink: 0 }}>
          <IconButton size="small" aria-label="More customer actions" aria-haspopup="menu" aria-expanded={Boolean(menuAnchor)} onClick={(event) => setMenuAnchor(event.currentTarget)} sx={{ color: 'text.secondary' }}><MoreVertIcon /></IconButton>
          <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={() => setMenuAnchor(null)}>
            <MenuItem onClick={() => { setMenuAnchor(null); setDetailsOpen(true); }}><ListItemIcon><PersonIcon fontSize="small" /></ListItemIcon>Customer Details</MenuItem>
            <MenuItem onClick={() => { setMenuAnchor(null); setSettingsOpen(true); }}><ListItemIcon><SettingsIcon fontSize="small" /></ListItemIcon>View Settings</MenuItem>
            <MenuItem onClick={() => { setMenuAnchor(null); setCorporateBenefitsOpen(true); }}><ListItemIcon><BusinessIcon fontSize="small" /></ListItemIcon>Corporate Benefits</MenuItem>
            <MenuItem onClick={() => { setMenuAnchor(null); navigator.clipboard?.writeText(customerUrl); }}><ListItemIcon><ContentCopyIcon fontSize="small" /></ListItemIcon>Copy User Details URL</MenuItem>
            <MenuItem component="a" href={customerUrl} target="_blank" rel="noopener noreferrer" onClick={() => setMenuAnchor(null)}><ListItemIcon><OpenInNewIcon fontSize="small" /></ListItemIcon>Open in new tab</MenuItem>
          </Menu>
          <IconButton size="small" onClick={onToggle} aria-label={expanded ? "Collapse details" : "Expand details"} aria-expanded={expanded} sx={{ color: 'text.secondary', transform: expanded ? undefined : 'rotate(180deg)' }}>
            <ExpandLessIcon />
          </IconButton>
        </Stack>
      </Stack>

      {/* Tabs (view-only subset per ADMIN-3531) */}
      <Drawer anchor="right" open={corporateBenefitsOpen} onClose={() => setCorporateBenefitsOpen(false)} PaperProps={{ sx: { width: 640, maxWidth: '100vw', bgcolor: '#F5F5F5' } }}>
        <Stack direction="row" alignItems="center" sx={{ p: 2, bgcolor: 'white' }}><Typography variant="h5" sx={{ flex: 1 }}>Corporate Benefits</Typography><IconButton aria-label="Close" onClick={() => setCorporateBenefitsOpen(false)}><CloseIcon /></IconButton></Stack>
        <Box sx={{ p: 2 }}><Alert severity="warning" variant="filled" sx={{ bgcolor: '#FFA726', color: '#001E46', boxShadow: 2 }}>Corporate Benefits are not available for this user</Alert></Box>
      </Drawer>
      <Drawer anchor="right" open={settingsOpen} onClose={() => setSettingsOpen(false)} PaperProps={{ sx: { width: 640, maxWidth: '100vw', bgcolor: '#F5F5F5' } }}>
        <Stack direction="row" alignItems="center" sx={{ p: 2, bgcolor: 'white' }}><Typography variant="h5" sx={{ flex: 1 }}>User Settings</Typography><IconButton aria-label="Close" onClick={() => setSettingsOpen(false)}><CloseIcon /></IconButton></Stack>
        <Box sx={{ p: 2 }}><Typography variant="h6" sx={{ mb: 2 }}>Settings Configured by User</Typography><Box sx={{ bgcolor: 'white', borderRadius: 2, overflow: 'hidden' }}><Table><TableBody>{[['Expiry Notifications','Enabled'],['Parking Notifications','Enabled'],['EV Charging','Enabled'],['Product Updates and Benefits','Enabled'],['Offers and Updates','Enabled'],['App Language','English'],['Email my receipt','Disabled']].map(([label,value]) => <TableRow key={label}><TableCell>{label}</TableCell><TableCell align="right">{customer.customerId === 'F835482C' ? value : '—'}</TableCell></TableRow>)}</TableBody></Table></Box><Typography variant="h6" sx={{ my: 2 }}>Limits Configured by User</Typography><Box sx={{ bgcolor: 'white', borderRadius: 2 }}><Table><TableBody><TableRow><TableCell>ANPR Auto-Pay Limit</TableCell><TableCell align="right">N/A</TableCell></TableRow></TableBody></Table></Box></Box>
      </Drawer>
      <Drawer anchor="right" open={detailsOpen} onClose={() => setDetailsOpen(false)} PaperProps={{ sx: { width: 640, maxWidth: '100vw', bgcolor: '#F5F5F5' } }}>
        <Stack direction="row" alignItems="center" spacing={1.5} sx={{ p: 2, bgcolor: 'white' }}>
          <PersonIcon color="primary" />
          <Typography variant="h5" sx={{ flex: 1 }}>{customer.name}</Typography>
          <IconButton aria-label="Close" onClick={() => setDetailsOpen(false)}><CloseIcon /></IconButton>
        </Stack>
        <Box sx={{ flex: 1, p: 2 }}>
          <Box sx={{ bgcolor: 'white', borderRadius: 2, overflow: 'hidden' }}>
            <Table><TableBody>{[
              ['Name and Last Name', customer.name], ['CustomerId', customer.customerId],
              ['Status', customer.status], ['Email', customer.email], ['Telephone', customer.phone],
              ['Registration Date', customer.registrationDate], ['Last Update', customer.lastUpdate],
            ].map(([label, value]) => <TableRow key={label}>
              <TableCell sx={{ p: 2, color: 'text.primary', fontSize: 16, fontWeight: 300, borderBottom: '1px solid #E6E9ED' }}>{label}</TableCell>
              <TableCell align="right" sx={{ p: 2, fontSize: 16, borderBottom: '1px solid #E6E9ED' }}>{value}</TableCell>
            </TableRow>)}</TableBody></Table>
          </Box>
        </Box>
        <Box sx={{ p: 2 }}><Button fullWidth variant="contained" onClick={exportData}>EXPORT DATA</Button></Box>
      </Drawer>
      {expanded && <Tabs
        value={tab}
        onChange={(_, v) => onTabChange(v)}
        variant="scrollable"
        scrollButtons={false}
        sx={{
          borderTop: '1px solid',
          borderColor: 'divider',
          ml: '16px',
          mr: 2,
          pt: 2,
          minHeight: 64,
          '& .MuiTabs-scroller': { bgcolor: '#F5F5F5' },
          '& .MuiTab-root': {
            minWidth: 90,
            minHeight: 48,
            px: 2,
            py: 1.5,
            color: '#335A7F',
            fontSize: 16,
            fontWeight: 400,
            lineHeight: '20px',
            textTransform: 'uppercase',
            '&.Mui-selected': { color: 'primary.main' },
          },
          '& .MuiTabs-indicator': { height: 2 },
        }}
      >
        <Tab label="Sessions" value="sessions" />
        <Tab label="Transactions" value="transactions" />
        <Tab label="License Plates" value="plates" />
        <Tab label="Payment Methods" value="paymentMethods" />
        <Tab label="Subscriptions" value="subscriptions" />
        <Tab label="Benefits" value="benefits" />
        <Tab label="Device Details" value="deviceDetails" hidden sx={{ display: 'none !important' }} />
        <Tab label="Audits" value="audits" hidden sx={{ display: 'none !important' }} />
        <Tab label="Timeline" value="timeline" hidden sx={{ display: 'none !important' }} />
      </Tabs>}
      {expanded && <Box sx={{ px: 2 }}>{children}</Box>}
    </Paper>
  );
}
