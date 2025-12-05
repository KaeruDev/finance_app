import { useNavigate } from "react-router";
import { clearLocalStorage } from "../../utilities";
import { resetUser, userKey } from "../../redux/states/user";
import { PublicRoutes } from "../../models";
import { useDispatch } from "react-redux";
import { Box, Typography } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import { logoutMenuItemStyle, logoutIconStyle, logoutTextStyle } from "./styles/Logout.styles";

function Logout() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    
    const logOut = () => {
        clearLocalStorage(userKey);
        dispatch(resetUser());
        navigate(PublicRoutes.LOGIN, { replace: true });
    };

    return (
        <Box 
            sx={logoutMenuItemStyle}
            onClick={logOut}
            component="div"
            role="button"
            tabIndex={0}
        >
            <LogoutIcon sx={logoutIconStyle} />
            <Typography variant="body2" sx={logoutTextStyle}>
                Cerrar sesión
            </Typography>
        </Box>
    );
}

export default Logout;