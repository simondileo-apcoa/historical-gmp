import { useState } from 'react';
import {
  Box,
  Drawer,
  Stack,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableRow,
  Tabs,
  Typography,
} from '@mui/material';
import type { LicensePlate } from '../data/mock';
import { tokens } from '../theme/theme';

const rowStyle = {
  p: 2,
  borderBottom: '1px solid',
  borderColor: 'divider',
  color: 'text.primary',
  fontSize: 16,
} as const;

function Rows({ entries }: { entries: Array<[string, string]> }) {
  return (
    <Table size="medium">
      <TableBody>
        {entries.map(([label, value]) => (
          <TableRow key={label}>
            <TableCell component="th" scope="row" sx={{ ...rowStyle, width: '45%', fontWeight: 300 }}>
              {label}
            </TableCell>
            <TableCell align="right" sx={{ ...rowStyle, fontWeight: 400 }}>
              {value}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default function LicensePlateDetailDrawer({
  plate,
  open,
  onClose,
}: {
  plate: LicensePlate | null;
  open: boolean;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<'details' | 'audit'>('details');

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{ sx: { width: 640, maxWidth: '100vw', bgcolor: tokens.layout.appBg } }}
    >
      {plate && (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ bgcolor: 'background.paper', px: 2, py: 2 }}>
            <Typography component="h5" sx={{ fontSize: '1.458rem', fontWeight: 500, lineHeight: 1.2, color: 'text.primary' }}>
              Vehicle Details
            </Typography>
            <Box aria-label={`${plate.country} license plate ${plate.plate}`} sx={{ ml: 'auto', display: 'flex', alignItems: 'stretch', height: 32, border: '2px solid #111', borderRadius: '4px', overflow: 'hidden', bgcolor: '#fff', color: '#111' }}>
              <Box sx={{ width: 20, bgcolor: '#123b9b', color: '#fff', textAlign: 'center', fontSize: 10, lineHeight: '12px', pt: '2px' }}>✦<br />{plate.country === 'Germany' ? 'D' : 'I'}</Box>
              <Typography sx={{ px: 1, alignSelf: 'center', fontSize: 16, fontWeight: 700, letterSpacing: 1 }}>{plate.plate}</Typography>
            </Box>
          </Stack>

          <Tabs
            value={tab}
            onChange={(_, value) => setTab(value)}
            sx={{
              bgcolor: tokens.layout.appBg,
              borderBottom: '1px solid',
              borderColor: 'divider',
              minHeight: 48,
              '& .MuiTab-root': { flex: 1, maxWidth: 'none', minHeight: 48, px: 2, py: 1, color: 'text.secondary', fontSize: 16, fontWeight: 400, textTransform: 'uppercase' },
              '& .Mui-selected': { color: 'primary.main' },
              '& .MuiTabs-indicator': { backgroundColor: 'primary.main', height: 2 },
            }}
          >
            <Tab label="Details" value="details" />
            <Tab label="Audit History" value="audit" />
          </Tabs>

          <Box sx={{ flex: 1, overflow: 'auto', p: 2, bgcolor: tokens.layout.appBg }}>
            {tab === 'details' ? (
              <>
                <Typography component="h6" sx={{ fontSize: 20, fontWeight: 500, color: 'text.primary', mb: 1.5 }}>
                  License Plate Details
                </Typography>
                <Box className="gmp-drawer-panel" sx={{ bgcolor: 'background.paper', borderRadius: '10px', overflow: 'hidden', '& .MuiTableCell-root': { fontSize: 16 } }}>
                  <Rows entries={[
                    ['License Plate ID', plate.id],
                    ['License Plate', plate.plate],
                    ['Nickname for License Plate', plate.nickname],
                    ['Country', plate.country],
                    ['State', plate.state],
                    ['Automatic Payment ANPR', plate.automaticPaymentAnpr],
                    ['Added on', plate.addedOn],
                    ...(plate.expirationDate ? [['Expiration Date', plate.expirationDate] as [string, string]] : []),
                    ['Temporary License Plate', plate.temporary],
                    ['Auto-pay Locked For Others', plate.autoPayLockedForOthers],
                  ]} />
                </Box>

                <Typography component="h6" sx={{ fontSize: 20, fontWeight: 500, lineHeight: 1.2, color: 'text.primary', mt: 2, mb: 1.5 }}>
                  Vehicle Details
                </Typography>
                <Box className="gmp-drawer-panel" sx={{ bgcolor: 'background.paper', borderRadius: '10px', overflow: 'hidden', '& .MuiTableCell-root': { fontSize: 16 } }}>
                  <Rows entries={[
                    ['Brand', plate.vehicle.brand],
                    ['Model', plate.vehicle.model],
                    ['Type', plate.vehicle.type],
                    ['Variant', plate.vehicle.variant],
                    ['Fuel', plate.vehicle.fuel],
                    ['Colour', plate.vehicle.colour],
                  ]} />
                </Box>
              </>
            ) : (
              <>
                <Typography component="h6" sx={{ fontSize: 20, fontWeight: 500, color: 'text.primary', mb: 1.5 }}>
                  License Plate Events
                </Typography>
                <Stack spacing={4}>
                  {plate.auditEvents.map((event, index) => {
                    const match = event.match(/^(\d{2}\/\d{2}\/\d{4}, \d{2}:\d{2}) (.*?) (License Plate .+?) (Updated|Deleted|Added)$/);
                    const date = match?.[1] ?? '';
                    const actor = match?.[2] ?? '';
                    const title = match?.[3] ?? event;
                    const status = match?.[4] ?? '';
                    return <Stack key={`${event}-${index}`} direction="row" alignItems="center" spacing={0}>
                      <Typography sx={{ width: 140, flexShrink: 0, textAlign: 'right', color: 'text.secondary', fontSize: 14, overflow: 'hidden', textOverflow: 'ellipsis' }}>{date}<br />{actor}</Typography>
                      <Box sx={{ width: 100, flexShrink: 0, display: 'flex', justifyContent: 'center', alignSelf: 'stretch', alignItems: 'center', position: 'relative' }}><Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#ccc' }} />{index < plate.auditEvents.length - 1 && <Box sx={{ position: 'absolute', top: 'calc(50% + 10px)', bottom: 'calc(-50% - 24px)', width: 2, bgcolor: '#ccc' }} />}</Box>
                      <Box className="gmp-drawer-panel" sx={{ flex: 1, bgcolor: 'background.paper', borderRadius: '10px', p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}><Typography sx={{ fontSize: 14 }}>{title}</Typography>{status && <Box sx={{ px: 1, borderRadius: 1, bgcolor: status === 'Deleted' ? '#fff1f1' : '#f2f5f8', color: status === 'Deleted' ? '#b40000' : 'text.secondary', fontSize: 14 }}>{status}</Box>}</Box>
                    </Stack>;
                  })}
                </Stack>
              </>
            )}
          </Box>
        </Box>
      )}
    </Drawer>
  );
}
