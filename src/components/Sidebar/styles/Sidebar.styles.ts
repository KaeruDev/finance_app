export const sidebarStyle = {
  width: '100%',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
};

export const sidebarHeaderStyle = {
  padding: '20px 16px',
  borderBottom: '1px solid #e0e0e0'
};

export const userProfileStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  padding: '12px 0'
};

export const userAvatarStyle = {
  width: 40,
  height: 40,
  backgroundColor: '#1976d2'
};

export const userInfoSidebarStyle = {
  display: 'flex',
  flexDirection: 'column'
};

export const userNameSidebarStyle = {
  fontSize: '16px',
  fontWeight: 600,
  color: '#333',
  lineHeight: 1.2
};

export const userRoleStyle = {
  fontSize: '12px',
  color: '#666',
  lineHeight: 1.2
};

export const navigationStyle = {
  flex: 1,
  padding: '8px'
};

export const navItemStyle = {
  display: 'flex',
  width: '100%',
  alignItems: 'center',
  gap: '12px',
  padding: '12px 16px',
  margin: '4px 0',
  borderRadius: '8px',
  cursor: 'pointer',
  transition: 'all 0.2s ease-in-out',
  textDecoration: 'none',
  color: '#666',
  '&:hover': {
    backgroundColor: '#f5f5f5',
    color: '#1976d2'
  }
};

export const navItemActiveStyle = {
  ...navItemStyle,
  backgroundColor: '#e3f2fd',
  color: '#1976d2',
  '&:hover': {
    backgroundColor: '#e3f2fd'
  }
};

export const navIconStyle = {
  fontSize: '20px',
  color: 'inherit'
};

export const navTextStyle = {
  fontSize: '14px',
  fontWeight: 500,
  color: 'inherit'
};

export const sidebarFooterStyle = {
  padding: '16px',
  borderTop: '1px solid #e0e0e0'
};

export const mobileDrawerStyle = {
  '& .MuiDrawer-paper': {
    width: '280px',
    boxSizing: 'border-box'
  }
};