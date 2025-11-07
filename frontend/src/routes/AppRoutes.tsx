import { Routes } from "react-router-dom";
import PublicRoutes from "./PagesRoutes/PublicRoute";
import AuthRoute from "./PagesRoutes/AuthRoute";

function AppRoutes() {
  return (
    <>
      <Routes>
        {PublicRoutes()}
        {AuthRoute()}
      </Routes>
    </>
  );
}

export default AppRoutes;
