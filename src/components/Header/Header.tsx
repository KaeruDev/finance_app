import zurichSantanderLogo from "../../assets/svg/zurich-santander-logo.svg";
import { Logout } from "../Logout";
import { Box, Avatar, Typography, Menu, MenuItem } from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import MenuIcon from "@mui/icons-material/Menu";
import IconButton from "@mui/material/IconButton";
import { 
  headerStyle, 
  logoContainerStyle, 
  logoStyle, 
  userSectionStyle, 
  userInfoStyle, 
  userNameStyle, 
  userAccountStyle, 
  avatarStyle, 
  expandIconStyle,
  menuStyle,
  menuItemStyle,
  menuItemIconStyle,
  menuItemTextStyle,
  burgerButtonStyle
} from "./styles/Header.styles";
import { useState } from "react";

interface HeaderProps {
  userName?: string;
  isMobile?: boolean;
  onMenuClick?: () => void;
}

const Header = ({ userName, isMobile = false, onMenuClick }: HeaderProps) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  
  const handleClose = () => {
    setAnchorEl(null);
  };



  return (
    <Box sx={headerStyle} component="header">
      {/* Logo Section */}
      <Box sx={logoContainerStyle}>
        <img 
          src={zurichSantanderLogo} 
          style={logoStyle} 
          alt="Zurich Santander Logo" 
        />
      </Box>

      {/* Right Section - User Menu (Desktop) or Burger Button (Mobile) */}
      {isMobile ? (
        <IconButton onClick={onMenuClick} sx={burgerButtonStyle}>
          <MenuIcon />
        </IconButton>
      ) : (
        userName && (
          <Box sx={userSectionStyle} onClick={handleClick}>
            <Box sx={userInfoStyle}>
              <Typography variant="body1" sx={userNameStyle}>
                {userName}
              </Typography>
              <Typography variant="body2" sx={userAccountStyle}>
                {"Ejecutivo"} {/* AQUI EL ROL DEL USUARIO */}
              </Typography>
            </Box>
            <Avatar sx={avatarStyle}>
              <PersonIcon fontSize="small" />
            </Avatar>
            <ExpandMoreIcon fontSize="small" sx={expandIconStyle} />
          </Box>
        )
      )}

      {/* Dropdown Menu - Only for Desktop */}
      {!isMobile && (
        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'right',
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
          sx={menuStyle}
          disableAutoFocusItem
          disableAutoFocus
        >
          <MenuItem onClick={handleClose} sx={menuItemStyle}>
            <AccountCircleIcon sx={menuItemIconStyle} />
            <Typography sx={menuItemTextStyle}>
              Mi cuenta
            </Typography>
          </MenuItem>
          <MenuItem sx={{ padding: 0 }}>
            <Logout />
          </MenuItem>
        </Menu>
      )}
    </Box>
  );
};

export default Header;
