import { Route } from "react-router-dom";
import { ROUTES } from "../constants/routes.config";
import Register from "../../pages/auth/Register";
import AuthProviderWrapper from "../../contexts/auth/AuthProvider";
import Login from "../../pages/auth/Login";

function AuthRoute() {
  return (
    <>
      <Route element={<AuthProviderWrapper />}>
        <Route path={ROUTES.AUTH.REGISTER.path} element={<Register />}></Route>
        <Route path={ROUTES.AUTH.LOGIN.path} element={<Login />}></Route>
      </Route>
    </>
  );
}

export default AuthRoute;
