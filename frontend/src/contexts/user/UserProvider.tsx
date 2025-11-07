import { Outlet } from "react-router-dom";
import { UserProvider } from "./UserContext";

function UserProviderWrapper() {
  return (
    <UserProvider>
      <Outlet /> {/* rend les sous-routes ici */}
    </UserProvider>
  );
}

export default UserProviderWrapper;