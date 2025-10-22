import { useNavigate } from "react-router";
import { createUser, resetUser, userKey } from "../../redux/states/user";
import { getMorty } from "../../services";
import { useDispatch } from "react-redux";
import { PrivateRoutes, PublicRoutes, Roles } from "../../models";
import { useEffect } from "react";
import { clearLocalStorage } from "../../utilities";


function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    clearLocalStorage(userKey);
    dispatch(resetUser());
    navigate(`/${PublicRoutes.LOGIN}`, {replace: true});
  }, []);

  const login = async () => {
      try {
        const result = await getMorty();
        dispatch(createUser({...result, role: Roles.USER}));
        navigate(`/${PrivateRoutes.PRIVATE}`, {replace: true});
      } catch (error) {
        
      }
  }
  return (
    <div>
      <h1>Login Page</h1>
      <button onClick={login}>Login</button>
    </div>
  )
}
export default Login