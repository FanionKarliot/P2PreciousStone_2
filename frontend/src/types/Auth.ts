import { User } from "./User";

/** Représente les données nécessaires pour l'enregistrement. */
export interface RegisterData {
  name: string;
  email: string;
  password: string;
  confirmed_password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

/** Définit l'interface du contexte d'authentification */
export interface AuthContextType {
  user: User | null;
  token: string;
  isAuthenticated: boolean;
  error_name: string;
  error_email: string;
  error_password: string;
  isLoading: boolean;
  isSuccess: boolean;
  registerUser: (data: RegisterData) => Promise<{ success: boolean } | undefined >;
  loginUser: (data: LoginData) => Promise<{ success: boolean } | undefined >;
}