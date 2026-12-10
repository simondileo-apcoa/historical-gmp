import React from 'react';
import ReactDOM from 'react-dom/client';
import { ThemeProvider, CssBaseline, GlobalStyles } from '@mui/material';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { getAppTheme, type AppThemeMode } from './theme/theme';

function AppRoot() {
  const [themeMode, setThemeMode] = React.useState<AppThemeMode>(() => {
    try {
      const saved = window.localStorage.getItem('historical-gmp-theme-mode');
      return saved === 'grey' || saved === 'light' || saved === 'blue' ? saved : 'blue';
    } catch {
      return 'blue';
    }
  });

  React.useEffect(() => {
    document.body.dataset.gmpTheme = themeMode;
  }, [themeMode]);

  const changeTheme = (mode: AppThemeMode) => {
    setThemeMode(mode);
    try {
      window.localStorage.setItem('historical-gmp-theme-mode', mode);
    } catch {
      // Theme selection still works for the current page when storage is unavailable.
    }
  };

  return (
    <ThemeProvider theme={getAppTheme(themeMode)}>
      <CssBaseline />
      <GlobalStyles styles={{
        '.MuiDrawer-paper, .MuiDrawer-paper *, .MuiDataGrid-root, .MuiDataGrid-root *, table, table *': { fontSize: '14px !important' },
        '.MuiDataGrid-columnHeader :is(.MuiIconButton-root, .MuiDataGrid-sortButton, .MuiDataGrid-menuIconButton):hover, .MuiDataGrid-columnHeader :is(.MuiIconButton-root, .MuiDataGrid-sortButton, .MuiDataGrid-menuIconButton).Mui-focusVisible': {
          backgroundColor: '#CFE0FA !important',
          color: '#2C66CC !important',
        },
        'body[data-gmp-theme="grey"] .MuiDrawer-paper .gmp-drawer-panel': {
          backgroundColor: 'rgba(255,255,255,0.10) !important',
          border: '1px solid #2C66CC !important',
          boxSizing: 'border-box',
        },
        '.MuiDrawer-paper': { borderTopLeftRadius: '12px !important', borderBottomLeftRadius: '12px !important' },
        '.MuiDrawer-paper .MuiTabs-root': { borderBottom: '1px solid #b8bec6 !important', marginLeft: '16px', marginRight: '16px', marginTop: '12px', marginBottom: '12px' },
        '.MuiDrawer-paper .MuiTabs-root, .MuiDrawer-paper .MuiTabs-scroller': { backgroundColor: 'transparent !important' },
        '.MuiDrawer-paper .MuiTab-root': { fontSize: '16px !important' },
        '.MuiDrawer-paper h6': { fontSize: '20px !important' },
        '.MuiDrawer-paper h5': { fontSize: '23.30px !important' },
        '.MuiDrawer-paper table tbody td, .MuiDrawer-paper table tbody th': { borderBottom: '1px solid #e6e9ed !important' },
        '.MuiDrawer-paper th[scope="row"]': { color: '#335A7F !important', fontWeight: '300 !important' },
        ...(themeMode !== 'light' ? {
          ':is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiPaper-root[data-expanded="true"]': {
            boxShadow: '0 0 0 1px rgba(44, 102, 204, 0.26), 0 2px 10px rgba(44, 102, 204, 0.14) !important',
          },
          ':is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiPaper-root:not(.MuiDrawer-paper)': {
            backgroundColor: '#F3F6FB !important',
            border: '1px solid #B8C8E1 !important',
          },
          ':is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiDrawer-paper': {
            backgroundColor: '#EAF0FA !important',
          },
          'body:is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiDrawer-paper > .MuiStack-root:first-child, body:is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiDrawer-paper > .MuiBox-root > .MuiStack-root:first-child': {
            background: '#2C66CC !important',
            color: '#FFFFFF !important',
          },
          'body:is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiDrawer-paper > .MuiStack-root:first-child > .MuiTypography-root, body:is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiDrawer-paper > .MuiBox-root > .MuiStack-root:first-child > .MuiTypography-root, body:is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiDrawer-paper > .MuiStack-root:first-child > .MuiIconButton-root, body:is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiDrawer-paper > .MuiBox-root > .MuiStack-root:first-child > .MuiIconButton-root': {
            color: '#FFFFFF !important',
          },
          ':is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiTabs-root > .MuiTabs-scroller': {
            backgroundColor: '#2C66CC !important',
          },
          ':is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiTab-root': {
            color: '#DCE6F5 !important',
          },
          ':is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiTab-root.Mui-selected': {
            color: '#FFFFFF !important',
            fontWeight: '600 !important',
            background: '#2C66CC !important',
          },
          ':is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiTabs-indicator': {
            backgroundColor: '#001E46 !important',
          },
          ':is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiDataGrid-root': {
            backgroundColor: '#F3F6FB !important',
            border: 'none !important',
          },
          ':is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiDataGrid-columnHeaders, :is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiDataGrid-columnHeader, :is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiDataGrid-filler': {
            backgroundColor: '#E4EBF7 !important',
            color: '#173A72 !important',
          },
          ':is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiDataGrid-columnHeaders': {
            borderBottom: 'none !important',
          },
          ':is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiDataGrid-columnHeaders, :is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiDataGrid-columnHeader': {
            minHeight: '48px !important',
            maxHeight: '48px !important',
          },
          ':is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiDataGrid-columnHeaderTitle': {
            color: '#173A72 !important',
            fontWeight: '600 !important',
            letterSpacing: 'normal',
            textTransform: 'none',
          },
          ':is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiDataGrid-columnSeparator': {
            color: 'rgba(255,255,255,0.28) !important',
          },
          ':is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiDataGrid-row:nth-of-type(odd)': {
            backgroundColor: '#E4EBF7 !important',
          },
          ':is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiDataGrid-row:nth-of-type(even)': {
            backgroundColor: '#D8E2F1 !important',
          },
          ':is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiDataGrid-row:hover': {
            backgroundColor: '#CFDDF2 !important',
          },
          ':is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiDataGrid-cell': {
            borderColor: '#C4D1E4 !important',
          },
          ':is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiDataGrid-footerContainer': {
            backgroundColor: 'transparent !important',
            border: 'none !important',
          },
          ':is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiDataGrid-toolbarContainer': {
            backgroundColor: '#D1DDF0 !important',
            borderBottom: '1px solid #AFC1DF !important',
          },
          ':is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiTableHead-root .MuiTableCell-root': {
            backgroundColor: '#E4EBF7 !important',
            color: '#173A72 !important',
            fontWeight: '600 !important',
            letterSpacing: 'normal',
            textTransform: 'none',
          },
          ':is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiTableBody-root .MuiTableRow-root:nth-of-type(odd)': {
            backgroundColor: '#E4EBF7 !important',
          },
          ':is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiTableBody-root .MuiTableRow-root:nth-of-type(even)': {
            backgroundColor: '#D8E2F1 !important',
          },
          ':is([data-gmp-theme="blue"], [data-gmp-theme="grey"]) .MuiTableCell-root': {
            borderColor: '#C4D1E4 !important',
          },
        } : {}),
        ...(themeMode === 'grey' ? {
          '[data-gmp-theme="grey"] .MuiPaper-root:not(.MuiDrawer-paper)': {
            backgroundColor: '#2D3E49 !important',
            border: '1px solid #526471 !important',
          },
          '[data-gmp-theme="grey"] .MuiDrawer-paper, body[data-gmp-theme="grey"] .MuiDrawer-paper': {
            backgroundColor: '#202D36 !important',
            color: '#F1F4F7 !important',
          },
          'body[data-gmp-theme="grey"] .MuiDrawer-paper .MuiPaper-root': {
            backgroundColor: '#2D3E49 !important',
            color: '#F1F4F7 !important',
          },
          'body[data-gmp-theme="grey"] .MuiDrawer-paper .MuiBox-root': {
            backgroundColor: '#2D3E49 !important',
            color: '#F1F4F7 !important',
          },
          'body[data-gmp-theme="grey"] .MuiDrawer-paper .MuiTypography-root, body[data-gmp-theme="grey"] .MuiDrawer-paper .MuiTableCell-root': {
            color: '#F1F4F7 !important',
          },
          'body[data-gmp-theme="grey"] .MuiDrawer-paper .MuiTableCell-root': {
            borderColor: '#526471 !important',
          },
          'body[data-gmp-theme="grey"] .MuiDrawer-paper .MuiLink-root': {
            color: '#A9C9FF !important',
          },
          'body[data-gmp-theme="grey"] .MuiDrawer-paper .MuiTableHead-root .MuiTableCell-root': {
            backgroundColor: '#3A4D59 !important',
            color: '#F6F8FA !important',
            fontWeight: '600 !important',
          },
          'body[data-gmp-theme="grey"] .MuiDrawer-paper .MuiTableBody-root .MuiTableRow-root:nth-of-type(odd)': {
            backgroundColor: '#2D3E49 !important',
          },
          'body[data-gmp-theme="grey"] .MuiDrawer-paper .MuiTableBody-root .MuiTableRow-root:nth-of-type(even)': {
            backgroundColor: '#25343E !important',
          },
          'body[data-gmp-theme="grey"] .MuiDrawer-paper > .MuiStack-root:first-child, body[data-gmp-theme="grey"] .MuiDrawer-paper > .MuiBox-root > .MuiStack-root:first-child': {
            background: '#2C66CC !important',
          },
          'body[data-gmp-theme="grey"] .MuiDrawer-paper > .MuiStack-root:first-child > .MuiTypography-root, body[data-gmp-theme="grey"] .MuiDrawer-paper > .MuiBox-root > .MuiStack-root:first-child > .MuiTypography-root, body[data-gmp-theme="grey"] .MuiDrawer-paper > .MuiStack-root:first-child > .MuiIconButton-root, body[data-gmp-theme="grey"] .MuiDrawer-paper > .MuiBox-root > .MuiStack-root:first-child > .MuiIconButton-root': {
            color: '#FFFFFF !important',
          },
          '[data-gmp-theme="grey"] .MuiDataGrid-root': {
            backgroundColor: '#26343E !important',
            color: '#F1F4F7 !important',
          },
          '[data-gmp-theme="grey"] .MuiDataGrid-columnHeaders, [data-gmp-theme="grey"] .MuiDataGrid-columnHeader, [data-gmp-theme="grey"] .MuiDataGrid-filler': {
            backgroundColor: '#2D404F !important',
            color: '#F6F8FA !important',
          },
          'body[data-gmp-theme="grey"] .MuiDataGrid-columnHeaders': {
            boxSizing: 'border-box',
            borderTop: '1px solid #2C66CC !important',
            borderBottom: 'none !important',
          },
          'body[data-gmp-theme="grey"] .MuiDataGrid-columnHeaders :is(.MuiDataGrid-columnHeaderRow, .MuiDataGrid-row--borderBottom)': {
            borderBottom: '1px solid rgb(44, 102, 204) !important',
          },
          'body[data-gmp-theme="grey"] .MuiDataGrid-columnHeader': {
            borderTop: 'none !important',
            borderBottom: 'none !important',
          },
          '[data-gmp-theme="grey"] .MuiDataGrid-columnHeaderTitle': {
            color: '#F1F4F7 !important',
          },
          '[data-gmp-theme="grey"] .MuiDataGrid-row:nth-of-type(odd)': {
            backgroundColor: '#2D404F !important',
          },
          '[data-gmp-theme="grey"] .MuiDataGrid-row:nth-of-type(even)': {
            backgroundColor: '#25343E !important',
          },
          '[data-gmp-theme="grey"] .MuiDataGrid-row:hover': {
            backgroundColor: '#3C5260 !important',
          },
          '[data-gmp-theme="grey"] .MuiDataGrid-cell': {
            color: '#F1F4F7 !important',
            borderColor: '#526471 !important',
          },
          'body[data-gmp-theme="grey"] .MuiDataGrid-virtualScrollerRenderZone .MuiDataGrid-row:first-child .MuiDataGrid-cell': {
            borderTop: 'none !important',
          },
          '[data-gmp-theme="grey"] .MuiDataGrid-footerContainer': {
            backgroundColor: 'transparent !important',
          },
          '[data-gmp-theme="grey"] .MuiDataGrid-footerContainer .MuiTablePagination-root, [data-gmp-theme="grey"] .MuiDataGrid-footerContainer .MuiTablePagination-toolbar': {
            backgroundColor: 'transparent !important',
          },
          '[data-gmp-theme="grey"] .MuiDataGrid-cell .MuiLink-root': {
            color: '#A9C9FF !important',
          },
          '[data-gmp-theme="grey"] .MuiDataGrid-toolbarContainer': {
            backgroundColor: '#202D36 !important',
            borderBottomColor: '#3E4F5B !important',
          },
          '[data-gmp-theme="grey"] .MuiDataGrid-toolbarContainer .MuiButton-root, [data-gmp-theme="grey"] .MuiDataGrid-toolbarContainer .MuiIconButton-root, [data-gmp-theme="grey"] .MuiDataGrid-footerContainer .MuiIconButton-root': {
            color: '#B8C5CE !important',
          },
          '[data-gmp-theme="grey"] .MuiTableHead-root .MuiTableCell-root': {
            backgroundColor: '#3A4D59 !important',
            color: '#F6F8FA !important',
          },
          '[data-gmp-theme="grey"] .MuiTableBody-root .MuiTableRow-root:nth-of-type(odd)': {
            backgroundColor: '#2D3E49 !important',
          },
          '[data-gmp-theme="grey"] .MuiTableBody-root .MuiTableRow-root:nth-of-type(even)': {
            backgroundColor: '#25343E !important',
          },
          '[data-gmp-theme="grey"] .MuiTableCell-root': {
            color: '#F1F4F7 !important',
            borderColor: '#526471 !important',
          },
          '[data-gmp-theme="grey"] .MuiTabs-root > .MuiTabs-scroller': {
            backgroundColor: '#26343E !important',
          },
          '[data-gmp-theme="grey"] .MuiTab-root': {
            color: '#B8C5CE !important',
          },
          '[data-gmp-theme="grey"] .MuiTab-root.Mui-selected': {
            color: '#FFFFFF !important',
            background: 'linear-gradient(to bottom, #2C66CC 0%, #1A4FA8 100%) !important',
          },
          '[data-gmp-theme="grey"] .MuiTabs-indicator': {
            backgroundColor: '#001E46 !important',
          },
        } : {}),
        ...(themeMode !== 'light' ? {
          'body[data-gmp-theme="blue"] .MuiDataGrid-cell a, body[data-gmp-theme="blue"] .MuiTableCell-root a, body[data-gmp-theme="blue"] .MuiTableCell-root .MuiLink-root, body[data-gmp-theme="grey"] .MuiDataGrid-cell a, body[data-gmp-theme="grey"] .MuiTableCell-root a, body[data-gmp-theme="grey"] .MuiTableCell-root .MuiLink-root': {
            color: 'rgb(44, 102, 204) !important',
            opacity: '1 !important',
            fontWeight: '700 !important',
          },
          'body[data-gmp-theme="blue"] .MuiDataGrid-cell .MuiLink-root, body[data-gmp-theme="grey"] .MuiDataGrid-cell .MuiLink-root': {
            color: 'rgb(44, 102, 204) !important',
            opacity: '1 !important',
            fontWeight: '700 !important',
          },
          'body[data-gmp-theme="blue"] .MuiDataGrid-cell :is(a, .MuiLink-root):is(:link, :visited, :hover, :focus, :focus-visible, :active), body[data-gmp-theme="blue"] .MuiTableCell-root :is(a, .MuiLink-root):is(:link, :visited, :hover, :focus, :focus-visible, :active), body[data-gmp-theme="grey"] .MuiDataGrid-cell :is(a, .MuiLink-root):is(:link, :visited, :hover, :focus, :focus-visible, :active), body[data-gmp-theme="grey"] .MuiTableCell-root :is(a, .MuiLink-root):is(:link, :visited, :hover, :focus, :focus-visible, :active)': {
            color: 'rgb(44, 102, 204) !important',
            opacity: '1 !important',
            fontWeight: '700 !important',
          },
          'body[data-gmp-theme="grey"] .MuiDataGrid-cell .MuiLink-root, body[data-gmp-theme="grey"] .MuiDataGrid-cell a, body[data-gmp-theme="grey"] .MuiTableCell-root .MuiLink-root, body[data-gmp-theme="grey"] .MuiTableCell-root a': {
            color: '#29B6F6 !important',
            textDecoration: 'underline !important',
            textUnderlineOffset: '2px',
          },
          '[data-gmp-theme="blue"] .MuiDataGrid-columnHeaders, [data-gmp-theme="blue"] .MuiDataGrid-columnHeader, [data-gmp-theme="blue"] .MuiDataGrid-filler': {
            backgroundColor: '#D8E2F1 !important',
          },
          'body[data-gmp-theme="blue"] .MuiDataGrid-columnHeaders': {
            boxSizing: 'border-box',
            borderTop: '1px solid rgb(44, 102, 204) !important',
            borderBottom: 'none !important',
          },
          'body[data-gmp-theme="blue"] .MuiDataGrid-columnHeaders :is(.MuiDataGrid-columnHeaderRow, .MuiDataGrid-row--borderBottom)': {
            borderBottom: '1px solid rgb(44, 102, 204) !important',
          },
          'body[data-gmp-theme="blue"] .MuiDataGrid-columnHeader': {
            borderTop: 'none !important',
            borderBottom: 'none !important',
          },
          'body[data-gmp-theme="blue"] .MuiDataGrid-virtualScrollerRenderZone .MuiDataGrid-row:first-child .MuiDataGrid-cell': {
            borderTop: 'none !important',
          },
          'body[data-gmp-theme="blue"] a, body[data-gmp-theme="blue"] .MuiLink-root': {
            color: '#2C66CC !important',
            opacity: '1 !important',
          },
          'body[data-gmp-theme="grey"] a, body[data-gmp-theme="grey"] .MuiLink-root': {
            color: '#29B6F6 !important',
            opacity: '1 !important',
            textDecoration: 'underline !important',
            textUnderlineOffset: '2px',
          },
          'body[data-gmp-theme="blue"] .MuiDrawer-paper .MuiTabs-scroller, body[data-gmp-theme="grey"] .MuiDrawer-paper .MuiTabs-scroller': {
            backgroundColor: 'transparent !important',
          },
          'body[data-gmp-theme="blue"] .MuiTabs-scroller, body[data-gmp-theme="grey"] .MuiTabs-scroller': {
            background: '#DCE6F5 !important',
            borderRadius: '6px',
          },
          'body[data-gmp-theme="blue"] .MuiTab-root, body[data-gmp-theme="grey"] .MuiTab-root': {
            color: themeMode === 'grey' ? '#C6D9F5 !important' : '#173A72 !important',
            background: 'transparent !important',
            textTransform: 'none !important',
            borderRadius: '6px',
          },
          'body[data-gmp-theme="blue"] .MuiTab-root.Mui-selected, body[data-gmp-theme="grey"] .MuiTab-root.Mui-selected': {
            color: '#FFFFFF !important',
            background: '#2C66CC !important',
          },
          'body[data-gmp-theme="blue"] .MuiTabs-indicator, body[data-gmp-theme="grey"] .MuiTabs-indicator': {
            display: 'none',
          },
          'body[data-gmp-theme="blue"] .MuiTabs-root > .MuiTabs-scroller': {
            backgroundColor: '#D8E2F1 !important',
          },
        } : {}),
      }} />
      <BrowserRouter>
        <App themeMode={themeMode} onThemeChange={changeTheme} />
      </BrowserRouter>
    </ThemeProvider>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AppRoot />
  </React.StrictMode>
);
