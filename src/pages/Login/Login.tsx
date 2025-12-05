import { useNavigate } from "react-router";
import FormAuth  from "../../components/Forms/FormAuth";
import { createUser, resetUser, userKey } from "../../redux/states/user";
import { getRick } from "../../services";
import { useDispatch } from "react-redux";
import { PrivateRoutes, Roles } from "../../models";
import { useEffect, useState } from "react";
import { clearLocalStorage } from "../../utilities";
import SecurityImg from '../../assets/svg/security.svg';
import { Box, Grid} from "@mui/material";
import {
    loginContainer,
    loginContentWrapper,
    loginInnerContainer,
    loginLayoutBox,
    loginFormGrid,
    loginImageGrid,
    loginImageContainer,
    GridStyled
} from './style/Login.styles';
import FormBox from '../../components/Forms/FormBox';
import BackgrounLineLogin from '../../components/BackgroundLine/BackgroundLine';
function Login() {
  //here the variables
  //if there is any state variable put it here
  //here all the hooks
  const dispatch = useDispatch();
  const navigate = useNavigate();
  //here all the states
  // others
  
  //functions 
  const login = async () => {
    try {
      const result = await getRick();
      dispatch(createUser({ ...result, role: Roles.USER }));
      navigate(`/${PrivateRoutes.PRIVATE}`, { replace: true });
    } catch (error) {}
  };

  //useEffects
  useEffect(() => {
    clearLocalStorage(userKey);
    dispatch(resetUser());
  }, []);

return (
        <Box sx={loginContainer}>
            <Box sx={loginContentWrapper}>
                <Box sx={loginInnerContainer}>
                    <Box display="flex" sx={loginLayoutBox}>
                        <Grid 
                            container 
                            spacing={2} 
                            sx={GridStyled} 
                            className='loginCard'
                        >
                            <Grid
                                size={{ xs: 12, sm: 12, md: 8, lg: 6 }}
                                sx={loginFormGrid}
                            >
                                <FormBox>
                                    <FormAuth login={login} />
                                </FormBox>
                            </Grid>
                            <Grid
                                size={{ xs: 12, lg: 6 }}
                                sx={loginImageGrid}
                            >
                                <Box sx={loginImageContainer}>
                                    <img src={SecurityImg} alt="security" style={{ width: '250px', height: '331px' }} />
                                </Box>
                            </Grid>
                        </Grid>
                    </Box>
                </Box>
            </Box>
            <BackgrounLineLogin />
        </Box>
    );
}

export default Login;