# Historical GMP Lookup — UI scaffold

React + Vite + MUI scaffold for **ADMIN-3531** / epic NEXUS-124801.
Mirrors the layout of `adminui.dev.nucleus.valuespaces.io/customer-support`, trimmed to **view-only**: no `Start Session`, no `User actions`, no edit controls.

## Run

```bash
npm install
npm run dev
```

## Structure

```
src/
  theme/theme.ts          MUI theme matching reference palette
  components/
    Sidebar.tsx           Module nav + user footer
    SearchBar.tsx         Query + ID-type chips (view-only subset)
    UserCard.tsx          Customer header + tab strip
    GridToolbar.tsx       Refresh / columns / filters / local search
    tabs/SessionsTab.tsx  DataGrid with mocked session rows
    tabs/EmptyTab.tsx     Placeholder for other tabs
  data/mock.ts            Mock customer + sessions
  pages/CustomerSupportPage.tsx
```

## Scope markers vs reference
- ID chips limited to: License plate, Session ID, Transaction ID, Order ID, Receipt ID, Customer name, Email
- Tabs: Sessions · Transactions · License Plates (dropped: Subscriptions, Benefits, Payment Methods, Device Details, Audits, Timeline)
- Read-only banner, country scope badge (DE/AT/IT/PL)
- Removed: `Start Session`, `User actions`, refund/edit buttons, season tickets
- Kept: receipt download on Transactions

## Next
- Wire real GMP historical API
- Transaction detail view with receipt download
- Advanced search (date range) popover
- MSAL Microsoft SSO
