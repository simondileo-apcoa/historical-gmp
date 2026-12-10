import {
  Alert,
  Box,
  Drawer,
  IconButton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableRow,
  Tooltip,
  Typography,
} from '@mui/material';
import type { ReactNode } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import DownloadIcon from '@mui/icons-material/Download';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import type { Transaction } from '../data/mock';

const DRAWER_WIDTH = 640;

function DetailTable({ rows }: { rows: Array<[string, ReactNode]> }) {
  return (
    <Box sx={{ bgcolor: 'background.paper', borderRadius: '10px', p: 2 }}>
      <Table>
        <TableBody>
          {rows.map(([label, value], index) => (
            <TableRow key={`${label}-${index}`}>
              <TableCell
                component="th"
                scope="row"
                sx={{
                  width: '50%',
                  p: 2,
                  py: label === 'Payment Method' ? '19px' : 2,
                  color: 'text.secondary',
                  fontSize: 14,
                  fontWeight: 300,
                  borderBottom: index === rows.length - 1 ? 0 : '1px solid',
                  borderColor: 'divider',
                }}
              >
                {label}
              </TableCell>
              <TableCell
                align="right"
                sx={{
                  p: 2,
                  py: label === 'Payment Method' ? '19px' : 2,
                  color: 'text.primary',
                  fontSize: 14,
                  fontWeight: 400,
                  borderBottom: index === rows.length - 1 ? 0 : '1px solid',
                  borderColor: 'divider',
                }}
              >
                {value}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
}

export default function TransactionDetailDrawer({
  transaction,
  open,
  onClose,
}: {
  transaction: Transaction | null;
  open: boolean;
  onClose: () => void;
}) {
  if (!transaction) return null;

  const currency = (value: string) => value.split(' ')[0] || '—';
  const zero = `${currency(transaction.base)} 0.00`;
  const paymentMethod = (
    <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 2 }}>
      <Typography>5100</Typography>
      <Box aria-label="Mastercard" sx={{ width: 38, height: 28, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #E6E9ED', borderRadius: 1 }}>
        <Box sx={{ width: 15, height: 15, borderRadius: '50%', bgcolor: '#eb001b', mr: '-5px' }} />
        <Box sx={{ width: 15, height: 15, borderRadius: '50%', bgcolor: '#f79e1b', opacity: 0.9 }} />
      </Box>
    </Box>
  );

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: DRAWER_WIDTH,
          maxWidth: '100vw',
          bgcolor: '#F5F5F5',
          borderRadius: '12px 0 0 12px',
        },
      }}
    >
      <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ minHeight: 64, bgcolor: 'background.paper', px: 2, py: 1.5 }}
        >
          <Typography component="h5" sx={{ fontSize: 24, lineHeight: '29px', fontWeight: 500, color: 'text.primary' }}>
            Transaction Details
          </Typography>
          <IconButton onClick={onClose} aria-label="Close" sx={{ color: 'rgba(0,0,0,0.54)' }}>
            <CloseIcon />
          </IconButton>
        </Stack>

        <Box sx={{ flex: 1, overflow: 'auto', p: 2, bgcolor: '#F5F5F5' }}>
          <Stack direction="row" alignItems="center" sx={{ mb: 2.25 }}>
            <Typography component="h6" sx={{ flex: 1, fontSize: 20, lineHeight: 1.2, fontWeight: 500, color: 'text.primary' }}>Transaction Details {transaction.created}</Typography>
            <Tooltip title="Receipt unavailable"><span><IconButton disabled aria-label="Receipt unavailable"><ReceiptLongIcon sx={{ fontSize: '24px !important' }} /></IconButton></span></Tooltip>
            <Tooltip title="Receipt unavailable"><span><IconButton disabled aria-label="Download receipt unavailable" sx={{ '&.Mui-disabled': { color: '#2C66CC' } }}><DownloadIcon sx={{ fontSize: '24px !important' }} /></IconButton></span></Tooltip>
          </Stack>
          <DetailTable rows={[
            ['Transaction ID', transaction.id.slice(0, 8).toUpperCase()],
            ['Order ID', transaction.orderId ?? '—'],
            ['Invoice Number', transaction.invoiceNumber ?? '—'],
            ['Payment Status', transaction.status],
            ['Refund Status', transaction.refundStatus ?? '—'],
            ['Payment Method', paymentMethod],
          ]} />

          <Typography component="h6" sx={{ fontSize: 20, lineHeight: 1.2, fontWeight: 500, color: 'text.primary', mt: 2, mb: 2 }}>
            Payment Summary
          </Typography>
          <DetailTable rows={[
            ['Parking Cost', transaction.base],
            ['Including Vat', transaction.tax],
            ['Convenience Fee', transaction.fee],
            ['Including Vat', zero],
            ['Total Vat', transaction.tax],
            ['Total', transaction.total],
          ]} />
          <Alert severity="warning" sx={{ mt: 2 }}>Receipt delivery information is unavailable.</Alert>
        </Box>
      </Box>
    </Drawer>
  );
}
