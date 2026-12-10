import { useMemo, useState } from 'react';
import { Box, Button, Drawer, IconButton, Link, Stack, Tab, Tabs, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { DataGrid, GridFooterContainer, GridPagination, GridPreferencePanelsValue, useGridApiRef, type GridColDef } from '@mui/x-data-grid';
import GridToolbar from '../GridToolbar';
import { tokens } from '../../theme/theme';

type ReferenceRow = { id: string; [key: string]: string };

const paymentRows: ReferenceRow[] = [
  { id: 'visa-1', account: '426827******4847', method: 'Visa', state: 'Active', default: 'Yes', added: '15/10/2024, 16:26', expiration: '08 / 2039' },
  { id: 'paypal-1', account: '•••• •••• •••• 4242', method: 'Paypal', state: 'Active', default: 'No', added: '18/11/2026, 08:22', expiration: '—' },
  { id: 'paypal-2', account: '•••• •••• •••• 5555', method: 'Paypal', state: 'Active', default: 'No', added: '18/11/2026, 08:28', expiration: '—' },
];

const configs: Record<string, { rows: ReferenceRow[]; columns: GridColDef<ReferenceRow>[] }> = {
  subscriptions: {
    columns: benefitColumns(),
    rows: [
      { id: 'CF7923CD', claim: '5E992FDC', type: 'Contract', name: 'Galeria Wileńska Warszawa ul. Targowa 72', identifier: '8D3617D5', claimed: '07/12/2026, 09:05', valid: '06/01/2027, 23:59', vehicles: '7', maximum: '1', status: 'Active', renewal: 'No' },
      { id: '4E2BB9AE', claim: '8ACC1880', type: 'Contract', name: 'Pedestrian door German facility', identifier: '34072762', claimed: '04/11/2026, 13:41', valid: '04/12/2026, 23:59', vehicles: '5', maximum: '1', status: 'Expired', renewal: 'No' },
      { id: 'E1CAAC84', claim: '116064C7', type: 'Contract', name: 'Weekdays Monday 08:00 - Friday 18:00', identifier: '34072762', claimed: '28/10/2026, 09:23', valid: '28/11/2026, 09:23', vehicles: '10', maximum: 'Unlimited', status: 'Expired', renewal: 'No' },
      { id: '71C5A9D5', claim: '4D7F7180', type: 'Contract', name: 'Otto-von-Guericke-Straße 37', identifier: '8548C052', claimed: '03/08/2026, 12:42', valid: '05/08/2026, 23:59', vehicles: '1', maximum: '1', status: 'Expired', renewal: 'No' },
      { id: '642014FA', claim: '700292AE', type: 'Contract', name: 'Permit for 5 hrs', identifier: '8548C052', claimed: '20/07/2026, 13:22', valid: '20/07/2026, 18:22', vehicles: '1', maximum: 'Unlimited', status: 'Expired', renewal: 'No' },
    ],
  },
  benefits: {
    columns: benefitColumns(),
    rows: [
      { id: 'DBEDB8B4', claim: '08629A8E', type: 'FlexiPermit', name: 'Berlin airport flexi permit - 24h', identifier: '8D3617D5', claimed: '02/12/2026, 10:35', valid: '09/12/2026, 23:59', vehicles: '7', maximum: '10', status: 'Active', renewal: 'No' },
      { id: 'FFF7A867', claim: '1434573A', type: 'FlexiPermit', name: 'Flexi hours - Wöhlerstrasse - 10 minutes (validity-1day)', identifier: '8D3617D5', claimed: '25/11/2026, 12:13', valid: '26/11/2026, 23:59', vehicles: '1', maximum: '3', status: 'Expired', renewal: 'No' },
      { id: '97559358', claim: '152ED499', type: 'Generic', name: 'Ash Mall Parking Norway COOP Benefit', identifier: 'ADADSF', claimed: '26/10/2026, 00:23', valid: 'N/A', vehicles: '6', maximum: 'Unlimited', status: 'Active', renewal: 'No' },
      { id: '979DF241', claim: 'CC6EC836', type: 'Voucher', name: 'Enjoy invoice on all Austrian facilities', identifier: '', claimed: '19/10/2026, 11:58', valid: '28/10/2034, 13:28', vehicles: '8', maximum: 'Unlimited', status: 'Active', renewal: 'No' },
      { id: '6BA7BDFC', claim: 'B95248A0', type: 'Voucher', name: 'Test Benefit with clusters', identifier: '', claimed: '19/10/2026, 10:54', valid: '19/10/2027, 10:53', vehicles: '8', maximum: 'Unlimited', status: 'Active', renewal: 'No' },
    ],
  },
  paymentMethods: {
    rows: paymentRows,
    columns: [
      { field: 'account', headerName: 'Number/Account name', width: 300 },
      { field: 'method', headerName: 'Payment Method', width: 190 },
      { field: 'state', headerName: 'State', width: 150 },
      { field: 'default', headerName: 'Default', width: 140 },
      { field: 'added', headerName: 'Added on', width: 210 },
      { field: 'expiration', headerName: 'Expiration Date', width: 190 },
    ],
  },
  deviceDetails: {
    rows: [
      { id: 'A7DACAEB', deviceId: 'A7DACAEB', deviceModel: 'iPhone', operatingSystem: 'iOS', osVersion: '26.5', appVersion: '26.5.0', creationDate: '08/06/2026, 22:23', lastSeen: '08/06/2026, 22:23' },
      { id: 'B42E19AC', deviceId: 'B42E19AC', deviceModel: 'iPhone', operatingSystem: 'iOS', osVersion: '26.1', appVersion: '26.4.0', creationDate: '14/03/2026, 10:15', lastSeen: '02/12/2026, 09:30' },
      { id: 'C830A25F', deviceId: 'C830A25F', deviceModel: 'Pixel 8', operatingSystem: 'Android', osVersion: '16', appVersion: '26.3.0', creationDate: '21/01/2026, 14:20', lastSeen: '27/11/2026, 08:38' },
      { id: 'D591BC27', deviceId: 'D591BC27', deviceModel: 'Galaxy S24', operatingSystem: 'Android', osVersion: '15', appVersion: '26.2.0', creationDate: '15/10/2025, 11:42', lastSeen: '24/06/2026, 11:20' },
    ],
    columns: [
      { field: 'deviceId', headerName: 'Device ID', width: 220 },
      { field: 'deviceModel', headerName: 'Device Model', width: 220 },
      { field: 'operatingSystem', headerName: 'Operating System', width: 220 },
      { field: 'osVersion', headerName: 'OS Version', width: 170 },
      { field: 'appVersion', headerName: 'App Version', width: 170 },
      { field: 'creationDate', headerName: 'Creation Date', width: 210 },
      { field: 'lastSeen', headerName: 'Last Seen', width: 210 },
    ],
  },
  audits: {
    rows: [
      { id: 'C5556F85', operation: 'ParkingSession:EndSession', eventTime: '01/12/2026, 11:17', changedBy: 'simon.dileo@apcoa.eu', userType: 'Admin', userId: '8C72A913' },
      { id: 'D0C388CD', operation: 'ParkingSession:StartSession', eventTime: '01/12/2026, 11:17', changedBy: 'simon.dileo@apcoa.eu', userType: 'Admin', userId: '8C72A913' },
      { id: '6E7F8E57', operation: 'PaymentTransaction:RegisterPaymentEvent', eventTime: '27/11/2026, 09:39', changedBy: 'nucleus.payments', userType: 'Service', userId: '1D06444E' },
      { id: '24602BCF', operation: 'ParkingSession:EndExpiredSession', eventTime: '27/11/2026, 09:38', changedBy: 'nucleus.sessions', userType: 'Service', userId: '042630E2' },
      { id: 'AB7D6682', operation: 'ParkingSession:StartSession', eventTime: '27/11/2026, 08:39', changedBy: 'simon.dileo@apcoa.eu', userType: 'Admin', userId: '8C72A913' },
    ],
    columns: [
      { field: 'eventId', headerName: 'Event ID', width: 220 },
      { field: 'operation', headerName: 'Operation', width: 220 },
      { field: 'eventTime', headerName: 'Event Time', width: 220 },
      { field: 'changedBy', headerName: 'Changed By', width: 220 },
      { field: 'userType', headerName: 'User Type', width: 180 },
      { field: 'userId', headerName: 'User Id', width: 220 },
    ],
  },
};

function benefitColumns(): GridColDef<ReferenceRow>[] {
  return [['id', 'Benefit ID', 140], ['claim', 'Claim ID', 140], ['type', 'Type', 150], ['name', 'Name', 300], ['identifier', 'Unique Identifier', 180], ['claimed', 'Claimed On', 180], ['valid', 'Valid Till', 180], ['vehicles', 'Added Vehicles', 160], ['maximum', 'Maximum Allowed Vehicles', 210], ['status', 'Status', 130], ['renewal', 'Renewal', 120]].map(([field, headerName, width]) => ({ field: String(field), headerName: String(headerName), width: Number(width) }));
}

export default function ReferenceDataTab({ type, customerId }: { type: 'paymentMethods' | 'deviceDetails' | 'audits' | 'subscriptions' | 'benefits'; customerId: string }) {
  const [search, setSearch] = useState('');
  const apiRef = useGridApiRef();
  const [audit, setAudit] = useState<string | null>(null);
  const [payment, setPayment] = useState<ReferenceRow | null>(null);
  const [paymentAuditsOpen, setPaymentAuditsOpen] = useState(false);
  const [benefit, setBenefit] = useState<ReferenceRow | null>(null);
  const [benefitTab, setBenefitTab] = useState(0);
  const [tableAuditsOpen, setTableAuditsOpen] = useState(false);
  const config = configs[type];
  const rows = customerId !== 'F835482C' ? [] : config.rows;
  const filtered = useMemo(() => rows.filter((row) => Object.values(row).join(' ').toLowerCase().includes(search.toLowerCase())), [rows, search]);
  const tableAuditEvents = rows.map((row) => ({
    id: row.id,
    date: row.claimed,
    title: type === 'subscriptions' ? 'Subscription Claimed' : 'Beneficiaries Added',
    actor: type === 'benefits' ? 'Simon DiLeo' : 'nucleus.sessions',
    details: [
      ['Claim ID', row.claim],
      ...(type === 'subscriptions' ? [] : [['Benefit ID', row.id]]),
      ['Start', row.claimed],
      ['End', row.valid],
    ],
  }));

  return (
    <Box>
      <GridToolbar search={search} onSearchChange={setSearch} onColumns={() => apiRef.current.showPreferences(GridPreferencePanelsValue.columns)} showColumns={type !== 'audits'} showFilters={type !== 'audits' && type !== 'benefits' && type !== 'subscriptions'} onExportCsv={type === 'audits' || type === 'benefits' || type === 'subscriptions' ? () => apiRef.current.exportDataAsCsv() : undefined} onPrint={() => apiRef.current.exportDataAsPrint()} />
      <DataGrid
        apiRef={apiRef}
        rows={filtered}
        columns={config.columns.map((column) => ({ ...column, resizable: true, ...((type === 'benefits' || type === 'subscriptions') && ['id', 'claim', 'type'].includes(column.field) ? { renderCell: (p: { row: ReferenceRow }) => <Link component="button" underline="none" onClick={() => { setBenefit(p.row); setBenefitTab(0); }}>{p.row[column.field]}</Link> } : {}), ...(type === 'audits' && column.field === 'eventId' ? { renderCell: (p: { row: ReferenceRow }) => <Link component="button" underline="none" sx={{ fontWeight: "500 !important" }} onClick={() => setAudit(p.row.id)}>{p.row.id}</Link>, valueGetter: (_value: unknown, row: ReferenceRow) => row.id } : {}), ...(type === 'paymentMethods' && column.field === 'account' ? { renderCell: (p: { row: ReferenceRow }) => <Link component="button" underline="none" onClick={() => setPayment(p.row)}>{p.row.account}</Link> } : {}), ...(type === 'paymentMethods' && column.field === 'method' ? { renderCell: (p: { row: ReferenceRow }) => <Box sx={{ display: 'inline-block', border: '1px solid #e6e9ed', borderRadius: 1, px: 0.75, color: '#143b85', fontWeight: 700, fontStyle: 'italic', lineHeight: '25px' }}>{p.row.method === 'Visa' ? 'VISA' : <PayPalMark />}</Box> } : {}), ...(type === 'paymentMethods' && column.field === 'state' ? { renderCell: (p: { row: ReferenceRow }) => <Stack direction="row" alignItems="center" spacing={1} sx={{ height: '100%' }}><Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#78B51A' }} /><span>{p.row.state}</span></Stack> } : {}) }))}
        autoHeight
        disableColumnResize={false}
        disableRowSelectionOnClick
        {...(['paymentMethods', 'subscriptions', 'benefits'].includes(type) ? { slots: { footer: () => <GridFooterContainer><Button variant="contained" size="medium" sx={{ ml: 1, borderRadius: '4px', textTransform: 'uppercase', fontWeight: 600, boxShadow: 2 }} onClick={() => type === 'paymentMethods' ? setPaymentAuditsOpen(true) : setTableAuditsOpen(true)}>Audits</Button><Box sx={{ flex: 1 }} /><GridPagination /></GridFooterContainer> } } : {})}
        pageSizeOptions={[5, 10, 25]}
        initialState={{ pagination: { paginationModel: { pageSize: 5 } } }}
        sx={{
          border: 0,
          '& .MuiDataGrid-columnHeaders': type === 'audits' || type === 'deviceDetails' || type === 'benefits' || type === 'subscriptions' || type === 'paymentMethods'
            ? { bgcolor: '#fff', minHeight: '56px !important', maxHeight: '56px !important' }
            : { bgcolor: '#F5F5F5', fontSize: 13, color: 'text.secondary' },
          ...(type === 'audits' || type === 'deviceDetails' || type === 'benefits' || type === 'subscriptions' || type === 'paymentMethods' ? {
            '& .MuiDataGrid-columnHeader': { bgcolor: '#fff' },
            '& .MuiDataGrid-filler': { bgcolor: '#fff' },
            '& .MuiDataGrid-columnHeaderTitle': {
              fontFamily: 'Roboto Condensed',
              fontSize: 14,
              fontWeight: 500,
              color: '#001E46',
            },
          } : {}),
          '& .MuiDataGrid-columnSeparator': { visibility: 'visible', color: type === 'audits' || type === 'deviceDetails' || type === 'benefits' || type === 'subscriptions' || type === 'paymentMethods' ? '#FCFCFC' : '#B2BBC7', cursor: 'col-resize' },
          '& .MuiDataGrid-cell': { fontSize: 14, color: 'text.primary', borderColor: 'divider' },
          '& .MuiDataGrid-row:nth-of-type(even)': { bgcolor: 'rgba(245,245,245,.4)' },
        }}
      />
      <Drawer anchor="right" open={audit !== null} onClose={() => setAudit(null)} PaperProps={{ sx: { width: 768, maxWidth: '100vw', bgcolor: '#F5F5F5' } }}>
        <Stack direction="row" alignItems="center" sx={{ p: 2, bgcolor: 'white' }}><Typography variant="h5" sx={{ flex: 1 }}>Audit Details</Typography><IconButton aria-label="Close" onClick={() => setAudit(null)}><CloseIcon /></IconButton></Stack>
        <Box sx={{ p: 2 }}><Table size="small" sx={{ bgcolor: 'white' }}><TableHead><TableRow><TableCell>Updated Field</TableCell>{audit === 'C5556F85' || audit === '24602BCF' ? <TableCell>Old Value</TableCell> : null}<TableCell>Updated Value</TableCell></TableRow></TableHead><TableBody>{(auditDetails[audit ?? ''] ?? []).map(([field, oldValue, value]) => <TableRow key={field}><TableCell>{field}</TableCell>{audit === 'C5556F85' || audit === '24602BCF' ? <TableCell>{oldValue}</TableCell> : null}<TableCell>{value}</TableCell></TableRow>)}</TableBody></Table></Box>
      </Drawer>
      <Drawer anchor="right" open={payment !== null} onClose={() => setPayment(null)} PaperProps={{ sx: { width: 640, maxWidth: '100vw', bgcolor: '#F5F5F5' } }}>
        <Stack direction="row" alignItems="center" sx={{ px: 2, py: 1.5, bgcolor: 'white' }}><Typography variant="h5" sx={{ flex: 1 }}>Audit History</Typography><IconButton aria-label="Close" onClick={() => setPayment(null)}><CloseIcon /></IconButton></Stack>
        {payment && <><Stack direction="row" alignItems="center" sx={{ px: 2, pb: 2, bgcolor: 'white' }}><Box sx={{ bgcolor: '#F5F5F5', borderRadius: 1, p: 1, fontSize: 14 }}><Box component="span" sx={{ color: '#143b85', fontWeight: 700, fontStyle: 'italic', mr: 1 }}>{payment.method === 'Visa' ? 'VISA' : <PayPalMark />}</Box>{payment.account}</Box><Typography variant="caption" sx={{ ml: 'auto', color: 'text.secondary' }}>Showing 8 of 8</Typography></Stack><Box sx={{ flex: 1, overflow: 'auto', px: 4, pt: 4 }}>{Array.from({ length: 8 }, (_, i) => <Stack key={i} direction="row" alignItems="stretch" sx={{ mb: 4 }}><Stack justifyContent="center" alignItems="flex-end" sx={{ width: 140, flexShrink: 0 }}><Typography sx={{ textAlign: 'right', fontSize: 14, color: 'text.secondary' }}>{payment.added}<br />Simon DiLeo</Typography></Stack><Stack alignItems="center" justifyContent="center" sx={{ width: 100, flexShrink: 0, position: 'relative' }}><Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#ccc' }} />{i < 7 && <Box sx={{ width: 2, height: 32, position: 'absolute', top: '100%', bgcolor: '#ccc' }} />}</Stack><Box sx={{ flex: 1, bgcolor: 'white', p: 2, borderRadius: 1 }}><Typography sx={{ fontSize: 14 }}>{i === 7 ? 'Payment Method Added' : 'Payment Method Set Default'}</Typography></Box></Stack>)}</Box></>}
      </Drawer>
      <Drawer anchor="right" open={paymentAuditsOpen} onClose={() => setPaymentAuditsOpen(false)} PaperProps={{ sx: { width: 640, maxWidth: '100vw', bgcolor: '#F5F5F5' } }}>
        <Stack direction="row" alignItems="center" sx={{ px: 2, py: 1.5, bgcolor: 'white' }}><Typography variant="h5" sx={{ flex: 1 }}>Audit History</Typography><IconButton aria-label="Close" onClick={() => setPaymentAuditsOpen(false)}><CloseIcon /></IconButton></Stack>
        <Box sx={{ bgcolor: 'white', px: 2, pb: 2, textAlign: 'right' }}><Typography variant="caption">Showing {customerId === 'F835482C' ? '2 of 2' : '0 of 0'}</Typography></Box>
        {customerId === 'F835482C' && [...paymentRows].filter(row => row.method === 'Paypal').reverse().map(row => <Stack key={row.id} direction="row" spacing={2} sx={{ px: 3, pt: 4, alignItems: 'center' }}><Typography sx={{ width: 150, textAlign: 'right', fontSize: 14, color: 'text.secondary' }}>{row.added}<br />Simon DiLeo</Typography><Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#ccc' }} /><Box sx={{ flex: 1, bgcolor: 'white', p: 2, borderRadius: 1 }}><Typography variant="body2">Payment Method Added</Typography><Stack direction="row" alignItems="center"><PayPalMark /><Typography variant="body2">{row.account}</Typography></Stack></Box></Stack>)}
      </Drawer>
      <Drawer anchor="right" open={tableAuditsOpen} onClose={() => setTableAuditsOpen(false)} PaperProps={{ sx: { width: 640, maxWidth: '100vw', bgcolor: '#F4F4F4' } }}>
        <Stack direction="row" alignItems="center" sx={{ px: 2, py: 1.5, bgcolor: 'white' }}>
          <Typography variant="h5" sx={{ flex: 1 }}>Audit History</Typography>
          <IconButton aria-label="Close" onClick={() => setTableAuditsOpen(false)}><CloseIcon /></IconButton>
        </Stack>
        <Box sx={{ bgcolor: 'white', px: 2, pb: 2, textAlign: 'right' }}>
          <Typography variant="caption">Showing {tableAuditEvents.length} of {tableAuditEvents.length}</Typography>
        </Box>
        <Box sx={{ flex: 1, overflow: 'auto', px: 4, pt: 4 }}>
          {tableAuditEvents.map((event, index) => (
            <Stack key={event.id} direction="row" spacing={0} alignItems="stretch" sx={{ mb: 4 }}>
              <Stack justifyContent="center" alignItems="flex-end" sx={{ width: 140, flexShrink: 0 }}>
                <Typography sx={{ textAlign: 'right', color: 'text.secondary', fontSize: 14 }}>{event.date}<br />{event.actor}</Typography>
              </Stack>
              <Stack alignItems="center" sx={{ width: 100, flexShrink: 0, justifyContent: 'center', position: 'relative' }}>
                <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#ccc' }} />
                {index < tableAuditEvents.length - 1 && <Box sx={{ width: 2, height: 34, position: 'absolute', top: '100%', bgcolor: '#D5D5D5' }} />}
              </Stack>
              <Box sx={{ flex: 1, bgcolor: 'white', p: 2, borderRadius: 1 }}>
                <Typography sx={{ fontSize: 14, fontWeight: 500 }}>{event.title}</Typography>
                {type === 'benefits' ? <Box sx={{ mt: 0.75 }}><PlateMark text={['B Y 891', 'B OP 567', 'TE ST 123', 'BYU765', 'I99881J'][index % 5]} /></Box> : event.details.map(([label, value]) => <Typography key={label} sx={{ mt: 0.75, fontSize: 14, color: 'text.secondary' }}>{label}: {value}</Typography>)}
              </Box>
            </Stack>
          ))}
        </Box>
      </Drawer>
      <Drawer anchor="right" open={benefit !== null} onClose={() => setBenefit(null)} PaperProps={{ sx: { width: 640, maxWidth: '100vw', bgcolor: tokens.layout.appBg } }}>
        <Stack direction="row" alignItems="center" sx={{ p: 2, bgcolor: 'white' }}><Typography variant="h5" sx={{ flex: 1 }}>{type === 'subscriptions' ? 'Subscription Details' : 'Benefit Details'}</Typography><IconButton aria-label="Close" onClick={() => setBenefit(null)}><CloseIcon /></IconButton></Stack>
        <Tabs value={benefitTab} onChange={(_, value) => setBenefitTab(value)} variant="fullWidth" sx={{ bgcolor: '#f5f5f5', minHeight: 48, borderBottom: '1px solid', borderColor: 'divider', '& .MuiTab-root': { fontSize: 16, fontWeight: 400, textTransform: 'uppercase', minHeight: 48, color: 'text.secondary', '&.Mui-selected': { color: 'primary.main' }, '&.Mui-focusVisible': { bgcolor: 'transparent' } }, '& .MuiTabs-indicator': { height: 2 } }}><Tab label="Details" /><Tab label="Audit History" /></Tabs>
        {benefit && <Box sx={{ p: 2, overflow: 'auto', flex: 1, bgcolor: '#f5f5f5' }}>{benefitTab === 0 ? <><Box className="gmp-drawer-panel" sx={{ bgcolor: 'white', p: 2, borderRadius: type === 'subscriptions' ? '8px 8px 0 0' : 1, display: 'flex', justifyContent: 'space-between', fontSize: 16 }}><span>Claim ID</span><span>{benefit.id === 'DBEDB8B4' ? '08629a8e-78a3-497e-90fc-d738de5fcdeb' : benefit.claim}</span></Box>{type === 'subscriptions' && <Box className="gmp-drawer-panel" sx={{ bgcolor: 'white', px: 2, pb: 2, borderRadius: '0 0 8px 8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><span>Subscription Status</span><Box sx={{ border: '1px solid #ccc', borderRadius: 4, px: 1.5, py: 0.25, display: 'flex', alignItems: 'center', gap: 1 }}><Box sx={{ width: 9, height: 9, borderRadius: '50%', bgcolor: benefit.status === 'Active' ? '#78b51a' : '#bbb' }} />{benefit.status}</Box></Box>}<Typography sx={{ my: 2 }}>Vehicles ({benefit.vehicles})</Typography>{benefit.id === 'DBEDB8B4' ? <><Box className="gmp-drawer-panel" sx={{ maxHeight: 290, overflow: 'auto', bgcolor: 'white', borderRadius: 1 }}><Table><TableHead><TableRow><TableCell>Vehicle License Plate Number</TableCell><TableCell align="right">Added On Date</TableCell></TableRow></TableHead><TableBody>{['DEN111','K JH 1234','P ED 111','HGD123','ANPR111','MBV111','TEST123'].map(plate => <TableRow key={plate}><TableCell><PlateMark text={plate} /></TableCell><TableCell align="right">02/12/2026, 10:35</TableCell></TableRow>)}</TableBody></Table></Box><Typography sx={{ my: 2 }}>Quota</Typography><Stack direction="row" spacing={1}><Box sx={{ flex: 1, p: 2, border: '1px solid #2C66CC', borderRadius: 2, bgcolor: '#F3FAFC', color: '#2C66CC' }}>Used Quota<Typography variant="h5">0 Minutes</Typography></Box><Box sx={{ flex: 1, p: 2, border: '1px solid #78B51A', borderRadius: 2, bgcolor: '#F1F6EA', color: '#258443' }}>Max Quota<Typography variant="h5">1440 Minutes</Typography></Box></Stack><Typography sx={{ my: 2 }}>Discount</Typography><Box className="gmp-drawer-panel" sx={{ bgcolor: 'white', p: 2, borderRadius: 2 }}>Berlin Airport P1 BER</Box></> : type === 'subscriptions' ? <><Box className="gmp-drawer-panel" sx={{ maxHeight: 290, overflow: 'auto', bgcolor: 'white', '& .MuiTableCell-root': { borderBottom: '1px solid #e6e9ed' } }}><Table><TableHead><TableRow><TableCell>Vehicle License Plate Number</TableCell><TableCell align="right">Added On Date</TableCell></TableRow></TableHead><TableBody>{Array.from({ length: Number(benefit.vehicles) }, (_, i) => <TableRow key={i}><TableCell><PlateMark text={['B Y 891', 'B OP 567', 'TE ST 123', 'BYU765', 'I99881J', 'AB 1234', 'TEST123', 'DEMO 8', 'DEMO 9', 'DEMO 10'][i]} /></TableCell><TableCell align="right">{benefit.claimed}</TableCell></TableRow>)}</TableBody></Table></Box><Typography sx={{ my: 2 }}>Quota</Typography><Stack direction="row" spacing={1}>{['Used Quota', 'Max Quota'].map(label => <Box key={label} sx={{ flex: 1, p: 2, border: label === 'Used Quota' ? '1px solid #2C66CC' : '1px solid #78B51A', borderRadius: 2, bgcolor: label === 'Used Quota' ? '#F3FAFC' : '#F1F6EA', color: label === 'Used Quota' ? '#2C66CC' : '#258443' }}>{label}<Typography variant="h5">0 Minutes</Typography></Box>)}</Stack><Typography sx={{ my: 2 }}>Discount</Typography><Box className="gmp-drawer-panel" sx={{ bgcolor: 'white', p: 2, borderRadius: 2, fontWeight: 600 }}>{benefit.name}</Box></> : <Typography color="text.secondary">Vehicle details unavailable</Typography>}</> : type === 'subscriptions' ? <Box sx={{ pt: 1 }}>{Array.from({ length: 7 }, (_, i) => <Stack key={i} direction="row" sx={{ mb: 4, alignItems: 'stretch' }}><Stack justifyContent="center" alignItems="flex-end" sx={{ width: 140, flexShrink: 0 }}><Typography sx={{ textAlign: 'right', color: 'text.secondary', fontSize: 14 }}>{benefit.claimed}<br />nucleus.sessions</Typography></Stack><Stack alignItems="center" justifyContent="center" sx={{ width: 100, flexShrink: 0, position: 'relative' }}><Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#ccc' }} />{i < 6 && <Box sx={{ width: 2, height: 32, position: 'absolute', top: '100%', bgcolor: '#ccc' }} />}</Stack><Box className="gmp-drawer-panel" sx={{ flex: 1, bgcolor: 'white', p: 2, borderRadius: 1 }}><Typography sx={{ fontSize: 14 }}>{i === 0 && benefit.status === 'Expired' ? 'Claim Cancelled' : 'Subscription Renewed'}</Typography><Typography sx={{ mt: 1, color: 'text.secondary', fontSize: 14 }}>{i === 0 && benefit.status === 'Expired' ? 'Cancellation reason: User requested' : <>Start: {benefit.claimed}<br />End: {benefit.valid}</>}</Typography></Box></Stack>)}</Box> : <Box sx={{ pt: 2 }}>{['B Y 891', 'B OP 567', 'TE ST 123', 'BYU765', 'I99881J', 'AB 1234', 'TEST123'].map((plate, index, list) => <Stack key={plate} direction="row" sx={{ mb: 4, alignItems: 'stretch' }}><Stack justifyContent="center" alignItems="flex-end" sx={{ width: 140, flexShrink: 0 }}><Typography sx={{ textAlign: 'right', color: 'text.secondary', fontSize: 14 }}>{benefit.claimed}<br />Simon DiLeo</Typography></Stack><Stack alignItems="center" justifyContent="center" sx={{ width: 100, flexShrink: 0, position: 'relative' }}><Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#ccc' }} />{index < list.length - 1 && <Box sx={{ width: 2, height: 32, position: 'absolute', top: '100%', bgcolor: '#ccc' }} />}</Stack><Box className="gmp-drawer-panel" sx={{ flex: 1, bgcolor: 'white', p: 2, borderRadius: 1 }}><Typography>Beneficiaries Added</Typography><Box sx={{ mt: 0.75 }}><PlateMark text={plate} /></Box></Box></Stack>)}</Box>}</Box>}

      </Drawer>
    </Box>
  );
}

const auditDetails: Record<string, string[][]> = {
  C5556F85: [['Session.State','Active','Ended'],['Session.Start','01/12/2026, 11:17','01/12/2026, 11:17'],['Session.End','01/12/2026, 12:17','01/12/2026, 11:17']],
  D0C388CD: [['Session.State','','Active'],['Session.Start','','01/12/2026, 11:17'],['Session.End','','01/12/2026, 12:17']],
  '6E7F8E57': [['PaymentTransaction.Id','','fa222faa-77bd-4986-9a51-bca6dd3f7572'],['PaymentTransaction.LastState','','Failed'],['PaymentTransaction.FailureMessage','','Payment card network Visa is not accepted for this location'],['Amount','','4'],['Currency','','PLN'],['Session.Id','','e41ff451-a23c-4ac7-ab3d-512bea87b8e7'],['LicensePlate.Value','','B Y 891'],['Session.State','','Ended'],['Space.Id','','9f482da0-bb3f-47e8-a1b8-562c3dd8b04b']],
  '24602BCF': [['Session.State','Active','Ended'],['Session.Start','27/11/2026, 08:38','27/11/2026, 08:38'],['Session.End','27/11/2026, 09:38','27/11/2026, 09:38'],['LicensePlate.Value','B Y 891','B Y 891']],
  AB7D6682: [['Session.State','','Active'],['Session.Start','','27/11/2026, 08:38'],['Session.End','','27/11/2026, 09:38']],
};

function PayPalMark() {
  return <svg width="38" height="28" viewBox="0 0 38 28" role="img" aria-label="PayPal" style={{ verticalAlign: 'middle' }}><rect x=".5" y=".5" width="37" height="27" rx="3.5" fill="white" stroke="#F3F3F3" /><path d="M17.11 9.6c.04-.23.19-.42.39-.52.09-.04.19-.07.3-.07h4.38c.52 0 1 .04 1.44.11.13.02.25.04.37.07.12.03.24.06.35.09.06.02.11.03.17.05.22.07.42.16.6.26.22-1.4 0-2.35-.76-3.21-.83-.95-2.34-1.36-4.26-1.36H14.5c-.39 0-.73.29-.79.68l-2.33 14.75c-.05.29.18.55.47.55h3.45z" fill="#253B80"/><path d="M25.11 9.58c-.02.11-.04.22-.06.33-.74 3.78-3.26 5.09-6.48 5.09h-1.64c-.39 0-.72.28-.78.67l-1.08 6.83c-.04.26.16.49.42.49h2.91c.34 0 .63-.25.69-.59l.58-3.81c.05-.34.34-.59.69-.59h.43c2.82 0 5.03-1.14 5.67-4.45.27-1.38.13-2.54-.58-3.35-.22-.24-.49-.45-.77-.62z" fill="#179BD7"/><path d="M24.34 9.27c-.11-.03-.23-.06-.35-.09-.12-.03-.24-.05-.37-.07-.44-.07-.92-.1-1.44-.1H17.8c-.11 0-.21.02-.3.07-.2.1-.35.29-.39.52l-.96 6.07c.06-.39.39-.67.78-.67h1.64c3.22 0 5.74-1.31 6.48-5.09l.06-.33c-.19-.1-.39-.19-.61-.26z" fill="#222D65"/></svg>;
}

function PlateMark({ text }: { text: string }) {
  return <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', border: '1px solid #111', borderRadius: '3px', height: 24, overflow: 'hidden', bgcolor: 'white', color: '#111', fontSize: 12, fontWeight: 700 }}><Box component="span" sx={{ width: 16, alignSelf: 'stretch', bgcolor: '#173a9d' }} /><Box component="span" sx={{ px: 1 }}>{text}</Box></Box>;
}
