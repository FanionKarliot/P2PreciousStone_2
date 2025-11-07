import { Route } from "react-router-dom";
import Home from "../../pages/public/Home";
import { ROUTES } from "../constants/routes.config";
import UserProviderWrapper from "../../contexts/user/UserProvider";

function PublicRoutes() {
  return (
    <>
      <Route  element={<UserProviderWrapper />}>
        <Route path={ROUTES.PUBLIC.HOME.path} element={<Home />}></Route>
      </Route>
    </>
  );
}

export default PublicRoutes;
