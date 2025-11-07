import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { authService } from "../../service/auth/authService";
import { User } from "../../types/User"; // Importez vos types
import { AuthContextType, LoginData, RegisterData } from "../../types/Auth";
import { csrfCookie } from "../../service/axios/csrfCookie";

// 1. Créez le Contexte
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// 2. Hook personnalisé pour accéder facilement au contexte
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth doit être utilisé au sein d'un AuthProvider");
  }
  return context;
};

// 3. Créez le Fournisseur (Provider)
interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string>("");
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [error_name, setErrorName] = useState<string>("");
  const [error_email, setErrorEmail] = useState<string>("");
  const [error_password, setErrorPassword] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  // Charger l'utilisateur depuis le localStorage au démarrage
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");
    const storedIsAuthentificated = localStorage.getItem("isAuthenticated");

    if (storedToken && storedUser && storedIsAuthentificated) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const clearError = () => {
    setErrorName("");
    setErrorEmail("");
    setErrorPassword("");
  };

  const registerUser = async (data: RegisterData) => {
    setIsSuccess(false);
    setIsLoading(true);
    clearError();

    try {
      // 2. Appeler l'enregistrement (Fortify connecte automatiquement)
      const response = await authService.register(data);
      console.log(response);

      const userResponse = response.data.user;
      const userToken = response.data.token;

      setUser(userResponse);
      setToken(userToken);
      setIsAuthenticated(true);

      localStorage.setItem("user", JSON.stringify(userResponse));
      localStorage.setItem("isAuthenticated", "true");

      setIsSuccess(true);

      return { success: true };
    } catch (error: any) {
      const errors = error.response?.data;

      setErrorName(errors?.error_name?.[0] || "");
      setErrorEmail(errors?.error_email?.[0] || "");
      setErrorPassword(errors?.error_password?.[0] || "");
      setIsSuccess(false);
    } finally {
      setIsLoading(false);
    }
  };

  const loginUser = async (data: LoginData) => {
    setIsSuccess(false);
    setIsLoading(true);
    clearError();

    try {
      // ✅ 1 seule requête csrf-cookie avant tout
      // await csrfCookie();

      // console.log("Cookie CSRF récupéré :", document.cookie);

      // ✅ Ensuite seulement, le login
      const response = await authService.login(data);
      const userResponse = response.data.user;
      const tokenResponse = response.data.token;

      setUser(userResponse);
      setToken(tokenResponse);
      setIsAuthenticated(true);

      localStorage.setItem("token", tokenResponse);
      localStorage.setItem("user", JSON.stringify(userResponse));
      localStorage.setItem("isAuthenticated", "true");

      setIsSuccess(true);
      return { success: true };
    } catch (error: any) {
      const errors = error.response?.data;
      setErrorEmail(errors?.error || "");
      setErrorPassword(errors?.error || "");
      setIsSuccess(false);
    } finally {
      setIsLoading(false);
    }
  };

  // 4. Mettre à jour l'objet de contexte (AuthContextType) pour le provider
  const contextValue: AuthContextType = {
    user,
    token,
    isAuthenticated,
    error_name,
    error_email,
    error_password,
    isLoading,
    isSuccess,
    registerUser,
    loginUser,
  };

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};
