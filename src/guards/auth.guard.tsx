import { useSelector } from "react-redux";
import type { AppStore } from "../redux/store";
import { Navigate, Outlet } from "react-router";
import { PrivateRoutes, PublicRoutes } from "../models";

interface Props {
  privateValidation: boolean;
}

const privateValidationFragment = <Outlet />;
const PublicVlidationFragment = <Navigate to={PrivateRoutes.PRIVATE} />;


export const AuthGuard = ({ privateValidation }: Props) => {
  const userState = useSelector((store: AppStore) => store.user);
  //aqui se puede llamar a consultar directamente desde el id en vez del name pero -
  //de igual forma ambos sirven para validar si el usuario esta logeado o no.
  return userState.name ? (
    privateValidation ? (
        privateValidationFragment
    ) : (
        PublicVlidationFragment
    )
  ) : (
    <Navigate to={PublicRoutes.LOGIN} />
  );
};

export default AuthGuard;
