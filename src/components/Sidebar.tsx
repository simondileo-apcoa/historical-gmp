import {
  Box,
  List,
  ListItem,
  IconButton,
} from '@mui/material';
import SupportAgentIcon from '@mui/icons-material/SupportAgentOutlined';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import { NavLink, useLocation } from 'react-router-dom';
import { ApcoaWordmark } from './ApcoaLogo';
import { tokens } from '../theme/theme';

const nav = [
  { key: 'customer-support', label: 'Customer Support', Icon: SupportAgentIcon },
];

const { sidebar } = tokens;

/**
 * Sidebar — replicated from adminui.dev.nucleus.valuespaces.io
 * Outer: 260px, gray #ECEDEE, flex column gap 8px, padding 10px 14px 10px 10px
 * Two sections:
 *   - Brand container (transparent, 236×64, holds APCOA SVG centered)
 *   - Nav card (white, border-radius 14px, border 1px #E0E3E6)
 */
export default function Sidebar() {
  const location = useLocation();
  return (
    <Box
      sx={{
        width: 260,
        minWidth: 260,
        bgcolor: sidebar.bg,
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        pt: '10px',
        pr: '14px',
        pb: '10px',
        pl: '10px',
        position: 'sticky',
        top: 0,
        height: '100vh',
      }}
    >
      {/* Brand — transparent container, 64px tall, centered logo */}
      <Box
        sx={{
          height: 64,
          flexShrink: 0,
          width: 236,
          bgcolor: sidebar.cardBg,
          border: `1px solid ${sidebar.cardBorder}`,
          borderRadius: '14px',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <ApcoaWordmark height={32} />
        <IconButton
          size="small"
          aria-label="Collapse sidebar"
          sx={{
            position: 'absolute',
            right: -15,
            top: '50%',
            transform: 'translateY(-50%)',
            bgcolor: sidebar.toggleBg,
            border: `1px solid ${sidebar.toggleBorder}`,
            color: sidebar.toggleColor,
            width: 28,
            height: 28,
            boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
            '&:hover': { bgcolor: '#F5F5F5' },
          }}
        >
          <ChevronLeftIcon sx={{ fontSize: 14 }} />
        </IconButton>
      </Box>


      {/* Nav card — only visible white card */}
      <Box
        sx={{
          flex: 1,
          minHeight: 0,
          width: 236,
          bgcolor: sidebar.cardBg,
          border: `1px solid ${sidebar.cardBorder}`,
          borderRadius: '14px',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Box sx={{ py: '8px', overflowY: 'auto', flex: 1 }}>
          <List sx={{ p: 0 }}>
            {nav.map(({ key, label, Icon }) => {
              const active = location.pathname.startsWith(`/${key}`);
              return (
                <ListItem key={key} disablePadding sx={{ p: 0 }}>
                  <Box
                    component={NavLink}
                    to={`/${key}`}
                    sx={{
                      position: 'relative',
                      display: 'flex',
                      width: '100%',
                      minHeight: 46,
                      boxSizing: 'border-box',
                      alignItems: 'center',
                      textDecoration: 'none',
                      margin: '2px 6px 0',
                      padding: '10px 12px',
                      borderRadius: '10px',
                      bgcolor: active ? sidebar.itemSelectedBg : 'transparent',
                      color: active ? sidebar.itemInactiveColor : sidebar.itemInactiveColor,
                      fontSize: 16,
                      fontWeight: 400,
                      fontFamily: `'Roboto Condensed', Roboto, 'Helvetica Neue', Arial, sans-serif`,
                      transition: 'background-color 0.15s',
                      '&:hover': {
                        bgcolor: active ? sidebar.itemSelectedHoverBg : sidebar.itemHoverBg,
                      },
                      // Active left pill — pseudo ::before
                      ...(active && {
                        '&::before': {
                          content: '""',
                          position: 'absolute',
                          left: 0,
                          top: '50%',
                          transform: 'translateY(-50%)',
                          width: 3,
                          height: 28,
                          backgroundColor: sidebar.itemActiveColor,
                          borderRadius: '0 3px 3px 0',
                        },
                      }),
                    }}
                  >
                    <Icon
                      sx={{
                        fontSize: 22,
                        mr: '12px',
                        color: active ? sidebar.itemActiveColor : sidebar.itemInactiveColor,
                      }}
                    />
                    <Box
                      sx={{
                        fontSize: 15,
                        fontWeight: active ? 600 : 400,
                        color: active ? sidebar.itemActiveColor : sidebar.itemInactiveColor,
                        lineHeight: 1.35,
                      }}
                    >
                      {label}
                    </Box>
                  </Box>
                </ListItem>
              );
            })}
          </List>
        </Box>
      </Box>
    </Box>
  );
}
