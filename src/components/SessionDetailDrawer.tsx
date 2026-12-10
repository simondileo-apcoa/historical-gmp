import {
  Box,
  Drawer,
  IconButton,
  Stack,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableRow,
  Tabs,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useState } from 'react';
import type { Session } from '../data/mock';
import { tokens } from '../theme/theme';

const DRAWER_WIDTH = 640;

/** Label/value row — matches reference: th left 14/400 #001E46, td right 14/400 #001E46,
 *  padding 16px, border-bottom 1px solid #E6E9ED */
function Row({ label, value }: { label: string; value: string }) {
  const cellSx = {
    fontSize: 14,
    fontWeight: 400,
    color: 'text.primary',
    p: 2,
    borderBottom: '1px solid',
    borderColor: 'divider',
    fontFamily: `'Roboto Condensed', Roboto, 'Helvetica Neue', Arial, sans-serif`,
  } as const;
  return (
    <TableRow>
      <TableCell component="th" scope="row" sx={{ ...cellSx, width: '45%' }}>
        {label}
      </TableCell>
      <TableCell align="right" sx={cellSx}>
        {value}
      </TableCell>
    </TableRow>
  );
}

export default function SessionDetailDrawer({
  session,
  open,
  onClose,
}: {
  session: Session | null;
  open: boolean;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<'session' | 'benefits' | 'whitelist'>('session');

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: DRAWER_WIDTH,
          maxWidth: '100vw',
          bgcolor: tokens.layout.appBg,
          borderRadius: 0,
          boxShadow:
            '0px 2px 1px -1px rgba(0,0,0,0.2), 0px 1px 1px 0px rgba(0,0,0,0.14), 0px 1px 3px 0px rgba(0,0,0,0.12)',
        },
      }}
    >
      {session && (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          {/* Header — white bg, padding 16px */}
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            sx={{ bgcolor: 'background.paper', px: 2, py: 2 }}
          >
            <Typography
              component="h5"
              sx={{
                fontSize: '1.458rem', // 23.33px
                fontWeight: 500,
                lineHeight: 1.2,
                color: 'text.primary',
              }}
            >
              Session Details
            </Typography>
            <IconButton
              onClick={onClose}
              aria-label="Close"
              sx={{ p: '5px', color: 'rgba(0,0,0,0.54)' }}
            >
              <CloseIcon />
            </IconButton>
          </Stack>

          {/* Tabs — 16px UPPERCASE, indicator 2px blue */}
          <Tabs
            value={tab}
            onChange={(_, v) => setTab(v)}
            sx={{
              bgcolor: tokens.layout.appBg,
              // Reference uses two full-width tabs on the gray drawer surface.
              // (header remains white above them)
              borderBottom: '1px solid',
              borderColor: 'divider',
              minHeight: 48,
              '& .MuiTab-root': {
                flex: 1,
                maxWidth: 'none',
                fontSize: 16,
                fontWeight: 400,
                textTransform: 'uppercase',
                minHeight: 48,
                px: 2,
                py: 1,
                color: 'text.secondary',
              },
              '& .Mui-selected': { color: 'primary.main' },
              '& .MuiTabs-indicator': {
                backgroundColor: 'primary.main',
                height: 2,
              },
            }}
          >
            <Tab label="Session" value="session" />
            <Tab label="Benefits" value="benefits" />
            <Tab label="Whitelist" value="whitelist" />
          </Tabs>

          {/* Body — p: 16px */}
          <Box
            sx={{
              flex: 1,
              overflow: 'auto',
              p: 2,
              bgcolor: tokens.layout.appBg,
            }}
          >
            {tab === 'session' && (
              <>
                <Box className="gmp-drawer-panel" sx={{ bgcolor: 'rgba(255,255,255,0.10)', border: '1px solid #2C66CC', boxSizing: 'border-box', borderRadius: '10px', p: 2, '& .MuiTableCell-root': { fontSize: 16 } }}>
                  <Table size="medium">
                    <TableBody>
                      <Row label="Session ID" value={session.id} />
                      <Row label="Location" value={session.location} />
                      <Row label="Tariff code" value={session.tariffCode} />
                      <Row label="Tariff type" value={session.tariffType} />
                      <Row label="Start" value={session.start} />
                      <Row label="End" value={session.end} />
                      <Row label="Duration" value={session.duration} />
                      <Row label="Ended By" value={session.endedBy} />
                      <Row label="Status" value={session.state} />
                      <Row label="License Plate" value={session.plate} />
                      <Row label="Payment Status" value={session.paymentStatus} />
                    </TableBody>
                  </Table>
                </Box>

                <Typography
                  component="h6"
                  sx={{
                    fontSize: 20,
                    fontWeight: 500,
                    lineHeight: 1.2,
                    color: 'text.primary',
                    mt: 2,
                    mb: 1.5,
                    px: 0,
                  }}
                >
                  Session Price Details
                </Typography>
                <Box className="gmp-drawer-panel" sx={{ bgcolor: 'background.paper', borderRadius: '10px', p: 2, '& .MuiTableCell-root': { fontSize: 16 } }}>
                  <Table size="medium">
                    <TableBody>
                      <Row label="Actual Parking Price" value={session.actualParkingPrice} />
                      <Row label="User Price" value={session.userPrice} />
                    </TableBody>
                  </Table>
                </Box>
              </>
            )}
            {tab === 'benefits' && (
              <>
                <Box className="gmp-drawer-panel" sx={{ bgcolor: 'background.paper', borderRadius: '10px', p: 2 }}><Table><TableBody>
                  <Row label="Validity Period" value="01/12/2026 - 31/12/2026" />
                  <Row label="Benefit Name" value="Sample parking benefit" />
                  <Row label="Claim Id" value="523809" />
                  <Row label="Claim Usage" value="0" />
                </TableBody></Table></Box>
                <Typography component="h6" sx={{ mt: 2, mb: 1.5, fontWeight: 500 }}>Session Price Details</Typography>
                <Box className="gmp-drawer-panel" sx={{ bgcolor: 'background.paper', borderRadius: '10px', p: 2 }}><Table><TableBody>
                  <Row label="Actual Parking Price" value={session.actualParkingPrice} />
                  <Row label="Discount percentage" value="0%" />
                  <Row label="Discount Amount" value="0.00" />
                  <Row label="User Price" value={session.userPrice} />
                </TableBody></Table></Box>
              </>
            )}
            {tab === 'whitelist' && (
              <Box className="gmp-drawer-panel" sx={{ bgcolor: 'background.paper', borderRadius: '10px', px: 4, py: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography>Whitelisted</Typography><Typography>No</Typography>
              </Box>
            )}
          </Box>
        </Box>
      )}
    </Drawer>
  );
}
