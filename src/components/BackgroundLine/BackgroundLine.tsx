import { useTheme } from '@mui/material/styles';
import { useMediaQuery } from '@mui/material';
import LineDesktop from '../../assets/svg/lineDesktop.svg?react';
import LineMobile from '../../assets/svg/lineMobile.svg?react';

const BackgrounLineLogin = () => {
	const theme = useTheme();
	const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
	return (
		<>
			{isMobile ? (
				<LineMobile style={{ zIndex: 1, position: 'absolute', top: 60, left: -50, height: '324.21px' }} />
			) : (
				<LineDesktop style={{ zIndex: 1, position: 'absolute', bottom: 1, right: -300, width: '110%', overflowX: 'hidden', left: 0 }} />
			)}
		</>
	);
};

export default BackgrounLineLogin;
