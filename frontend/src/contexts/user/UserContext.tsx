import React, { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { User, UserContextType } from "../../types/User";
import { userService } from "../../service/userService";

const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUser = () => {
  const context = useContext(UserContext);

  if (context === undefined) {
    throw new Error("useUser doit être utilisé au sein d'un UserProvider");
  }

  return context;
};

interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider: React.FC<UserProviderProps> = ({
  children,
}: UserProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getUser = async () => {
    setIsLoading(true);
    try {
      const response = await userService.getUserAuth();
      console.log("Réponse API utilisateur :", response);
      setUser(response?.data?.user);
      setIsAuthenticated(response?.data?.isAuthentificated);
    } catch (error: any) {
      console.error("Erreur getUser :", error);
      setUser(null);
      setIsAuthenticated(false);
    } finally {
      setIsLoading(false);
    }
  };

  // ✅ Appeler la fonction quand le provider se monte
  useEffect(() => {
    getUser();
  }, []);

  const contextValue: UserContextType = {
    user,
    isAuthenticated,
    isLoading,
    getUser,
  };

  return (
    <UserContext.Provider value={contextValue}>{children}</UserContext.Provider>
  );
};
