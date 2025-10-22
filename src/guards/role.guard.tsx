import { useSelector} from "react-redux"
import type { AppStore } from "../redux/store"
import { PrivateRoutes, type Roles } from "../models";
import { Navigate, Outlet } from "react-router";

interface Props {
    role: Roles;
}

function RoleGuard({ role }: Props) {
  const userState = useSelector((store: AppStore) => store.user);

  return userState.role === role ? <Outlet /> : <Navigate replace to = {PrivateRoutes.PRIVATE} />;
}
export default RoleGuard