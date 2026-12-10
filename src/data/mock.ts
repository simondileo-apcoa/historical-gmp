export type Customer = {
  name: string;
  userType: string;
  customerId: string;
  status: 'Active' | 'Inactive';
  email: string;
  phone: string;
  registrationDate: string;
  lastUpdate: string;
};

export type Session = {
  id: string;
  location: string;
  tariffCode: string;
  tariffType: string;
  state: 'Billed' | 'Open' | 'Cancelled';
  paymentStatus: 'Completed' | 'Failed' | 'Pending';
  plate: string;
  start: string;
  end: string;
  endedBy: string;
  userPrice: string;
  actualParkingPrice: string;
  duration: string;
  consumedProduct: string;
  providerOperator: string;
};

export type Transaction = {
  id: string;
  claimId: string;
  location: string;
  tariff: string;
  status: string;
  product: string;
  base: string;
  fee: string;
  tax: string;
  total: string;
  created: string;
  settled: string;
  orderId?: string;
  invoiceNumber?: string;
  refundStatus?: string;
  paymentMethod?: 'UnknownPaymentMethodType';
};

export type LicensePlate = {
  id: string;
  plate: string;
  nickname: string;
  country: string;
  state: 'Active' | 'Deleted';
  automaticPaymentAnpr: 'Yes' | 'No';
  addedOn: string;
  expirationDate?: string;
  temporary: 'Yes' | 'No';
  autoPayLockedForOthers: 'Yes' | 'No';
  vehicle: { brand: string; model: string; type: string; variant: string; fuel: string; colour: string };
  auditEvents: string[];
};

const unavailableVehicle = { brand: 'Not Available', model: 'Not Available', type: 'Not Available', variant: 'Not Available', fuel: 'Not Available', colour: 'Not Available' };

export const mockLicensePlates: LicensePlate[] = [
  { id: '2F1D9A99', plate: 'B Y 891', nickname: 'simons perfect car', country: 'Germany', state: 'Active', automaticPaymentAnpr: 'Yes', addedOn: '15/10/2024, 17:31', temporary: 'No', autoPayLockedForOthers: 'No', vehicle: unavailableVehicle, auditEvents: ['23/07/2026, 11:08 Simon DiLeo License Plate Updated Updated', '04/06/2026, 12:52 simon.dileo@apcoa.eu License Plate Updated Updated', '04/06/2026, 12:52 simon.dileo@apcoa.eu License Plate Updated Updated'] },
  { id: '3070F2FF', plate: 'B OP 567', nickname: 'car', country: 'Germany', state: 'Active', automaticPaymentAnpr: 'Yes', addedOn: '15/10/2024, 16:24', temporary: 'No', autoPayLockedForOthers: 'No', vehicle: unavailableVehicle, auditEvents: [] },
  { id: 'FCE801B4', plate: 'TE ST 123', nickname: 'simons shiny car', country: 'Germany', state: 'Active', automaticPaymentAnpr: 'Yes', addedOn: '15/10/2024, 17:31', temporary: 'No', autoPayLockedForOthers: 'No', vehicle: unavailableVehicle, auditEvents: [] },
  { id: '6C37C5B6', plate: 'BYU765', nickname: 'test', country: 'Germany', state: 'Deleted', automaticPaymentAnpr: 'No', addedOn: '15/10/2024, 19:24', expirationDate: '15/10/2024, 19:25', temporary: 'Yes', autoPayLockedForOthers: 'No', vehicle: unavailableVehicle, auditEvents: [] },
  { id: '57B7FCB9', plate: 'I99881J', nickname: 'Bongiorno', country: 'Italy', state: 'Deleted', automaticPaymentAnpr: 'No', addedOn: '15/10/2024, 23:30', expirationDate: '15/10/2024, 23:31', temporary: 'Yes', autoPayLockedForOthers: 'No', vehicle: unavailableVehicle, auditEvents: [] },
  { id: '300AE300', plate: 'BP 2203 AA', nickname: 'Ferrari Testarossa', country: 'Italy', state: 'Active', automaticPaymentAnpr: 'No', addedOn: '20/05/2025, 11:14', temporary: 'No', autoPayLockedForOthers: 'No', vehicle: unavailableVehicle, auditEvents: [] },
  { id: '4EB543E8', plate: 'AA00BB', nickname: 'Ferrari', country: 'Italy', state: 'Active', automaticPaymentAnpr: 'No', addedOn: '20/05/2025, 11:15', temporary: 'No', autoPayLockedForOthers: 'No', vehicle: unavailableVehicle, auditEvents: [] },
  { id: '377225CC', plate: 'TE ST 234', nickname: 'Ferrari', country: 'Germany', state: 'Active', automaticPaymentAnpr: 'No', addedOn: '20/05/2025, 11:16', temporary: 'No', autoPayLockedForOthers: 'No', vehicle: unavailableVehicle, auditEvents: [] },
];

export const mockCustomer: Customer = {
  name: 'Simon DiLeo',
  userType: 'FLOW user',
  customerId: 'F835482C',
  status: 'Active',
  email: 'Simon.DiLeo@apcoa.eu',
  phone: '+491739008028',
  registrationDate: '20/05/2025, 11:02',
  lastUpdate: '03/12/2025, 12:19',
};

export const mockCustomers: Customer[] = [
  mockCustomer,
  { ...mockCustomer, name: 'Siddharth Kala', customerId: 'DEMO-1574', email: 'siddharth@example.test', phone: '+490000000000', registrationDate: '—', lastUpdate: '—' },
];

export const mockTransactions: Transaction[] = [
  {
    id: '9d4942e1-1de0-4426-be10-839682c07b1a', claimId: '7e9100c2-c8d7-4c93-98ed-c3348696fc4e',
    location: '"Morena" Gdańsk ul. Piekarnicza 26', tariff: '19571', status: 'N/A', product: 'Session',
    base: 'PLN 0.00', fee: 'PLN 0.00', tax: 'PLN 0.00', total: 'PLN 0.00', created: '01/12/2026, 11:17', settled: '-',
    orderId: 'SESPL-2612011017-9d4942', invoiceNumber: 'SESPL-2612011017-9d4942', refundStatus: 'N/A', paymentMethod: 'UnknownPaymentMethodType',
  },
  { id: 'fa222faa-77bd-4986-9a51-bca6dd3f7572', claimId: 'e41ff451-a23c-4ac7-ab3d-512bea87b8e7', location: '"Morena" Gdańsk ul. Piekarnicza 26', tariff: '19571', status: 'Failed', product: 'Session', base: 'PLN 3.25', fee: 'PLN 0.00', tax: 'PLN 0.75', total: 'PLN 4.00', created: '27/11/2026, 09:39', settled: '-' },
  { id: 'a61f8dba-e77a-43ec-8c00-6aaebd19628b', claimId: '485261d9-b617-4b2d-8832-2e6a52d1f3e3', location: 'Skogvegen 41', tariff: '6583', status: 'Failed', product: 'Session', base: 'NOK 26.40', fee: 'NOK 2.00', tax: 'NOK 6.60', total: 'NOK 35.00', created: '24/06/2026, 12:20', settled: '-' },
  { id: 'e73e5050-ed30-4b3c-aa66-ad82aa8397d6', claimId: '33564', location: '—', tariff: 'N/A', status: 'Failed', product: 'Subscription', base: 'SEK 60.00', fee: 'SEK 0.00', tax: 'SEK 15.00', total: 'SEK 75.00', created: '06/05/2026, 19:41', settled: '-' },
  { id: '1228579c-6a9b-47f6-951f-daae23efb9d6', claimId: '9dad2309-c7d4-4094-97d7-d34ffa896a74', location: '—', tariff: 'N/A', status: 'Completed', product: 'Session', base: 'NOK 48.00', fee: 'NOK 6.00', tax: 'NOK 12.00', total: 'NOK 66.00', created: '28/03/2025, 15:10', settled: '28/03/2025, 15:10' },
];

export const mockSessions: Session[] = [
  {
    id: '7E9100C2',
    location: '"Morena" Gdańsk ul. Piekarnicza 26',
    tariffCode: '19571',
    tariffType: '"Morena" Gdańsk ul. Piekarnicza 26',
    state: 'Billed',
    paymentStatus: 'Completed',
    plate: 'B Y 891',
    start: '01/12/2026, 11:17',
    end: '01/12/2026, 11:17',
    endedBy: 'Ended by Admin',
    userPrice: 'PLN 0.00',
    actualParkingPrice: 'PLN 0.00',
    duration: '10s',
    consumedProduct: 'Start & Stop',
    providerOperator: '-',
  },
  {
    id: 'E41FF451',
    location: '"Morena" Gdańsk ul. Piekarnicza 26',
    tariffCode: '19571',
    tariffType: '"Morena" Gdańsk ul. Piekarnicza 26',
    state: 'Billed',
    paymentStatus: 'Failed',
    plate: 'B Y 891',
    start: '27/11/2026, 08:38',
    end: '27/11/2026, 09:38',
    endedBy: 'Expired',
    userPrice: 'PLN 4.00',
    actualParkingPrice: 'PLN 4.00',
    duration: '1h',
    consumedProduct: 'Start & Stop',
    providerOperator: '-',
  },
  {
    id: '485261D9',
    location: 'Skogvegen 41',
    tariffCode: '6583',
    tariffType: 'Skogvegen 41',
    state: 'Billed',
    paymentStatus: 'Failed',
    plate: 'B Y 891',
    start: '24/06/2026, 11:20',
    end: '24/06/2026, 12:20',
    endedBy: 'Unknown',
    userPrice: 'NOK 35.00',
    actualParkingPrice: 'NOK 35.00',
    duration: '1h',
    consumedProduct: 'Start & Stop',
    providerOperator: '-',
  },
];
