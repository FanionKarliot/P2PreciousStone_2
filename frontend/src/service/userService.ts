import { useEffect, useState } from "react";
import axiosInstance from "./axios/axios";


export const userService = {
  async getUserAuth() {
    const storedToken = localStorage.getItem('token'); // récupérer token stocké
    return await axiosInstance().get("/api/userAuth", {
      withCredentials: true, // indispensable
    });
  },
};
