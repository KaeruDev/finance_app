import { useNavigate } from "react-router";
import { createUser, resetUser, userKey } from "../../redux/states/user";
import { getRick } from "../../services";
import { useDispatch } from "react-redux";
import { PrivateRoutes, PublicRoutes, Roles } from "../../models";
import { useEffect, useState } from "react";
import { clearLocalStorage } from "../../utilities";
import { Header } from "../../components/Header";
import securityImage from "../../assets/security.svg";

import "./style/Login.css";
import { Box, Tab, Tabs } from "@mui/material";
function a11yProps(index: number) {
  return {
    id: `login-tab-${index}`,
    className: `login-tab-${index}`,
    "aria-controls": `login-tabpanel-${index}`,
  };
}
function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    clearLocalStorage(userKey);
    dispatch(resetUser());
    navigate(`/${PublicRoutes.LOGIN}`, { replace: true });
  }, []);

  const activeTabHandler = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  const login = async () => {
    try {
      const result = await getRick();
      dispatch(createUser({ ...result, role: Roles.USER }));
      navigate(`/${PrivateRoutes.PRIVATE}`, { replace: true });
    } catch (error) {}
  };
  
  return (
    <div className="login-container">
      <Header />
      <section className="login-Content">
        <div className="login-Box-One">
          <section className="login-Form-Box">
            <header className="login-Form-Header">
              <Box>
                <Tabs value={activeTab} onChange = {activeTabHandler} aria-label="Login Tabs">
                  <Tab label="Iniciar sesión" {...a11yProps(0)}/>
                  <Tab label="Iniciar sesión" {...a11yProps(1)}/>
                </Tabs>
              </Box>
            </header>
            <form className="login-Form">
              <input
                type="text"
                id="username"
                name="username"
                placeholder="Rut"
              />
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Ingresa tu contraseña"
              />
            </form>
            <div className="login-Forgot-password">
              {/* al presionar esto tengo que sacar la vista del form de login y poner la de solicitud
                de recuperacion de contraseña
              */}
              ¿Olvidaste tu contraseña?
            </div>
            <footer>
              <button className="login-Button" onClick={login}>
                Entrar
              </button>
            </footer>
          </section>
        </div>
        <div className="login-Box-Two">
          <div className="loginImg-container">
            <img
              src={securityImage}
              alt="Imagen de seguridad"
              className="loginImg"
            />
          </div>
        </div>
        </section>
    </div>
  );
}
export default Login;
