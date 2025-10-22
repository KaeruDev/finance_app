import { useNavigate } from "react-router"
import { clearLocalStorage } from "../../utilities"
import { resetUser, userKey } from "../../redux/states/user";
import { PublicRoutes } from "../../models";
import { useDispatch } from "react-redux";

function Logout() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const logOut = () => {
        clearLocalStorage(userKey);
        dispatch(resetUser());
        navigate(PublicRoutes.LOGIN, {replace: true});
    }
   return (
    <div>
        <button onClick={logOut}>Logout</button>
    </div>
  )
}
export default Logout