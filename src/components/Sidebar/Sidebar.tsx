import { useLocation, useNavigate } from 'react-router';
import { 
  Box, 
  Avatar, 
  Typography, 
  List, 
  ListItem, 
  Drawer 
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import HomeIcon from '@mui/icons-material/Home';
import PersonIcon from '@mui/icons-material/Person';
import { PrivateRoutes } from '../../models';
import type { UserInfo } from '../../models';
import { Logout } from '../Logout';
import {
  sidebarStyle,
  sidebarHeaderStyle,
  userProfileStyle,
  userAvatarStyle,
  userInfoSidebarStyle,
  userNameSidebarStyle,
  userRoleStyle,
  navigationStyle,
  navItemStyle,
  navItemActiveStyle,
  navIconStyle,
  navTextStyle,
  sidebarFooterStyle,
  mobileDrawerStyle
} from './styles/Sidebar.styles';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  isMobile: boolean;
  user: UserInfo;
}

interface NavItem {
  path: string;
  label: string;
  icon: React.ReactNode;
}

const navigationItems: NavItem[] = [
  {
    path: PrivateRoutes.DASHBOARD,
    label: 'Dashboard',
    icon: <DashboardIcon sx={navIconStyle} />
  },
  {
    path: PrivateRoutes.HOME,
    label: 'Inicio',
    icon: <HomeIcon sx={navIconStyle} />
  }
];

const Sidebar = ({ isOpen, onClose, isMobile, user }: SidebarProps) => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavigation = (path: string) => {
    navigate(`/${PrivateRoutes.PRIVATE}/${path}`);
    if (isMobile) {
      onClose();
    }
  };

  const isActivePath = (path: string): boolean => {
    return location.pathname.includes(path);
  };

  const renderUserProfile = () => {
    if (!isMobile) return null; // Solo mostrar en mobile
    
    return (
      <Box sx={sidebarHeaderStyle}>
        <Box sx={userProfileStyle}>
          <Avatar sx={userAvatarStyle}>
            <PersonIcon />
          </Avatar>
          <Box sx={userInfoSidebarStyle}>
            <Typography sx={userNameSidebarStyle}>
              {user.name || 'Usuario'}
            </Typography>
            <Typography sx={userRoleStyle}>
              {user.role === 'admin' ? 'Administrador' : 'Ejecutivo'}
            </Typography>
          </Box>
        </Box>
      </Box>
    );
  };

  const renderNavigation = () => (
    <Box sx={navigationStyle}>
      <List disablePadding>
        {navigationItems.map((item) => (
          <ListItem key={item.path} disablePadding>
            <Box
              sx={isActivePath(item.path) ? navItemActiveStyle : navItemStyle}
              onClick={() => handleNavigation(item.path)}
              component="div"
              role="button"
            >
              {item.icon}
              <Typography sx={navTextStyle}>
                {item.label}
              </Typography>
            </Box>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  const renderSidebarContent = () => (
    <Box sx={sidebarStyle}>
      {renderUserProfile()}
      {renderNavigation()}
      {isMobile && (
        <Box sx={sidebarFooterStyle}>
          <Logout />
        </Box>
      )}
    </Box>
  );

  if (isMobile) {
    return (
      <Drawer
        anchor="left"
        open={isOpen}
        onClose={onClose}
        sx={mobileDrawerStyle}
      >
        {renderSidebarContent()}
      </Drawer>
    );
  }

  return renderSidebarContent();
};

export default Sidebar;