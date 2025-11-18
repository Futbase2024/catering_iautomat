import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  Typography,
  Box,
  Divider,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  People,
  Event,
  Restaurant,
  Inventory,
  Kitchen,
  LocalShipping,
  Analytics,
  ExpandLess,
  ExpandMore,
} from '@mui/icons-material';

const drawerWidth = 280;

const menuItems = [
  { title: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
  {
    title: 'CRM',
    icon: <People />,
    children: [
      { title: 'Clientes', path: '/crm/clients' },
      { title: 'Contactos', path: '/crm/contacts' },
    ],
  },
  {
    title: 'Eventos',
    icon: <Event />,
    children: [
      { title: 'Calendario', path: '/events/calendar' },
      { title: 'Lista', path: '/events/list' },
      { title: 'Espacios', path: '/events/venues' },
    ],
  },
  {
    title: 'Menús',
    icon: <Restaurant />,
    children: [
      { title: 'Platos', path: '/menus/dishes' },
      { title: 'Menús', path: '/menus/menus' },
    ],
  },
  {
    title: 'Inventario',
    icon: <Inventory />,
    children: [
      { title: 'Ingredientes', path: '/inventory/ingredients' },
      { title: 'Stock', path: '/inventory/stock' },
    ],
  },
  {
    title: 'Cocina',
    icon: <Kitchen />,
    children: [
      { title: 'Producción', path: '/kitchen/production' },
      { title: 'Órdenes', path: '/kitchen/orders' },
    ],
  },
  {
    title: 'Logística',
    icon: <LocalShipping />,
    children: [
      { title: 'Equipamiento', path: '/logistics/equipment' },
      { title: 'Hojas de Carga', path: '/logistics/load-sheets' },
    ],
  },
  {
    title: 'Análisis',
    icon: <Analytics />,
    children: [
      { title: 'Reportes', path: '/analytics/reports' },
      { title: 'Costes', path: '/analytics/costs' },
    ],
  },
];

export const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [openMenus, setOpenMenus] = useState<{ [key: string]: boolean }>({});

  const handleClick = (title: string) => {
    setOpenMenus((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          backgroundColor: '#2C3E50',
          color: 'white',
        },
      }}
    >
      <Box sx={{ p: 3 }}>
        <Typography variant="h5" fontWeight="bold" color="white">
          🍽️ iAutomat
        </Typography>
        <Typography variant="caption" color="rgba(255,255,255,0.7)">
          ERP Catering
        </Typography>
      </Box>
      <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)' }} />
      <List>
        {menuItems.map((item) => (
          <div key={item.title}>
            {item.children ? (
              <>
                <ListItemButton onClick={() => handleClick(item.title)} sx={{ color: 'white' }}>
                  <ListItemIcon sx={{ color: 'white' }}>{item.icon}</ListItemIcon>
                  <ListItemText primary={item.title} />
                  {openMenus[item.title] ? <ExpandLess /> : <ExpandMore />}
                </ListItemButton>
                <Collapse in={openMenus[item.title]} timeout="auto" unmountOnExit>
                  <List component="div" disablePadding>
                    {item.children.map((child) => (
                      <ListItemButton
                        key={child.path}
                        sx={{ pl: 4, color: 'rgba(255,255,255,0.8)' }}
                        selected={location.pathname === child.path}
                        onClick={() => handleNavigation(child.path)}
                      >
                        <ListItemText primary={child.title} />
                      </ListItemButton>
                    ))}
                  </List>
                </Collapse>
              </>
            ) : (
              <ListItemButton
                sx={{ color: 'white' }}
                selected={location.pathname === item.path}
                onClick={() => item.path && handleNavigation(item.path)}
              >
                <ListItemIcon sx={{ color: 'white' }}>{item.icon}</ListItemIcon>
                <ListItemText primary={item.title} />
              </ListItemButton>
            )}
          </div>
        ))}
      </List>
    </Drawer>
  );
};
