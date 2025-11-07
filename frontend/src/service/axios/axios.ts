import axios, { AxiosInstance } from "axios";
import { tokenStorage } from "../auth/authToken";

const axiosInstance = (): AxiosInstance => {
  const token = tokenStorage.get();

  return axios.create({
    baseURL: "http://127.0.0.1:8000",
    withCredentials: true, // indispensable pour les cookies Sanctum
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
};

export default axiosInstance;
