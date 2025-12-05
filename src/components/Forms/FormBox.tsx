import React from 'react';
import { Box, useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';

interface FormBoxProps {
	children: React.ReactNode;
}

function FormBox({ children }: FormBoxProps) {
	const theme = useTheme();
	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	const isTablet = useMediaQuery(theme.breakpoints.down('md'));

	return (
		<Box
			id="formPrincipal"
			borderRadius={2}
			sx={{
				width: isMobile || isTablet ? '100%' : '504px',
				minHeight: isMobile || isTablet ? '100%' : '515px',
				height: 'auto',
				padding: isMobile ? 2 : 4,
				position: 'relative',
				backgroundColor: '#FFFFFF',
				borderBottomLeftRadius: isMobile ? 0 : 8,
				borderBottomRightRadius: isMobile ? 0 : 8,
				boxShadow: isMobile ? 'none' : '0 2px 4px rgba(0, 0, 0, 0.1)',
				boxSizing: 'border-box', // recomendado para layouts adaptables
			}}
		>
			{children}
		</Box>
	);
}

export default FormBox;
