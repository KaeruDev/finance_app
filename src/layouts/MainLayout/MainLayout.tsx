import { useState } from 'react';
import { Outlet } from 'react-router';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import { useSelector } from 'react-redux';
import { Header } from '../../components/Header';
import { Sidebar } from '../../components/Sidebar';
import type { AppStore } from '../../redux/store';
import {
  mainLayoutStyle,
  contentWrapperStyle,
  mainContentStyle,
  sidebarContainerStyle,
  mobileLayoutStyle,
  mobileContentStyle
} from './styles/MainLayout.styles';

const MainLayout = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  const user = useSelector((store: AppStore) => store.user);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  if (isMobile) {
    return (
      <Box sx={mobileLayoutStyle}>
        <Header 
          isMobile={isMobile}
          onMenuClick={toggleSidebar}
        />
        <Sidebar 
          isOpen={sidebarOpen}
          onClose={closeSidebar}
          isMobile={isMobile}
          user={user}
        />
        <Box sx={mobileContentStyle}>
          <Outlet />
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={mainLayoutStyle}>
      <Header userName={user.name} />
      <Box sx={contentWrapperStyle}>
        <Box sx={sidebarContainerStyle}>
          <Sidebar 
            isOpen={true}
            onClose={closeSidebar}
            isMobile={isMobile}
            user={user}
          />
        </Box>
        <Box sx={mainContentStyle}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default MainLayout;