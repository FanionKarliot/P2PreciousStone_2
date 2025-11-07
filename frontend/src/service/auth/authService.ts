import axiosInstance from "../axios/axios";
import { csrfCookie } from "../axios/csrfCookie";

export const authService = {
  // async csrfCookie() {
  //   // Obtenir le cookie CSRF une seule fois avant toute auth
  //   return await axiosInstance().get("/sanctum/csrf-cookie");
  // },

  async register(data: any) {
    await csrfCookie();
    return await axiosInstance().post("/api/register", data);
  },

  async login(data: any) {
    await csrfCookie();
    return await axiosInstance().post("/api/login", data);
  },
};
