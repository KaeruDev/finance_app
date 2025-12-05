export const headerStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "12px 24px",
  backgroundColor: "#fff",
  width: "100%",
  boxSizing: "border-box",
  borderBottom: "1px solid #e0e0e0",
  minHeight: "64px"
};

export const logoContainerStyle = {
  display: 'flex', 
  alignItems: 'center'
};

export const logoStyle = {
  height: "40px",
  marginRight: "16px"
};

export const brandTextStyle = {
  color: '#666', 
  fontSize: '12px'
};

export const userSectionStyle = {
  borderRadius: "8px",
  display: "flex",
  alignItems: "center",
  gap: "12px",
  cursor: "pointer",
  padding: "8px 12px",
  transition: "background-color 0.2s ease",
  "&:hover": {
    backgroundColor: "#f5f5f5"
  }
};

export const userInfoStyle = {
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-end"
};

export const userNameStyle = {
  fontWeight: 500, 
  fontSize: '14px'
};

export const userAccountStyle = {
  fontSize: '12px', 
  color: '#666'
};

export const avatarStyle = {
  width: 32,
  height: 32,
  backgroundColor: "#1976d2",
  fontSize: "14px"
};

export const expandIconStyle = {
  color: '#666'
};

export const menuStyle = {
  '& .MuiPaper-root': {
    borderRadius: '12px',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
    border: '1px solid rgba(0, 0, 0, 0.08)',
    minWidth: '200px',
    marginTop: '8px'
  },
  '& .MuiList-root': {
    padding: '8px'
  }
};

export const menuItemStyle = {
  borderRadius: '8px',
  margin: '2px 0',
  padding: '12px 16px',
  minHeight: '44px',
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  transition: 'all 0.2s ease-in-out',
  color: '#666',
  backgroundColor: 'transparent',
  '&:hover': {
    backgroundColor: '#1976d2',
    color: '#ffffff',
    '& .MuiSvgIcon-root': {
      color: '#ffffff'
    },
    '& .MuiTypography-root': {
      color: '#ffffff'
    }
  },
  '&:focus': {
    backgroundColor: 'transparent',
    color: '#666'
  },
  '&.Mui-focusVisible': {
    backgroundColor: 'transparent',
    color: '#666'
  },
  '&.Mui-selected': {
    backgroundColor: 'transparent',
    color: '#666'
  }
};

export const menuItemIconStyle = {
  fontSize: '18px',
  color: 'inherit',
  transition: 'color 0.2s ease-in-out'
};

export const menuItemTextStyle = {
  fontSize: '14px',
  fontWeight: 500,
  color: 'inherit',
  transition: 'color 0.2s ease-in-out'
};

export const burgerButtonStyle = {
  color: '#666',
  padding: '8px',
  '&:hover': {
    backgroundColor: '#f5f5f5'
  }
};