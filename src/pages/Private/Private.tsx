import { lazy } from "react";
import { Route, Navigate } from "react-router";
import { PrivateRoutes } from "../../models";
import { RoutesWithNotFound } from "../../utilities";
import MainLayout from "../../layouts/MainLayout";

const Dashboard = lazy(() => import("./Dashboard/Dashboard"));
const Home = lazy(() => import("./Home/Home"));

function Private() {
  return (
    <RoutesWithNotFound>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Navigate to={PrivateRoutes.DASHBOARD} />} />
        <Route path={PrivateRoutes.DASHBOARD} element={<Dashboard />} />
        <Route path={PrivateRoutes.HOME} element={<Home />} />
      </Route>
    </RoutesWithNotFound>
  );
}
export default Private;
